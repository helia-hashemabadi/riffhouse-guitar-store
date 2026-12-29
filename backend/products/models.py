
from django.db import models
from uuid import uuid4


# Store information about guitar brands.
class Brand(models.Model):

    # Brand names must be unique.
    name = models.CharField(max_length=100, unique=True)

    # Store a unique URL-friendly version of the brand name.
    slug = models.SlugField(unique=True)

    # Return the brand name when the object is displayed.
    def __str__(self):
        return self.name


# Store information about individual guitar products.
class Product(models.Model):

    # Define the available guitar categories.
    CATEGORY_CHOICES = [
        ('electric', 'Electric'),
        ('acoustic', 'Acoustic'),
        ('bass', 'Bass')
    ]

    # Connect each product to one brand.
    # Deleting a brand also deletes its related products.
    brand = models.ForeignKey(
        Brand,
        on_delete=models.CASCADE,
        related_name='products'
    )

    # Store the basic product information.
    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()

    # Use DecimalField to store prices accurately.
    price = models.DecimalField(max_digits=10, decimal_places=2)

    # Store the guitar category using predefined choices.
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)

    # Store the uploaded product image in the products directory.
    # Images are optional.
    image = models.ImageField(
        upload_to='products/',
        blank=True,
        null=True
    )

    # Track the available product quantity.
    stock = models.PositiveIntegerField(default=0)

    # Determine whether the product is visible in the store.
    is_active = models.BooleanField(default=True)

    # Automatically record when the product is created.
    created_at = models.DateTimeField(auto_now_add=True)

    # Automatically update the timestamp when the product is modified.
    updated_at = models.DateTimeField(auto_now=True)

    # Return the product name when the object is displayed.
    def __str__(self):
        return self.name


# Generate a unique order number.
def generate_order_number():
    return f"RH-{uuid4().hex[:8].upper()}"


# Store customer and order information.
class Order(models.Model):

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('cancelled', 'Cancelled'),
    ]

    # Generate a unique reference for each order.
    order_number = models.CharField(
        max_length=20,
        unique=True,
        default=generate_order_number,
        editable=False
    )

    # Store customer information.
    customer_name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=30)
    city = models.CharField(max_length=100)
    address = models.TextField()
    notes = models.TextField(blank=True)

    # Store the final order amount.
    total_amount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    # Track the order status.
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='confirmed'
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.order_number


# Store individual products included in an order.
class OrderItem(models.Model):

    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE,
        related_name='items'
    )

    # Protect historical orders from product deletion.
    product = models.ForeignKey(
        Product,
        on_delete=models.PROTECT,
        related_name='order_items'
    )

    # Keep product details as they were when the order was placed.
    product_name = models.CharField(max_length=200)

    unit_price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    quantity = models.PositiveIntegerField()

    def __str__(self):
        return f"{self.product_name} x {self.quantity}"