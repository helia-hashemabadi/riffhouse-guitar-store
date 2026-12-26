# RIFFHOUSE — Guitar Store

RIFFHOUSE is a responsive guitar-store front end built with **HTML5, CSS3, and vanilla JavaScript**. It features a dark, modern visual style with orange accents and the tagline **“Find Your Sound. Play Your Story.”**

## Live Demo

[**View RIFFHOUSE**](https://helia-hashemabadi.github.io/riffhouse-guitar-store/)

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

## Technologies

- HTML5
- CSS3 (Flexbox, Grid, media queries, custom properties)
- Vanilla JavaScript (DOM manipulation, event listeners, URL parameters, and `localStorage`)
- Python and Django are planned for a future backend and are not currently used in this front-end version.

## Project Structure

```text
riffhouse-guitar-store/
├── index.html              # Homepage
├── shop.html               # Product catalogue, search, filters, and sorting
├── product-detail.html     # Individual product details
├── cart.html               # Shopping cart and order summary
├── checkout.html           # Customer information and checkout form
├── order-confirmation.html # Demo order confirmation
├── style.css               # Shared styles and responsive layouts
├── script.js               # Navigation, catalogue, filters, and cart logic
├── README.md               # Project documentation
└── assets/
    └── images/             # Product, category, hero, and brand images
        ├── main/
        ├── fender/
        ├── gibson/
        ├── epiphone/
        └── ...
```

## Project Status

The front end includes the homepage, product catalogue, product details, shopping cart, checkout, and order confirmation pages.

The catalogue contains 64 products across 8 brands. Product data, cart behavior, and demo order processing are handled on the client side using JavaScript and browser `localStorage`.

No backend, database, or real payment gateway is currently connected.

## Planned Improvements

- Build a backend with Django and Django REST Framework.
- Move product data and inventory management to a database/API.
- Add user accounts and server-side order persistence.
- Add automated tests for catalogue filtering and cart behavior.

## Author

**Helia Hashemabadi**

- [GitHub](https://github.com/helia-hashemabadi)
- [LinkedIn](https://www.linkedin.com/in/heliahashemabadi/)
- Email: heliahashemabadi@gmail.com
