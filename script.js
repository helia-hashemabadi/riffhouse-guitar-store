// ==========================================
// Select HTML Elements
// ==========================================

// Select the hamburger menu button.
const menuToggle = document.querySelector(".menu-toggle");

// Select the main navigation menu.
const mainNavigation = document.querySelector("#main-navigation");

// Select the main header.
const header = document.querySelector("header");

// ==========================================
// Mobile Navigation Toggle
// ==========================================

// Run this function when the menu button is clicked.
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";

  menuToggle.setAttribute("aria-expanded", String(!isExpanded));

  menuToggle.setAttribute(
    "aria-label",
    isExpanded ? "Open navigation menu" : "Close navigation menu",
  );

  // Add or remove the class that controls the mobile menu visibility.
  mainNavigation.classList.toggle("is-open");
});

// ==========================================
// Sticky Header on Scroll
// ==========================================

// Listen for scroll events on the window.
window.addEventListener("scroll", () => {
  // Check if the user has scrolled down more than 50 pixels.
  if (window.scrollY > 50) {
    // Add a class to the header when scrolling down.
    header.classList.add("is-scrolled");
  } else {
    // Remove the class when the user returns to the top.
    header.classList.remove("is-scrolled");
  }
});

// ==========================================
// Shopping Cart
// ==========================================

// Select all Add to Cart buttons.
const addToCartButtons = document.querySelectorAll(".add-to-cart");

// Select the cart counter.
const cartCount = document.querySelector("#cart-count");

// Select the container where cart products will be displayed.
const cartItemsContainer = document.querySelector("#cart-items");

// Select the element that displays the total cart price.
const cartTotal = document.querySelector("#cart-total");

// Get saved cart items from Local Storage.
let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

// Calculate the total quantity of saved products.
let cartItemsCount = cartItems.reduce(
  (total, item) => total + (item.quantity || 1),
  0,
);

// ==========================================
// Add Products to Cart
// ==========================================

// Add a click event to each Add to Cart button.
addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Find the product card that contains the clicked button.
    const productCard = button.closest(".product-card");

    // Get the product name from its heading.
    const productName = productCard.querySelector("h3").textContent;

    // Get the product price from its price element.
    const productPrice =
      productCard.querySelector(".product-price").textContent;

    // Create an object with the product information.
    const product = {
      name: productName,
      price: productPrice,
    };

    // Check if the product already exists in the cart.
    const existingProduct = cartItems.find(
      (item) => item.name === product.name,
    );

    // If the product exists, increase its quantity.
    if (existingProduct) {
      existingProduct.quantity = (existingProduct.quantity || 1) + 1;
    } else {
      // If the product is new, add it with quantity 1.
      product.quantity = 1;
      cartItems.push(product);
    }

    // Save cart items to Local Storage.
    localStorage.setItem("cartItems", JSON.stringify(cartItems));

    // Display the current cart items in the browser console.
    console.log("Shopping Cart:", cartItems);

    // Calculate the total quantity of all products in the cart.
    cartItemsCount = cartItems.reduce(
      (total, item) => total + (item.quantity || 1),
      0,
    );

    // Update the cart counter on the page.
    cartCount.textContent = cartItemsCount;

    // Update the products displayed in the shopping cart.
    displayCartItems();
  });
});

// ==========================================
// Display Cart Items
// ==========================================

