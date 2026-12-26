
import json
from decimal import Decimal, InvalidOperation
from pathlib import Path

from django.conf import settings
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from django.utils.text import slugify

from products.models import Brand, Product


class Command(BaseCommand):
    help = 'Import guitar products from a JSON file.'

    def handle(self, *args, **options):

        # Locate the JSON file inside the products app.
        file_path = (
            Path(settings.BASE_DIR)
            / 'products'
            / 'data'
            / 'products.json'
        )

        # Make sure the JSON file exists.
        if not file_path.exists():
            raise CommandError(f'File not found: {file_path}')

        # Read product data from the JSON file.
        try:
            with open(file_path, 'r', encoding='utf-8') as file:
                products_data = json.load(file)
        except json.JSONDecodeError as error:
            raise CommandError(f'Invalid JSON file: {error}')

        if not isinstance(products_data, list):
            raise CommandError('The JSON file must contain a list of products.')

        created_count = 0
        updated_count = 0

        # Import all products as one database transaction.
        with transaction.atomic():

            for item in products_data:

                # Find the related brand using its slug.
                brand_slug = item['brand']

                try:
                    brand = Brand.objects.get(slug=brand_slug)
                except Brand.DoesNotExist:
                    raise CommandError(
                        f"Brand '{brand_slug}' not found for product '{item['name']}'."
                    )

                # Convert the frontend price string into a decimal number.
                try:
                    price = Decimal(
                        str(item['price']).replace('$', '').replace(',', '').strip()
                    )
                except (InvalidOperation, ValueError):
                    raise CommandError(
                        f"Invalid price for product: {item['name']}"
                    )

                # Create a unique slug using the brand and product name.
                product_slug = f"{brand.slug}-{slugify(item['name'])}"

                # Use the product quantity as the available stock.
                quantity = int(item.get('quantity', 0))

                # Create or update the product in the database.
                product, created = Product.objects.update_or_create(
                    slug=product_slug,
                    defaults={
                        'brand': brand,
                        'name': item['name'],
                        'description': item['description'],
                        'price': price,
                        'category': item['type'],
                        'stock': quantity,
                        'is_active': True,
                    }
                )

                if created:
                    created_count += 1
                else:
                    updated_count += 1

        # Display the import summary.
        self.stdout.write(
            self.style.SUCCESS(
                f'Import completed! Created: {created_count}, Updated: {updated_count}'
            )
        )
