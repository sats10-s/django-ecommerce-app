from django.contrib import admin

from .models import CartItem, Category, Order, OrderItem, Product, UserProfile


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'parent')
    search_fields = ('name', 'slug')
    list_filter = ('parent',)
    prepopulated_fields = {'slug': ('name',)}


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'price', 'stock', 'created_at')
    search_fields = ('name', 'description', 'slug')
    list_filter = ('category', 'created_at')
    prepopulated_fields = {'slug': ('name',)}


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ('product', 'quantity', 'price', 'line_total')


@admin.action(description='Mark selected orders as shipped')
def mark_as_shipped(modeladmin, request, queryset):
    queryset.update(status=Order.STATUS_SHIPPED)


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('order_id', 'user', 'total_price', 'status', 'created_at')
    search_fields = ('order_id', 'user__username', 'shipping_email')
    list_filter = ('status',)
    date_hierarchy = 'created_at'
    actions = [mark_as_shipped]
    inlines = [OrderItemInline]
    readonly_fields = ('order_id', 'user', 'total_price', 'created_at')

    def has_delete_permission(self, request, obj=None):
        if request.user.is_superuser:
            return True
        return False


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'phone')
    search_fields = ('user__username', 'phone')


@admin.register(CartItem)
class CartItemAdmin(admin.ModelAdmin):
    list_display = ('user', 'product', 'quantity', 'created_at')
    search_fields = ('user__username', 'product__name')
