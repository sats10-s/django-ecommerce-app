from django.urls import path

from .views import (
    AddToCartAPIView,
    CartAPIView,
    CartItemDetailAPIView,
    CategoryListAPIView,
    CheckoutAPIView,
    DashboardAPIView,
    LoginAPIView,
    LogoutAPIView,
    OrderListAPIView,
    ProductDetailAPIView,
    ProductListAPIView,
    ProfileAPIView,
    RegisterAPIView,
)

urlpatterns = [
    path('dashboard/', DashboardAPIView.as_view(), name='dashboard'),
    path('categories/', CategoryListAPIView.as_view(), name='category-list'),
    path('products/', ProductListAPIView.as_view(), name='product-list'),
    path('products/<slug:slug>/', ProductDetailAPIView.as_view(), name='product-detail'),
    path('products/<slug:slug>/add-to-cart/', AddToCartAPIView.as_view(), name='add-to-cart'),
    path('auth/register/', RegisterAPIView.as_view(), name='register'),
    path('auth/login/', LoginAPIView.as_view(), name='login'),
    path('auth/logout/', LogoutAPIView.as_view(), name='logout'),
    path('profile/', ProfileAPIView.as_view(), name='profile'),
    path('cart/', CartAPIView.as_view(), name='cart'),
    path('cart/items/<int:item_id>/', CartItemDetailAPIView.as_view(), name='cart-item-detail'),
    path('checkout/', CheckoutAPIView.as_view(), name='checkout'),
    path('orders/', OrderListAPIView.as_view(), name='orders'),
]
