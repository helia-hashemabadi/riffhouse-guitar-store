
from django.contrib import admin
from .models import Brand, Product


# Customize the Brand management section in Django Admin.
@admin.register(Brand)
class BrandAdmin(admin.ModelAdmin):

    # Display the brand name and slug in the list view.
    list_display = ('name', 'slug')

    # Allow administrators to search brands by name.
    search_fields = ('name',)

    # Automatically generate the slug based on the brand name.
    prepopulated_fields = {'slug': ('name',)}


# Customize the Product management section in Django Admin.
@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):

    # Define the fields displayed in the product list.
    list_display = (
        'name',
        'brand',
        'category',
        'price',
        'stock',
        'is_active',
    )

    # Add sidebar filters for easier product management.
    list_filter = (
        'brand',
        'category',
        'is_active',
    )

    # Allow searching products by name or related brand name.
    search_fields = (
        'name',
        'brand__name',
    )

    # Automatically generate the product slug from its name.
    prepopulated_fields = {'slug': ('name',)}
