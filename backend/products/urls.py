
from django.urls import path
from .views import (
    BrandListAPIView,
    ProductListAPIView,
    ProductDetailAPIView,
    OrderCreateAPIView,
    OrderDetailAPIView,
)


# Define API endpoints for brands, products, and orders.
urlpatterns = [
    path('brands/', BrandListAPIView.as_view(), name='brand-list'),
    path('products/', ProductListAPIView.as_view(), name='product-list'),
    path('products/<slug:slug>/', ProductDetailAPIView.as_view(), name='product-detail'),

    # Create a new customer order.
    path('orders/', OrderCreateAPIView.as_view(), name='order-create'),

    # Retrieve an existing order by its order number.
    path(
        'orders/<str:order_number>/',
        OrderDetailAPIView.as_view(),
        name='order-detail'
    ),
]