// Create a function to display all products in the cart.
function displayCartItems() {
  // Check if the cart elements exist on the current page.
  if (!cartItemsContainer || !cartTotal) {
    return;
  }

  // Clear the current content of the cart container.
  cartItemsContainer.innerHTML = "";

  // Check if the cart is empty.
  if (cartItems.length === 0) {
    cartItemsContainer.innerHTML =
      '<p class="empty-cart">Your cart is empty.</p>';

    // Reset the total price when the cart is empty.
    cartTotal.textContent = "$0";
    return;
  }

  // Loop through every product in the cart.
  cartItems.forEach((product, index) => {
    // Create a container for each cart item.
    const cartItem = document.createElement("div");
    cartItem.classList.add("cart-item");

    // Display the product name and price inside a separate container.
    cartItem.innerHTML = `
      <div class="cart-product-info">
        <h3>${product.name}</h3>
        <p>Price: ${product.price}</p>
      </div>
    `;

    // Create a container for quantity controls.
    const quantityControls = document.createElement("div");
    quantityControls.classList.add("quantity-controls");

    // Display the current product quantity.
    const quantityDisplay = document.createElement("span");
    quantityDisplay.textContent = product.quantity || 1;

    // Create the decrease quantity button.
    const decreaseButton = document.createElement("button");
    decreaseButton.textContent = "-";
    decreaseButton.type = "button";
    decreaseButton.classList.add("quantity-btn");

    // Create the increase quantity button.
    const increaseButton = document.createElement("button");
    increaseButton.textContent = "+";
    increaseButton.type = "button";
    increaseButton.classList.add("quantity-btn");

    // Add quantity buttons and display to the container.
    quantityControls.appendChild(decreaseButton);
    quantityControls.appendChild(quantityDisplay);
    quantityControls.appendChild(increaseButton);

    // Increase the product quantity when the plus button is clicked.
    increaseButton.addEventListener("click", () => {
      // Increase the quantity by one.
      cartItems[index].quantity = (cartItems[index].quantity || 1) + 1;

      // Save the updated cart to Local Storage.
      localStorage.setItem("cartItems", JSON.stringify(cartItems));

      // Update the cart counter.
      cartItemsCount = cartItems.reduce(
        (total, item) => total + (item.quantity || 1),
        0,
      );

      cartCount.textContent = cartItemsCount;

      // Refresh the cart display.
      displayCartItems();
    });

    // Decrease the product quantity when the minus button is clicked.
    decreaseButton.addEventListener("click", () => {
      // Decrease the quantity by one.
      cartItems[index].quantity = (cartItems[index].quantity || 1) - 1;

      // If the quantity reaches zero, remove the product from the cart.
      if (cartItems[index].quantity <= 0) {
        cartItems.splice(index, 1);
      }

      // Save the updated cart to Local Storage.
      localStorage.setItem("cartItems", JSON.stringify(cartItems));

      // Update the cart counter.
      cartItemsCount = cartItems.reduce(
        (total, item) => total + (item.quantity || 1),
        0,
      );

      cartCount.textContent = cartItemsCount;

      // Refresh the cart display.
      displayCartItems();
    });

    // Create a button to remove this product from the cart.
    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.classList.add("remove-item");
    removeButton.type = "button";

    // Remove the selected product when the button is clicked.
    removeButton.addEventListener("click", () => {
      cartItems.splice(index, 1);

      // Save updated cart items to Local Storage.
      localStorage.setItem("cartItems", JSON.stringify(cartItems));

      // Calculate the total quantity of all products in the cart.
      cartItemsCount = cartItems.reduce(
        (total, item) => total + (item.quantity || 1),
        0,
      );

      // Update the cart counter.
      cartCount.textContent = cartItemsCount;

      // Refresh the cart display.
      displayCartItems();
    });

    // Add quantity controls to the cart item.
    cartItem.appendChild(quantityControls);

    // Add the remove button to the cart item.
    cartItem.appendChild(removeButton);

    // Add the cart item to the shopping cart.
    cartItemsContainer.appendChild(cartItem);
  });

  // Calculate the total price of all products in the cart.
  const totalPrice = cartItems.reduce((total, product) => {
    // Remove the dollar sign and commas from the price.
    const numericPrice = Number(product.price.replace(/[$,]/g, ""));

    // Multiply the product price by its quantity.
    return total + numericPrice * (product.quantity || 1);
  }, 0);

  // Display the formatted total price on the page.
  cartTotal.textContent = `$${totalPrice.toLocaleString("en-US")}`;
}

// ==========================================
// Load Saved Cart Items
// ==========================================

// Display saved cart items when the page loads.
cartCount.textContent = cartItemsCount;
displayCartItems();

// ==========================================
// Close Menu After Clicking a Navigation Link
// ==========================================

// Select all links inside the navigation menu.
const navigationLinks = mainNavigation.querySelectorAll("a");

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    // Close the menu after clicking a link.
    mainNavigation.classList.remove("is-open");

    // Reset the accessibility attributes.
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

// ==========================================
// Close Menu With Escape Key
// ==========================================

// Listen for keyboard events on the document.
document.addEventListener("keydown", (event) => {
  // Check if the Escape key was pressed and the menu is open.
  if (event.key === "Escape" && mainNavigation.classList.contains("is-open")) {
    // Close the menu.
    mainNavigation.classList.remove("is-open");

    // Reset the accessibility attributes.
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }
});

// ==========================================
// Brands Slider
// ==========================================
const brandsGrid = document.querySelector(".brands-grid");
const brandsPrev = document.querySelector(".brands-prev");
const brandsNext = document.querySelector(".brands-next");

// Check if all slider elements exist
if (brandsGrid && brandsPrev && brandsNext) {
  // Move the slider to the right
  brandsNext.addEventListener("click", () => {
    brandsGrid.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  });

  // Move the slider to the left
  brandsPrev.addEventListener("click", () => {
    brandsGrid.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  });
}

// ==========================================
// Shop Brand Filter
// ==========================================
const brandFilter = document.querySelector("#brand-filter");
const stockFilter = document.querySelector("#stock-filter");
const brandSections = document.querySelectorAll(".brand-section");

// Check if all filter elements exist
if (brandFilter && stockFilter && brandSections.length > 0) {
  // Filter products whenever a filter changes
  function filterProducts() {
    // Get the selected brand and stock status
    const selectedBrand = brandFilter.value;
    const selectedStock = stockFilter.value;

    // Loop through all brand sections
    brandSections.forEach((section) => {
      // Check if the current brand matches the selected brand
      const matchesBrand =
        selectedBrand === "all" || section.id === `brand-${selectedBrand}`;

      // Get all product cards inside the current brand
      const products = section.querySelectorAll(".product-card");

      // Check each product's availability
      products.forEach((product) => {
        const stockStatus = product.querySelector(".product-stock");

        // Check if the product matches the selected stock status
        const matchesStock =
          selectedStock === "all" ||
          stockStatus.classList.contains(selectedStock);

        // Show products that match both filters
        product.style.display = matchesBrand && matchesStock ? "" : "none";
      });

      // Hide brand sections that have no visible products
      const visibleProducts = section.querySelectorAll(
        '.product-card:not([style*="display: none"])',
      );

      section.style.display =
        matchesBrand && visibleProducts.length > 0 ? "" : "none";
    });
  }

  // Listen for changes in the brand filter
  brandFilter.addEventListener("change", filterProducts);

  // Listen for changes in the stock filter
  stockFilter.addEventListener("change", filterProducts);
}
