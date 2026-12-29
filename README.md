# RIFFHOUSE — Guitar Store

RIFFHOUSE is a responsive guitar-store web application built with **HTML5, CSS3, vanilla JavaScript, Python, Django, and Django REST Framework**.

It features a dark, modern visual style with orange accents and the tagline **“Find Your Sound. Play Your Story.”**

## Live Demo

[**View RIFFHOUSE**](https://helia-hashemabadi.github.io/riffhouse-guitar-store/)

> The live demo currently showcases the frontend. The Django backend is under development and is not yet deployed or connected to the live website.

## Current Features

### Homepage

- Hero section with a call-to-action linking to the shop.
- Guitar category links for electric, acoustic, and bass guitars.
- Brand showcase featuring **8 guitar brands**.
- Horizontally scrollable brand section with arrow controls.
- Featured products displayed in a responsive layout, with slider controls on mobile and tablet.
- Featured product cards with descriptions, prices, stock labels, and product actions.
- About and contact sections.

### Shop

- Dedicated product catalogue featuring **64 products from 8 brands**.
- Product catalogue grouped by brand.
- Filters for guitar type, brand, and stock availability.
- Product search by name and brand.
- Sorting options:
  - Default
  - Price: Low to High
  - Price: High to Low
  - Name: A to Z
- Dual-handle price range slider.
- Product count, clear-filters action, and no-results message.
- URL query parameters for guitar category selection and brand navigation.

### Product Details

- Dedicated product details page.
- Product selection based on the `id` query parameter.
- Product image, brand, description, price, type, stock information, and Add to Cart action.
- Fallback presentation for unavailable products or invalid product IDs.

### Shopping Cart

- Dedicated shopping cart page.
- Add products from the homepage, shop, and product details page.
- Increase or decrease product quantities and remove products.
- Automatically calculated cart total and header item count.
- Cart data saved in browser `localStorage` under the `cartItems` key.

### Checkout

- Dedicated checkout page with a customer information form.
- Fields for customer name, email, phone number, city, and address.
- Optional order notes.
- Order summary displaying selected products and prices.
- Demo checkout with no real payment processing.

### Order Confirmation

- Dedicated order confirmation page.
- Displays order number and customer information.
- Shows purchased products and order total.
- Confirms successful demo order placement without processing real payments.

### Responsive Design and Accessibility

- Responsive layouts for mobile, tablet, and desktop.
- Mobile navigation with toggle, link-click, and Escape-key interactions.
- Responsive product and brand sections.
- Accessible labels and ARIA attributes for key navigation and quantity controls.
- Keyboard-visible focus styles for interactive elements.

## Backend — Django REST Framework

The backend is being developed with Django and Django REST Framework.

### Current Backend Implementation

- Django project setup.
- Dedicated `products` application.
- `Brand` and `Product` database models.
- Product categories: Electric, Acoustic, and Bass.
- Product image support using Django `ImageField`.
- Product stock and active-status management.
- Django Admin configuration for managing brands and products.
- Model serializers for brands and products.
- API views for listing brands, listing active products, and retrieving product details.

### API Endpoints

| Method | Endpoint                | Description                        |
| ------ | ----------------------- | ---------------------------------- |
| GET    | `/api/brands/`          | Retrieve all brands                |
| GET    | `/api/products/`        | Retrieve all active products       |
| GET    | `/api/products/<slug>/` | Retrieve an active product by slug |

## Technologies

### Frontend

- HTML5
- CSS3 (Flexbox, Grid, media queries, custom properties)
- Vanilla JavaScript (DOM manipulation, event listeners, URL parameters, and `localStorage`)

### Backend

- Python
- Django
- Django REST Framework
- SQLite (development database)
- Pillow (image handling)
- Django CORS Headers
- Django REST Framework Simple JWT (installed for future authentication)

## Project Structure

```text
riffhouse-guitar-store/
│
├── frontend/
│   ├── index.html
│   ├── shop.html
│   ├── product-detail.html
│   ├── cart.html
│   ├── checkout.html
│   ├── order-confirmation.html
│   ├── style.css
│   ├── script.js
│   ├── README.md
│   └── assets/
│       └── images/
│           ├── main/
            ├── logo/
│           ├── fender/
│           ├── gibson/
│           ├── epiphone/
│           ├── ibanez/
            ├── yamaha/
            ├── prs/
            ├── gretsch/
            ├── taylor/
│
├── backend/
│   ├── config/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   │
│   ├── products/
│   │   ├── migrations/
│   │   ├── admin.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── ...
│   │
│   ├── manage.py
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

## Project Status

The frontend is functional and includes the homepage, product catalogue, product details, shopping cart, checkout, and order confirmation pages.

The catalogue currently contains 64 products across 8 brands. Frontend product data, cart behavior, and demo order processing are handled client-side using JavaScript and browser `localStorage`.

The Django backend has been initialized. Brand and product models, serializers, API views, URL routing, and Django Admin configuration have been implemented.

**Frontend and backend integration is the next development stage.**

No real payment gateway is connected.

## Planned Improvements

- Connect the frontend to the Django REST API.
- Move product data and inventory management to the backend database.
- Configure product image uploads and media serving.
- Implement user registration and authentication.
- Build an order management system with server-side order persistence.
- Add automated tests for API endpoints and application functionality.
- Deploy the Django backend and connect it to the live frontend.

## Author

**Helia Hashemabadi**

- [GitHub](https://github.com/helia-hashemabadi)
- [LinkedIn](https://www.linkedin.com/in/heliahashemabadi/)
- Email: heliahashemabadi@gmail.com
