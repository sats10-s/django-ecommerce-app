from django.contrib.auth import authenticate
from django.db import transaction
from django.db.models import Count, Q
from django.shortcuts import get_object_or_404
from rest_framework import generics, permissions, status
from rest_framework.authtoken.models import Token
from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response
from rest_framework.views import APIView

from .forms import AddToCartForm, CheckoutForm, ProfileForm, RegisterForm
from .models import CartItem, Category, Order, OrderItem, Product
from .serializers import (
    CartItemSerializer,
    CategorySerializer,
    OrderSerializer,
    ProductSerializer,
    RegisterResponseSerializer,
    UserProfileSerializer,
)


class StorePagination(PageNumberPagination):
    page_size = 12


class CategoryListAPIView(generics.ListAPIView):
    queryset = Category.objects.select_related('parent').all()
    serializer_class = CategorySerializer
    pagination_class = None


class ProductListAPIView(generics.ListAPIView):
    serializer_class = ProductSerializer
    pagination_class = StorePagination

    def get_queryset(self):
        queryset = Product.objects.select_related('category').annotate(
            order_count=Count('order_items')
        )
        search_term = self.request.query_params.get('q', '')
        category_slug = self.request.query_params.get('category')

        if search_term:
            queryset = queryset.filter(name__icontains=search_term)
        if category_slug:
            queryset = queryset.filter(
                Q(category__slug=category_slug) | Q(category__parent__slug=category_slug)
            )

        return queryset

    def list(self, request, *args, **kwargs):
        response = super().list(request, *args, **kwargs)
        response.data['categories'] = CategorySerializer(
            Category.objects.select_related('parent').all(),
            many=True,
        ).data
        return response


class ProductDetailAPIView(generics.RetrieveAPIView):
    serializer_class = ProductSerializer
    lookup_field = 'slug'

    def get_queryset(self):
        return Product.objects.select_related('category').all()

    def get_object(self):
        return get_object_or_404(self.get_queryset(), slug=self.kwargs['slug'])


class DashboardAPIView(APIView):
    def get(self, request):
        featured = Product.objects.select_related('category').all()[:4]
        bestselling = sorted(
            Product.objects.select_related('category').all(),
            key=lambda product: product.total_sold,
            reverse=True,
        )[:5]
        return Response(
            {
                'featured': ProductSerializer(featured, many=True).data,
                'top_products': ProductSerializer(bestselling, many=True).data,
            }
        )


class RegisterAPIView(APIView):
    def post(self, request):
        form = RegisterForm(request.data)
        if not form.is_valid():
            return Response(form.errors, status=status.HTTP_400_BAD_REQUEST)

        user = form.save()
        token, _ = Token.objects.get_or_create(user=user)
        return Response(
            {
                'token': token.key,
                'user': RegisterResponseSerializer(user).data,
            },
            status=status.HTTP_201_CREATED,
        )


class LoginAPIView(APIView):
    def post(self, request):
        user = authenticate(
            request,
            username=request.data.get('username', ''),
            password=request.data.get('password', ''),
        )
        if user is None:
            return Response(
                {'detail': 'Invalid username or password.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        token, _ = Token.objects.get_or_create(user=user)
        return Response(
            {
                'token': token.key,
                'user': RegisterResponseSerializer(user).data,
            }
        )


class LogoutAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        if hasattr(request.user, 'auth_token'):
            request.user.auth_token.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class ProfileAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        return Response(UserProfileSerializer(request.user.profile).data)

    def put(self, request):
        form = ProfileForm(request.data, instance=request.user.profile)
        if not form.is_valid():
            return Response(form.errors, status=status.HTTP_400_BAD_REQUEST)

        profile = form.save()
        email = request.data.get('email')
        if email:
            request.user.email = email
            request.user.save(update_fields=['email'])
        return Response(UserProfileSerializer(profile).data)


class CartAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        cart_items = request.user.cart_items.select_related('product', 'product__category')
        serializer = CartItemSerializer(cart_items, many=True)
        total = sum(item.total_price for item in cart_items)
        return Response({'items': serializer.data, 'total': total})


class AddToCartAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, slug):
        product = get_object_or_404(Product, slug=slug)
        cart_item = CartItem.objects.filter(user=request.user, product=product).first()
        existing_quantity = cart_item.quantity if cart_item else 0

        form = AddToCartForm(request.data, product=product)
        if not form.is_valid():
            return Response(form.errors, status=status.HTTP_400_BAD_REQUEST)

        quantity = form.cleaned_data['quantity']
        if existing_quantity + quantity > product.stock:
            return Response(
                {'quantity': ['Total quantity in cart cannot exceed available stock.']},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if cart_item:
            cart_item.quantity += quantity
            cart_item.save(update_fields=['quantity'])
        else:
            cart_item = CartItem.objects.create(
                user=request.user,
                product=product,
                quantity=quantity,
            )

        return Response(CartItemSerializer(cart_item).data, status=status.HTTP_201_CREATED)


class CartItemDetailAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request, item_id):
        cart_item = get_object_or_404(CartItem, id=item_id, user=request.user)
        form = AddToCartForm(request.data, instance=cart_item, product=cart_item.product)
        if not form.is_valid():
            return Response(form.errors, status=status.HTTP_400_BAD_REQUEST)
        cart_item.quantity = form.cleaned_data['quantity']
        cart_item.save(update_fields=['quantity'])
        return Response(CartItemSerializer(cart_item).data)

    def delete(self, request, item_id):
        cart_item = get_object_or_404(CartItem, id=item_id, user=request.user)
        cart_item.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class CheckoutAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    @transaction.atomic
    def post(self, request):
        cart_items = list(
            request.user.cart_items.select_related('product', 'product__category')
        )
        if not cart_items:
            return Response(
                {'detail': 'Your cart is empty.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        form = CheckoutForm(request.data)
        if not form.is_valid():
            return Response(form.errors, status=status.HTTP_400_BAD_REQUEST)

        for item in cart_items:
            if item.quantity > item.product.stock:
                return Response(
                    {'detail': f'Not enough stock for {item.product.name}.'},
                    status=status.HTTP_400_BAD_REQUEST,
                )

        order = form.save(commit=False)
        order.user = request.user
        order.save()

        for item in cart_items:
            OrderItem.objects.create(
                order=order,
                product=item.product,
                quantity=item.quantity,
                price=item.product.price,
            )
            item.product.stock -= item.quantity
            item.product.save(update_fields=['stock'])

        request.user.cart_items.all().delete()
        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


class OrderListAPIView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = OrderSerializer
    pagination_class = None

    def get_queryset(self):
        return self.request.user.orders.prefetch_related('items', 'items__product')
