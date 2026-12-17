# RIFFHOUSE — Guitar Store

RIFFHOUSE is a responsive guitar-store front end built with **HTML5, CSS3, and vanilla JavaScript**. It uses a dark, modern visual style with orange accents and the tagline **“Find Your Sound. Play Your Story.”**

## Live Demo

[**View RIFFHOUSE**](https://helia-hashemabadi.github.io/riffhouse-guitar-store/)

## Current Features

### Homepage

- Hero section with a call-to-action linking to the shop.
- Guitar category links for electric, acoustic, and bass guitars.
- Brand showcase with 28 guitar and bass brands.
- Horizontally scrollable brand and featured-product sections with arrow controls.
- Featured product cards with descriptions, prices, stock labels, and product actions.
- About and contact sections.

### Shop

- Dedicated product catalogue page.
- Product catalogue grouped by brand.
- Filters for guitar type, brand, and stock availability.
- Product count, clear-filters action, and no-results message.
- URL query parameters can preselect a guitar category; brand hashes can navigate to a brand section.

### Product Details

- Dedicated product details page.
- Product selection based on the `id` query parameter.
- Product image, brand, description, price, type, stock information, and Add to Cart action.
- Fallback presentation when a product image is unavailable or a product ID is invalid.

### Shopping Cart

- Dedicated shopping cart page.
- Add products from the homepage, shop, and product details page.
- Increase or decrease product quantities and remove products.
- Automatically calculated cart subtotal and header item count.
- Cart data saved in browser `localStorage` under the `cartItems` key, so it remains available after a page refresh in the same browser.

### Responsive Design and Accessibility

- Responsive layouts for mobile, tablet, and desktop screen sizes.
- Mobile navigation menu with toggle, link-click, and Escape-key interactions.
- Accessible labels and ARIA attributes for key navigation and quantity controls.
- Keyboard-visible focus styles for interactive navigation elements.

## Technologies

- HTML5
- CSS3 (Flexbox, Grid, media queries, custom properties)
- Vanilla JavaScript (DOM manipulation, event listeners, URL parameters, and `localStorage`)
- Python and Django are planned for a future backend; they are not currently used by this front-end version.

## Project Structure

```text
riffhouse-guitar-store/
├── index.html           # Homepage
├── shop.html            # Product catalogue and filters
├── product-detail.html  # Individual product details
├── cart.html            # Shopping cart and order summary
├── style.css            # Shared styles and responsive layouts
├── script.js            # Navigation, catalogue, filters, and cart logic
├── README.md            # Project documentation
└── assets/
    └── images/          # Product, category, hero, and brand images
```

## How to Run Locally

1. Download or clone the repository.
2. Open the project folder in your code editor.
3. Run the project with a local development server (for example, the VS Code Live Server extension).
4. Open the local URL provided by the development server.

> The cart uses browser `localStorage`. Cart contents are stored per browser and are not shared between devices or browsers. This version does not yet include user accounts, online payments, or a server-side database.

## Project Status

The front-end currently includes the homepage, product catalogue, product details, and shopping cart pages. Product data and cart behavior are handled on the client side. The cart persists locally through `localStorage`.

## Planned Improvements

- Refine the shopping cart interface and product-row presentation.
- Add checkout flow and order confirmation.
- Build a backend with Django and Django REST Framework.
- Move product data and inventory management to a database/API.
- Add user accounts and server-side order persistence.
- Add automated tests for catalogue filtering and cart behavior.

## Author

**Helia Hashemabadi**

- [GitHub](https://github.com/helia-hashemabadi)
- [LinkedIn](https://www.linkedin.com/in/helia-hashemabadi/)
- Email: heliahashemabadi@gmail.com
