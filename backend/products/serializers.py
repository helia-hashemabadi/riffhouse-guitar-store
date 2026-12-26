
from rest_framework import serializers
from .models import Brand, Product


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
