
from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import Brand, Product, Order
from .serializers import (
    BrandSerializer,
    ProductSerializer,
    OrderSerializer,
    OrderDetailSerializer,
)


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


# Create a new customer order.
class OrderCreateAPIView(generics.CreateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [AllowAny]


# Retrieve the details of a single customer order.
class OrderDetailAPIView(generics.RetrieveAPIView):
    queryset = Order.objects.prefetch_related('items').all()
    serializer_class = OrderDetailSerializer
    lookup_field = 'order_number'
