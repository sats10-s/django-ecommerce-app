from django.contrib.auth.models import User
from rest_framework import serializers

from .models import CartItem, Category, Order, OrderItem, Product, UserProfile


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ('id', 'name', 'slug', 'parent')


class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    total_sold = serializers.IntegerField(read_only=True)

    class Meta:
        model = Product
        fields = (
            'id',
            'name',
            'slug',
            'description',
            'price',
            'stock',
            'image',
            'created_at',
            'category',
            'total_sold',
        )


class UserProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.EmailField(source='user.email')

    class Meta:
        model = UserProfile
        fields = ('username', 'email', 'address', 'phone')

    def update(self, instance, validated_data):
        user_data = validated_data.pop('user', {})
        if 'email' in user_data:
            instance.user.email = user_data['email']
            instance.user.save(update_fields=['email'])
        return super().update(instance, validated_data)


class CartItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    total_price = serializers.DecimalField(
        read_only=True,
        max_digits=10,
        decimal_places=2,
    )

    class Meta:
        model = CartItem
        fields = ('id', 'product', 'quantity', 'total_price')


class OrderItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source='product.name', read_only=True)
    line_total = serializers.DecimalField(
        read_only=True,
        max_digits=10,
        decimal_places=2,
    )

    class Meta:
        model = OrderItem
        fields = ('id', 'product_name', 'quantity', 'price', 'line_total')


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    total_price = serializers.DecimalField(
        read_only=True,
        max_digits=10,
        decimal_places=2,
    )

    class Meta:
        model = Order
        fields = (
            'id',
            'order_id',
            'status',
            'shipping_name',
            'shipping_email',
            'shipping_phone',
            'shipping_address',
            'created_at',
            'total_price',
            'items',
        )


class RegisterResponseSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email')
