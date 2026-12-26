from django.urls import path
from .views import BrandListAPIView, ProductListAPIView, ProductDetailAPIView


# Define API endpoints for brands and products.
urlpatterns = [
    path('brands/', BrandListAPIView.as_view(), name='brand-list'),
    path('products/', ProductListAPIView.as_view(), name='product-list'),
    path('products/<slug:slug>/', ProductDetailAPIView.as_view(), name='product-detail'),
]