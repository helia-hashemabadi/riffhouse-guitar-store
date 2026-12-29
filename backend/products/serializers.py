
from rest_framework import serializers
from .models import Brand, Product, Order, OrderItem
from django.db import transaction


# Convert Brand model instances into JSON-compatible data.
class BrandSerializer(serializers.ModelSerializer):

    class Meta:
        model = Brand
        fields = ['id', 'name', 'slug']


# Convert Product model instances into JSON-compatible data.
class ProductSerializer(serializers.ModelSerializer):

    # Return the related brand's slug instead of its database ID.
    brand = serializers.SlugRelatedField(
        read_only=True,
        slug_field='slug'
    )

    # Include the brand's readable name in the API response.
    brand_name = serializers.CharField(
        source='brand.name',
        read_only=True
    )

    class Meta:
        model = Product

        # Define the fields included in the product API response.
        fields = [
            'id',
            'brand',
            'brand_name',
            'name',
            'slug',
            'description',
            'price',
            'category',
            'image',
            'stock',
            'is_active',
            'created_at',
            'updated_at',
        ]


# Validate and create individual order items.
class OrderItemSerializer(serializers.Serializer):

    product_id = serializers.IntegerField(min_value=1)
    quantity = serializers.IntegerField(min_value=1)


# Validate customer information and create a complete order.
class OrderSerializer(serializers.ModelSerializer):

    items = OrderItemSerializer(many=True)

    class Meta:
        model = Order
        fields = [
            'id',
            'order_number',
            'customer_name',
            'email',
            'phone',
            'city',
            'address',
            'notes',
            'total_amount',
            'status',
            'items',
            'created_at',
        ]

        read_only_fields = [
            'id',
            'order_number',
            'total_amount',
            'status',
            'created_at',
        ]

    def validate_items(self, items):
        if not items:
            raise serializers.ValidationError(
                'Your order must contain at least one product.'
            )

        product_ids = [item['product_id'] for item in items]

        if len(product_ids) != len(set(product_ids)):
            raise serializers.ValidationError(
                'Duplicate products are not allowed.'
            )

        return items

    @transaction.atomic
    def create(self, validated_data):

        items_data = validated_data.pop('items')

        products = Product.objects.select_for_update().filter(
            id__in=[item['product_id'] for item in items_data],
            is_active=True
        )

        products_by_id = {product.id: product for product in products}

        total_amount = 0

        for item in items_data:
            product = products_by_id.get(item['product_id'])

            if product is None:
                raise serializers.ValidationError(
                    'One or more products are unavailable.'
                )

            if item['quantity'] > product.stock:
                raise serializers.ValidationError(
                    f'Not enough stock for {product.name}.'
                )

            total_amount += product.price * item['quantity']

        order = Order.objects.create(
            **validated_data,
            total_amount=total_amount
        )

        for item in items_data:
            product = products_by_id[item['product_id']]
            quantity = item['quantity']

            OrderItem.objects.create(
                order=order,
                product=product,
                product_name=product.name,
                unit_price=product.price,
                quantity=quantity
            )

            product.stock -= quantity
            product.save(update_fields=['stock'])

        return order
    

# Serialize order items for order confirmation.
class OrderItemDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = [
            'product_name',
            'unit_price',
            'quantity',
        ]


# Return complete order details with its items.
class OrderDetailSerializer(serializers.ModelSerializer):
    items = OrderItemDetailSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            'order_number',
            'customer_name',
            'email',
            'phone',
            'city',
            'address',
            'notes',
            'total_amount',
            'status',
            'items',
            'created_at',
        ]
