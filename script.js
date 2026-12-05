// ==========================================
// Select HTML Elements
// ==========================================

// Select the hamburger menu button.
const menuToggle = document.querySelector(".menu-toggle");
// Select the main navigation menu.
const mainNavigation = document.querySelector("#main-navigation");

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
// Store the products added to the shopping cart.
let cartItems = [];
// Keep track of the total number of items.
let cartItemsCount = 0;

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
    // Add the product object to the cart array.
    cartItems.push(product);
    // Display the current cart items in the browser console.
    console.log("Shopping Cart:", cartItems);
    // Update the total number of items in the cart.
    cartItemsCount = cartItems.length;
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
  cartItems.forEach((product) => {
    // Create a new HTML element for each product.
    const cartItem = document.createElement("div");
    // Add a CSS class to the new element.
    cartItem.classList.add("cart-item");
    // Add the product name and price to the element.
    cartItem.innerHTML = `
      <h3>${product.name}</h3>
      <p>${product.price}</p>
    `;
    // Add the product element to the cart container.
    cartItemsContainer.appendChild(cartItem);
  });
  // Calculate the total price of all products in the cart.
  const totalPrice = cartItems.reduce((total, product) => {
    // Remove the dollar sign and commas from the price.
    const numericPrice = Number(product.price.replace(/[$,]/g, ""));
    // Add the current product price to the total.
    return total + numericPrice;
  }, 0);
  // Display the formatted total price on the page.
  cartTotal.textContent = `$${totalPrice.toLocaleString("en-US")}`;
}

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
