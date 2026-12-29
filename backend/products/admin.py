
from django.contrib import admin
from .models import Brand, Product, Order, OrderItem


# Customize the Brand management section.
@admin.register(Brand)
class BrandAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug')
    search_fields = ('name',)
    prepopulated_fields = {'slug': ('name',)}


# Customize the Product management section.
@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        'name',
        'brand',
        'category',
        'price',
        'stock',
        'is_active',
    )

    list_filter = (
        'brand',
        'category',
        'is_active',
    )

    search_fields = (
        'name',
        'brand__name',
    )

    prepopulated_fields = {'slug': ('name',)}


# Display order items inside the order details page.
class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ('product_name', 'unit_price', 'quantity')


# Customize the Order management section.
@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        'order_number',
        'customer_name',
        'email',
        'total_amount',
        'status',
        'created_at',
    )

    list_filter = (
        'status',
        'created_at',
    )

    search_fields = (
        'order_number',
        'customer_name',
        'email',
    )

    readonly_fields = (
        'order_number',
        'total_amount',
        'created_at',
        'updated_at',
    )

    inlines = [OrderItemInline]
