
from django.shortcuts import render
from rest_framework import generics
from .models import *
from .serializers import *


# Return a list of all available brands.
class BrandListAPIView(generics.ListAPIView):
    queryset = Brand.objects.all()
    serializer_class = BrandSerializer


# Return all active products.
class ProductListAPIView(generics.ListAPIView):
    queryset = Product.objects.filter(is_active=True)
    serializer_class = ProductSerializer


# Return the details of a single active product.
class ProductDetailAPIView(generics.RetrieveAPIView):
    queryset = Product.objects.filter(is_active=True)
    serializer_class = ProductSerializer

    # Use the product slug instead of its database ID in the URL.
    lookup_field = 'slug'
