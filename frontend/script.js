// ==========================================
// Global Navigation
// ==========================================

// Find the mobile menu button in the HTML.
const menuToggle = document.querySelector(".menu-toggle");
// Find the main navigation element that will open and close.
const mainNavigation = document.querySelector("#main-navigation");
// Find the page header so its style can change while scrolling.
const header = document.querySelector("header");

// Run the menu setup only when both required HTML elements exist.
if (menuToggle && mainNavigation) {
  // Listen for clicks on the mobile menu button.
  menuToggle.addEventListener("click", () => {
    // Check whether the menu is currently marked as expanded.
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    // Update the accessibility state to the opposite value.
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    // Set the accessible label for screen readers.
    menuToggle.setAttribute(
      "aria-label",
      isExpanded ? "Open navigation menu" : "Close navigation menu",
    );
    mainNavigation.classList.toggle("is-open");
  });

  // Select every navigation link and loop through them.
  mainNavigation.querySelectorAll("a").forEach((link) => {
    // Close the mobile menu after a navigation link is clicked.
    link.addEventListener("click", () => {
      // Remove the class that makes the menu visible.
      mainNavigation.classList.remove("is-open");
      // Tell assistive technology that the menu is collapsed.
      menuToggle.setAttribute("aria-expanded", "false");
      // Restore the label shown when the menu is closed.
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });

  // Listen for keyboard presses across the document.
  document.addEventListener("keydown", (event) => {
    // Check whether the pressed key is Escape and the menu is open.
    if (
      event.key === "Escape" &&
      mainNavigation.classList.contains("is-open")
    ) {
      // Close the menu when the Escape key is pressed.
      mainNavigation.classList.remove("is-open");
      // Update the menu's expanded state.
      menuToggle.setAttribute("aria-expanded", "false");
      // Restore the closed-menu accessibility label.
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    }
  });
}

// Run the header scroll behavior only if a header exists.
if (header) {
  // Listen for the page's scroll event.
  window.addEventListener("scroll", () => {
    // Add the scrolled class after the page moves more than 50 pixels.
    header.classList.toggle("is-scrolled", window.scrollY > 50);
  });
}

// ==========================================
// Shared Shopping Cart
// ==========================================

// Find the element that displays the number of cart items.
const cartCount = document.querySelector("#cart-count");
// Find the container where cart products will be rendered.
const cartItemsContainer = document.querySelector("#cart-items");
// Find the element that displays the cart total price.
const cartTotal = document.querySelector("#cart-total");
// Start with an empty in-memory shopping cart.
let cartItems = [];

// Try to restore previously saved cart data from the browser.
try {
  // Read the saved JSON string and convert it back into an array.
  cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
  // Handle invalid or corrupted saved data without stopping the script.
} catch (error) {
  // Use an empty cart if the saved data cannot be parsed.
  cartItems = [];
}

// Save the current cart and refresh the related interface.
function saveCart() {
  // Convert the cart array into JSON and store it in localStorage.
  localStorage.setItem("cartItems", JSON.stringify(cartItems));
  // Refresh the cart item count shown in the header.
  updateCartCount();
  // Rebuild the visible cart contents and total.
  displayCartItems();
}

// Calculate and display the total number of units in the cart.
function updateCartCount() {
  // Stop if this page does not contain a cart-count element.
  if (!cartCount) return;
  // Add each product's quantity to a running total.
  const count = cartItems.reduce(
    (total, item) => total + (Number(item.quantity) || 1),
    0,
  );
  cartCount.textContent = count;
}

// Add the product represented by a product card to the cart.
function addProductToCart(productCard) {
  // Stop if no valid product card was provided.
  if (!productCard) return;
  // Read the product ID from the card's data-product-id attribute.
  const productId = productCard.dataset.productId;
  // Find the product name inside the card.
  const productName = productCard
    .querySelector(".product-name")
    ?.textContent.trim();
  // Find the product price inside the card.
  const productPrice = productCard
    .querySelector(".product-price")
    ?.textContent.trim();
  // Stop if the card does not contain both a name and a price.
  if (!productName || !productPrice) return;

  // Check whether this product is already present in the cart.
  const existingProduct = cartItems.find(
    (item) =>
      String(item.id || "") === String(productId) || item.name === productName,
  );
  // If the product exists, increase its quantity by one.
  if (existingProduct) {
    // Add one to the existing quantity, using 1 as a safe fallback.
    existingProduct.quantity = (Number(existingProduct.quantity) || 1) + 1;
    // Otherwise, create a new cart entry.
  } else {
    // Add a new product object to the cart array.
    cartItems.push({
      // Store the product ID, or an empty string if it is missing.
      id: productId || "",
      // Store the product name.
      name: productName,
      // Store the displayed product price.
      price: productPrice,
      // A newly added product starts with quantity one.
      quantity: 1,
    });
  }
  // Persist the updated cart and refresh the cart interface.
  saveCart();
}

// Event delegation handles buttons in both static and dynamically created cards.
// Event delegation supports both static homepage cards and generated shop cards.
// Listen for clicks anywhere in the document.
document.addEventListener("click", (event) => {
  // Find the nearest Add to Cart button clicked by the user.
  const button = event.target.closest(".add-to-cart");
  // Ignore clicks that were not on an enabled Add to Cart button.
  if (!button || button.disabled) return;
  // Pass the button's closest product card to the cart function.
  addProductToCart(button.closest(".product-card"));
});

// Render all cart items and calculate the final total.
function displayCartItems() {
  // Stop if this page does not contain the cart display elements.
  if (!cartItemsContainer || !cartTotal) return;
  // Clear the old cart markup before creating the latest version.
  cartItemsContainer.innerHTML = "";

  // Check whether the cart currently has no products.
  if (cartItems.length === 0) {
    // Show a friendly empty-cart message.
    cartItemsContainer.innerHTML =
      // Set the total to zero when the cart is empty.
      '<p class="empty-cart">Your cart is empty.</p>';
    // Stop here because there are no items to render.
    cartTotal.textContent = "$0";
    return;
  }

  // Create the visual cart row for each saved product.
  cartItems.forEach((product, index) => {
    // Create a div to hold one cart item.
    const cartItem = document.createElement("div");
    // Apply the CSS class used to style a cart row.
    cartItem.className = "cart-item";

    // Create a container for the product name and price.
    const info = document.createElement("div");
    // Apply the product information styling class.
    info.className = "cart-product-info";
    // Create a heading for the product name.
    const name = document.createElement("h3");
    // Insert the product name as text.
    name.textContent = product.name;
    // Create a paragraph for the product price.
    const price = document.createElement("p");
    // Show the price with a descriptive label.
    price.textContent = `Price: ${product.price}`;
    // Place the name and price inside the information container.
    info.append(name, price);

    // Create a container for the quantity controls.
    const controls = document.createElement("div");
    // Apply the quantity-control styling class.
    controls.className = "quantity-controls";
    // Create the button that decreases the quantity.
    const decrease = document.createElement("button");
    // Prevent this button from submitting any form.
    decrease.type = "button";
    // Apply the quantity button styling class.
    decrease.className = "quantity-btn";
    // Display the minus symbol.
    decrease.textContent = "−";
    // Provide an accessible label describing this button's action.
    decrease.setAttribute("aria-label", `Decrease ${product.name} quantity`);
    // Create a span to display the current quantity.
    const quantity = document.createElement("span");
    // Show the saved quantity, or 1 if it is invalid or missing.
    quantity.textContent = Number(product.quantity) || 1;
    // Create the button that increases the quantity.
    const increase = document.createElement("button");
    // Prevent this button from submitting any form.
    increase.type = "button";
    // Apply the quantity button styling class.
    increase.className = "quantity-btn";
    // Display the plus symbol.
    increase.textContent = "+";
    // Provide an accessible label describing this button's action.
    increase.setAttribute("aria-label", `Increase ${product.name} quantity`);
    // Put the decrease button, quantity, and increase button in order.
    controls.append(decrease, quantity, increase);

    // Decrease the product quantity when the minus button is clicked.
    decrease.addEventListener("click", () => {
      // Subtract one from the current quantity.
      product.quantity = (Number(product.quantity) || 1) - 1;
      // Remove the product completely if its quantity reaches zero.
      if (product.quantity <= 0) cartItems.splice(index, 1);
      // Save the cart and redraw it after the quantity change.
      saveCart();
    });
    // Increase the product quantity when the plus button is clicked.
    increase.addEventListener("click", () => {
      // Add one to the current quantity.
      product.quantity = (Number(product.quantity) || 1) + 1;
      // Save the cart and redraw the updated cart.
      saveCart();
    });

    // Create a button for removing the product entirely.
    const remove = document.createElement("button");
    // Prevent the remove button from submitting a form.
    remove.type = "button";
    // Apply the remove button styling class.
    remove.className = "remove-item";
    // Set the visible button text.
    remove.textContent = "Remove";
    // Remove the product when the user clicks Remove.
    remove.addEventListener("click", () => {
      // Delete this product from the cart array.
      cartItems.splice(index, 1);
      // Save the updated cart and refresh the display.
      saveCart();
    });

    // Assemble the product information, quantity controls, and remove button.
    cartItem.append(info, controls, remove);
    // Add the completed cart row to the cart container.
    cartItemsContainer.appendChild(cartItem);
  });

  // Calculate the total cost of all products in the cart.
  const total = cartItems.reduce((sum, product) => {
    // Convert the displayed price string into a numeric value.
    const numericPrice =
      // Remove dollar signs and commas before converting the price.
      Number(String(product.price).replace(/[$,]/g, "")) || 0;
    // Multiply each product price by its quantity and add it to the total.
    return sum + numericPrice * (Number(product.quantity) || 1);
  }, 0);
  // Format the total with US-style thousands separators and show it.
  cartTotal.textContent = `$${total.toLocaleString("en-US")}`;
}

// Update the header cart count when the script first loads.
updateCartCount();
// Render saved cart items immediately when the page loads.
displayCartItems();

// ==========================================
// Homepage Brand Slider
// ==========================================
// Find the brand logos or brand cards container.
const brandsGrid = document.querySelector(".brands-grid");
// Find the previous button for the brand slider.
const brandsPrev = document.querySelector(".brands-prev");
// Find the next button for the brand slider.
const brandsNext = document.querySelector(".brands-next");
// Enable slider controls only when all three elements exist.
if (brandsGrid && brandsPrev && brandsNext) {
  // Move the brand slider to the right when Next is clicked.
  brandsNext.addEventListener("click", () =>
    brandsGrid.scrollBy({ left: 300, behavior: "smooth" }),
  );
  // Move the brand slider to the left when Previous is clicked.
  brandsPrev.addEventListener("click", () =>
    brandsGrid.scrollBy({ left: -300, behavior: "smooth" }),
  );
}

// ==========================================
// Homepage Featured Products Slider
// ==========================================
// Find the product grid inside the homepage Featured Products section.
const featuredGrid = document.querySelector(
  "#featured-products .products-grid",
);
// Find the previous arrow for the featured-products slider.
const featuredPrev = document.querySelector(".featured-prev");
// Find the next arrow for the featured-products slider.
const featuredNext = document.querySelector(".featured-next");

// Set up the slider only if its grid and both controls exist.
if (featuredGrid && featuredPrev && featuredNext) {
  // Calculate how far the slider should move on each click.
  const getFeaturedScrollAmount = () =>
    Math.max(featuredGrid.clientWidth * 0.8, 240);

  // Move the featured products forward when Next is clicked.
  featuredNext.addEventListener("click", () => {
    // Scroll the product grid horizontally.
    featuredGrid.scrollBy({
      // Use 80% of the visible grid width, but never less than 240 pixels.
      left: getFeaturedScrollAmount(),
      // Animate the horizontal movement smoothly.
      behavior: "smooth",
    });
  });

  // Move the featured products backward when Previous is clicked.
  featuredPrev.addEventListener("click", () => {
    // Scroll the product grid horizontally in the opposite direction.
    featuredGrid.scrollBy({
      // Use the negative scroll amount to move left.
      left: -getFeaturedScrollAmount(),
      // Animate the horizontal movement smoothly.
      behavior: "smooth",
    });
  });
}

// ==========================================
// RIFFHOUSE Product Catalogue
// ==========================================
// Store all guitar product records in one central array.
const guitarProducts = [
  {
    // Unique numeric identifier used to find this product.
    id: 1,
    // Brand slug used by filters and brand grouping.
    brand: "fender",
    // Human-readable brand name shown on the website.
    brandName: "Fender",
    // Full product name displayed on the product card and details page.
    name: "Fender Player Stratocaster",
    // Short product description shown to the customer.
    description: "Versatile tone with a timeless design.",
    // Product price stored as a display string.
    price: "$799",
    // Relative path to this product's image file.
    image: "assets/images/fender/fender-player-stratocaster.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 8,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 2,
    // Brand slug used by filters and brand grouping.
    brand: "fender",
    // Human-readable brand name shown on the website.
    brandName: "Fender",
    // Full product name displayed on the product card and details page.
    name: "Fender Player Telecaster",
    // Short product description shown to the customer.
    description: "Classic Telecaster twang with a versatile modern sound.",
    // Product price stored as a display string.
    price: "$799",
    // Relative path to this product's image file.
    image: "assets/images/fender/fender-player-telecaster.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 3,
    // Brand slug used by filters and brand grouping.
    brand: "fender",
    // Human-readable brand name shown on the website.
    brandName: "Fender",
    // Full product name displayed on the product card and details page.
    name: "Fender Player II Jazzmaster",
    // Short product description shown to the customer.
    description: "Distinctive offset style with rich, expressive tones.",
    // Product price stored as a display string.
    price: "$899",
    // Relative path to this product's image file.
    image: "assets/images/fender/fender-player-jazzmaster.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 4,
    // Brand slug used by filters and brand grouping.
    brand: "fender",
    // Human-readable brand name shown on the website.
    brandName: "Fender",
    // Full product name displayed on the product card and details page.
    name: "Fender Player II Mustang",
    // Short product description shown to the customer.
    description: "Compact design with punchy and dynamic tones.",
    // Product price stored as a display string.
    price: "$829",
    // Relative path to this product's image file.
    image: "assets/images/fender/fender-player-mustang.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 5,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 5,
    // Brand slug used by filters and brand grouping.
    brand: "fender",
    // Human-readable brand name shown on the website.
    brandName: "Fender",
    // Full product name displayed on the product card and details page.
    name: "Fender American Professional II Stratocaster",
    // Short product description shown to the customer.
    description: "Premium feel and exceptional performance.",
    // Product price stored as a display string.
    price: "$1,699",
    // Relative path to this product's image file.
    image: "assets/images/fender/fender-american-stratocaster.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 6,
    // Brand slug used by filters and brand grouping.
    brand: "fender",
    // Human-readable brand name shown on the website.
    brandName: "Fender",
    // Full product name displayed on the product card and details page.
    name: "Fender American Professional II Telecaster",
    // Short product description shown to the customer.
    description: "A refined Telecaster built for professional players.",
    // Product price stored as a display string.
    price: "$1,699",
    // Relative path to this product's image file.
    image: "assets/images/fender/fender-american-telecaster.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 7,
    // Brand slug used by filters and brand grouping.
    brand: "fender",
    // Human-readable brand name shown on the website.
    brandName: "Fender",
    // Full product name displayed on the product card and details page.
    name: "Fender Vintera II 60s Stratocaster",
    // Short product description shown to the customer.
    description: "Vintage-inspired sound and classic styling.",
    // Product price stored as a display string.
    price: "$1,149",
    // Relative path to this product's image file.
    image: "assets/images/fender/fender-vintera-stratocaster.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 8,
    // Brand slug used by filters and brand grouping.
    brand: "fender",
    // Human-readable brand name shown on the website.
    brandName: "Fender",
    // Full product name displayed on the product card and details page.
    name: "Fender CD-60S Acoustic",
    // Short product description shown to the customer.
    description: "Comfortable playability and a warm acoustic sound.",
    // Product price stored as a display string.
    price: "$229",
    // Relative path to this product's image file.
    image: "assets/images/fender/fender-60s-acoustic.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 4,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 9,
    // Brand slug used by filters and brand grouping.
    brand: "gibson",
    // Human-readable brand name shown on the website.
    brandName: "Gibson",
    // Full product name displayed on the product card and details page.
    name: "Gibson Les Paul Standard 50s",
    // Short product description shown to the customer.
    description: "Rich sustain and iconic rock sound.",
    // Product price stored as a display string.
    price: "$2,799",
    // Relative path to this product's image file.
    image: "assets/images/gibson/gibson-les-paul-standard-50s.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 10,
    // Brand slug used by filters and brand grouping.
    brand: "gibson",
    // Human-readable brand name shown on the website.
    brandName: "Gibson",
    // Full product name displayed on the product card and details page.
    name: "Gibson SG Standard",
    // Short product description shown to the customer.
    description: "Lightweight body with powerful rock character.",
    // Product price stored as a display string.
    price: "$1,799",
    // Relative path to this product's image file.
    image: "assets/images/gibson/gibson-sg-standard.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 11,
    // Brand slug used by filters and brand grouping.
    brand: "gibson",
    // Human-readable brand name shown on the website.
    brandName: "Gibson",
    // Full product name displayed on the product card and details page.
    name: "Gibson ES-335",
    // Short product description shown to the customer.
    description: "Classic semi-hollow design with warm, versatile tones.",
    // Product price stored as a display string.
    price: "$3,499",
    // Relative path to this product's image file.
    image: "assets/images/gibson/gibson-es-335.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 12,
    // Brand slug used by filters and brand grouping.
    brand: "gibson",
    // Human-readable brand name shown on the website.
    brandName: "Gibson",
    // Full product name displayed on the product card and details page.
    name: "Gibson Les Paul Studio",
    // Short product description shown to the customer.
    description: "Classic Les Paul performance with a clean design.",
    // Product price stored as a display string.
    price: "$1,599",
    // Relative path to this product's image file.
    image: "assets/images/gibson/gibson-les-paul-studio.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 4,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 13,
    // Brand slug used by filters and brand grouping.
    brand: "gibson",
    // Human-readable brand name shown on the website.
    brandName: "Gibson",
    // Full product name displayed on the product card and details page.
    name: "Gibson J-45 Standard",
    // Short product description shown to the customer.
    description: "Iconic acoustic guitar with a rich, balanced voice.",
    // Product price stored as a display string.
    price: "$2,999",
    // Relative path to this product's image file.
    image: "assets/images/gibson/gibson-j-45-standard.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 14,
    // Brand slug used by filters and brand grouping.
    brand: "gibson",
    // Human-readable brand name shown on the website.
    brandName: "Gibson",
    // Full product name displayed on the product card and details page.
    name: "Gibson Les Paul Custom",
    // Short product description shown to the customer.
    description: "Elegant appointments and a commanding sound.",
    // Product price stored as a display string.
    price: "$4,999",
    // Relative path to this product's image file.
    image: "assets/images/gibson/gibson-les-paul-custom.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 15,
    // Brand slug used by filters and brand grouping.
    brand: "gibson",
    // Human-readable brand name shown on the website.
    brandName: "Gibson",
    // Full product name displayed on the product card and details page.
    name: "Gibson Explorer",
    // Short product description shown to the customer.
    description: "Bold body shape and powerful electric tone.",
    // Product price stored as a display string.
    price: "$1,999",
    // Relative path to this product's image file.
    image: "assets/images/gibson/gibson-explorer.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 16,
    // Brand slug used by filters and brand grouping.
    brand: "gibson",
    // Human-readable brand name shown on the website.
    brandName: "Gibson",
    // Full product name displayed on the product card and details page.
    name: "Gibson Flying V",
    // Short product description shown to the customer.
    description: "A striking classic built for high-energy performance.",
    // Product price stored as a display string.
    price: "$1,999",
    // Relative path to this product's image file.
    image: "assets/images/gibson/gibson-flying-v.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 17,
    // Brand slug used by filters and brand grouping.
    brand: "epiphone",
    // Human-readable brand name shown on the website.
    brandName: "Epiphone",
    // Full product name displayed on the product card and details page.
    name: "Epiphone Les Paul Standard 60s",
    // Short product description shown to the customer.
    description: "Classic Les Paul looks and versatile humbucker tone.",
    // Product price stored as a display string.
    price: "$699",
    // Relative path to this product's image file.
    image: "assets/images/epiphone/epiphone-les-paul-standard-60s.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 6,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 18,
    // Brand slug used by filters and brand grouping.
    brand: "epiphone",
    // Human-readable brand name shown on the website.
    brandName: "Epiphone",
    // Full product name displayed on the product card and details page.
    name: "Epiphone SG Standard",
    // Short product description shown to the customer.
    description: "A lightweight classic with punchy rock sound.",
    // Product price stored as a display string.
    price: "$599",
    // Relative path to this product's image file.
    image: "assets/images/epiphone/epiphone-sg-standard.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 19,
    // Brand slug used by filters and brand grouping.
    brand: "epiphone",
    // Human-readable brand name shown on the website.
    brandName: "Epiphone",
    // Full product name displayed on the product card and details page.
    name: "Epiphone Casino",
    // Short product description shown to the customer.
    description: "A fully hollow electric with bright, open character.",
    // Product price stored as a display string.
    price: "$699",
    // Relative path to this product's image file.
    image: "assets/images/epiphone/epiphone-casino.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 20,
    // Brand slug used by filters and brand grouping.
    brand: "epiphone",
    // Human-readable brand name shown on the website.
    brandName: "Epiphone",
    // Full product name displayed on the product card and details page.
    name: "Epiphone ES-335",
    // Short product description shown to the customer.
    description: "A versatile semi-hollow guitar for many styles.",
    // Product price stored as a display string.
    price: "$599",
    // Relative path to this product's image file.
    image: "assets/images/epiphone/epiphone-es-335.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 4,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 21,
    // Brand slug used by filters and brand grouping.
    brand: "epiphone",
    // Human-readable brand name shown on the website.
    brandName: "Epiphone",
    // Full product name displayed on the product card and details page.
    name: "Epiphone Les Paul Special",
    // Short product description shown to the customer.
    description: "Straightforward design with bold P-90 character.",
    // Product price stored as a display string.
    price: "$449",
    // Relative path to this product's image file.
    image: "assets/images/epiphone/epiphone-les-paul-special.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 22,
    // Brand slug used by filters and brand grouping.
    brand: "epiphone",
    // Human-readable brand name shown on the website.
    brandName: "Epiphone",
    // Full product name displayed on the product card and details page.
    name: "Epiphone Hummingbird",
    // Short product description shown to the customer.
    description: "A square-shoulder acoustic with a full voice.",
    // Product price stored as a display string.
    price: "$899",
    // Relative path to this product's image file.
    image: "assets/images/epiphone/epiphone-hummingbird.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 23,
    // Brand slug used by filters and brand grouping.
    brand: "epiphone",
    // Human-readable brand name shown on the website.
    brandName: "Epiphone",
    // Full product name displayed on the product card and details page.
    name: "Epiphone Inspired by Gibson J-45",
    // Short product description shown to the customer.
    description: "Warm acoustic sound for stage and studio.",
    // Product price stored as a display string.
    price: "$799",
    // Relative path to this product's image file.
    image: "assets/images/epiphone/epiphone-inspired-by-gibson-j-45.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 24,
    // Brand slug used by filters and brand grouping.
    brand: "epiphone",
    // Human-readable brand name shown on the website.
    brandName: "Epiphone",
    // Full product name displayed on the product card and details page.
    name: "Epiphone Flying V",
    // Short product description shown to the customer.
    description: "A bold electric design with strong stage presence.",
    // Product price stored as a display string.
    price: "$699",
    // Relative path to this product's image file.
    image: "assets/images/epiphone/epiphone-flying-v.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 25,
    // Brand slug used by filters and brand grouping.
    brand: "ibanez",
    // Human-readable brand name shown on the website.
    brandName: "Ibanez",
    // Full product name displayed on the product card and details page.
    name: "Ibanez RG550 Genesis Collection",
    // Short product description shown to the customer.
    description: "Built for speed, precision and shredding.",
    // Product price stored as a display string.
    price: "$999",
    // Relative path to this product's image file.
    image: "assets/images/ibanez.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 26,
    // Brand slug used by filters and brand grouping.
    brand: "ibanez",
    // Human-readable brand name shown on the website.
    brandName: "Ibanez",
    // Full product name displayed on the product card and details page.
    name: "Ibanez AZES40",
    // Short product description shown to the customer.
    description: "Modern versatility and comfortable playability.",
    // Product price stored as a display string.
    price: "$349",
    // Relative path to this product's image file.
    image: "assets/images/ibanez-azes40.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 27,
    // Brand slug used by filters and brand grouping.
    brand: "ibanez",
    // Human-readable brand name shown on the website.
    brandName: "Ibanez",
    // Full product name displayed on the product card and details page.
    name: "Ibanez GRG121DX",
    // Short product description shown to the customer.
    description: "A powerful and affordable guitar for rock players.",
    // Product price stored as a display string.
    price: "$229",
    // Relative path to this product's image file.
    image: "assets/images/ibanez-grg121dx.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 5,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 28,
    // Brand slug used by filters and brand grouping.
    brand: "ibanez",
    // Human-readable brand name shown on the website.
    brandName: "Ibanez",
    // Full product name displayed on the product card and details page.
    name: "Ibanez Artcore AS73",
    // Short product description shown to the customer.
    description: "Semi-hollow construction with warm, expressive tones.",
    // Product price stored as a display string.
    price: "$599",
    // Relative path to this product's image file.
    image: "assets/images/ibanez-as73.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 29,
    // Brand slug used by filters and brand grouping.
    brand: "ibanez",
    // Human-readable brand name shown on the website.
    brandName: "Ibanez",
    // Full product name displayed on the product card and details page.
    name: "Ibanez RG652AHM",
    // Short product description shown to the customer.
    description: "Fast playability and focused high-output tone.",
    // Product price stored as a display string.
    price: "$1,699",
    // Relative path to this product's image file.
    image: "assets/images/ibanez-rg652ahm.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 30,
    // Brand slug used by filters and brand grouping.
    brand: "ibanez",
    // Human-readable brand name shown on the website.
    brandName: "Ibanez",
    // Full product name displayed on the product card and details page.
    name: "Ibanez S series S521",
    // Short product description shown to the customer.
    description: "A slim, lightweight body for agile playing.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/ibanez-s521.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 4,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 31,
    // Brand slug used by filters and brand grouping.
    brand: "ibanez",
    // Human-readable brand name shown on the website.
    brandName: "Ibanez",
    // Full product name displayed on the product card and details page.
    name: "Ibanez Artwood AW54",
    // Short product description shown to the customer.
    description: "Natural acoustic tone with a warm mahogany body.",
    // Product price stored as a display string.
    price: "$299",
    // Relative path to this product's image file.
    image: "assets/images/ibanez-aw54.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 32,
    // Brand slug used by filters and brand grouping.
    brand: "ibanez",
    // Human-readable brand name shown on the website.
    brandName: "Ibanez",
    // Full product name displayed on the product card and details page.
    name: "Ibanez SR300E Bass",
    // Short product description shown to the customer.
    description: "Comfortable bass design with flexible electronics.",
    // Product price stored as a display string.
    price: "$399",
    // Relative path to this product's image file.
    image: "assets/images/ibanez-sr300e.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 33,
    // Brand slug used by filters and brand grouping.
    brand: "yamaha",
    // Human-readable brand name shown on the website.
    brandName: "Yamaha",
    // Full product name displayed on the product card and details page.
    name: "Yamaha FG800",
    // Short product description shown to the customer.
    description: "Warm acoustic tone for everyday playing.",
    // Product price stored as a display string.
    price: "$229",
    // Relative path to this product's image file.
    image: "assets/images/yamaha.webp",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 10,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 34,
    // Brand slug used by filters and brand grouping.
    brand: "yamaha",
    // Human-readable brand name shown on the website.
    brandName: "Yamaha",
    // Full product name displayed on the product card and details page.
    name: "Yamaha F310",
    // Short product description shown to the customer.
    description: "A reliable acoustic guitar for beginners.",
    // Product price stored as a display string.
    price: "$199",
    // Relative path to this product's image file.
    image: "assets/images/yamaha-f310.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 6,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 35,
    // Brand slug used by filters and brand grouping.
    brand: "yamaha",
    // Human-readable brand name shown on the website.
    brandName: "Yamaha",
    // Full product name displayed on the product card and details page.
    name: "Yamaha FS800",
    // Short product description shown to the customer.
    description: "Compact body with a clear and balanced acoustic tone.",
    // Product price stored as a display string.
    price: "$249",
    // Relative path to this product's image file.
    image: "assets/images/yamaha-fs800.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 36,
    // Brand slug used by filters and brand grouping.
    brand: "yamaha",
    // Human-readable brand name shown on the website.
    brandName: "Yamaha",
    // Full product name displayed on the product card and details page.
    name: "Yamaha APX600",
    // Short product description shown to the customer.
    description: "Slim-body acoustic-electric guitar for live performance.",
    // Product price stored as a display string.
    price: "$349",
    // Relative path to this product's image file.
    image: "assets/images/yamaha-apx600.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 37,
    // Brand slug used by filters and brand grouping.
    brand: "yamaha",
    // Human-readable brand name shown on the website.
    brandName: "Yamaha",
    // Full product name displayed on the product card and details page.
    name: "Yamaha Pacifica 112V",
    // Short product description shown to the customer.
    description: "Versatile electric guitar with excellent value.",
    // Product price stored as a display string.
    price: "$329",
    // Relative path to this product's image file.
    image: "assets/images/yamaha-pacifica.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 7,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 38,
    // Brand slug used by filters and brand grouping.
    brand: "yamaha",
    // Human-readable brand name shown on the website.
    brandName: "Yamaha",
    // Full product name displayed on the product card and details page.
    name: "Yamaha Revstar Element RSE20",
    // Short product description shown to the customer.
    description: "Distinctive styling and versatile electric tones.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/yamaha-revstar-rse20.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 39,
    // Brand slug used by filters and brand grouping.
    brand: "yamaha",
    // Human-readable brand name shown on the website.
    brandName: "Yamaha",
    // Full product name displayed on the product card and details page.
    name: "Yamaha FGX800C",
    // Short product description shown to the customer.
    description: "A cutaway acoustic-electric with stage-ready features.",
    // Product price stored as a display string.
    price: "$399",
    // Relative path to this product's image file.
    image: "assets/images/yamaha-fgx800c.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 40,
    // Brand slug used by filters and brand grouping.
    brand: "yamaha",
    // Human-readable brand name shown on the website.
    brandName: "Yamaha",
    // Full product name displayed on the product card and details page.
    name: "Yamaha TRBX304 Bass",
    // Short product description shown to the customer.
    description: "A comfortable bass with flexible tone controls.",
    // Product price stored as a display string.
    price: "$399",
    // Relative path to this product's image file.
    image: "assets/images/yamaha-trbx304.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 41,
    // Brand slug used by filters and brand grouping.
    brand: "prs",
    // Human-readable brand name shown on the website.
    brandName: "PRS",
    // Full product name displayed on the product card and details page.
    name: "PRS SE Custom 24",
    // Short product description shown to the customer.
    description: "A versatile guitar with a wide range of tones.",
    // Product price stored as a display string.
    price: "$899",
    // Relative path to this product's image file.
    image: "assets/images/prs-se-custom-24.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 4,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 42,
    // Brand slug used by filters and brand grouping.
    brand: "prs",
    // Human-readable brand name shown on the website.
    brandName: "PRS",
    // Full product name displayed on the product card and details page.
    name: "PRS SE McCarty 594",
    // Short product description shown to the customer.
    description: "Vintage-inspired feel with modern reliability.",
    // Product price stored as a display string.
    price: "$999",
    // Relative path to this product's image file.
    image: "assets/images/prs-se-mccarty-594.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 43,
    // Brand slug used by filters and brand grouping.
    brand: "prs",
    // Human-readable brand name shown on the website.
    brandName: "PRS",
    // Full product name displayed on the product card and details page.
    name: "PRS SE CE 24 Standard Satin",
    // Short product description shown to the customer.
    description: "A lively bolt-on design with clear articulation.",
    // Product price stored as a display string.
    price: "$599",
    // Relative path to this product's image file.
    image: "assets/images/prs-se-ce24-satin.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 44,
    // Brand slug used by filters and brand grouping.
    brand: "prs",
    // Human-readable brand name shown on the website.
    brandName: "PRS",
    // Full product name displayed on the product card and details page.
    name: "PRS SE Silver Sky",
    // Short product description shown to the customer.
    description: "A modern take on a classic single-coil platform.",
    // Product price stored as a display string.
    price: "$849",
    // Relative path to this product's image file.
    image: "assets/images/prs-se-silver-sky.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 45,
    // Brand slug used by filters and brand grouping.
    brand: "prs",
    // Human-readable brand name shown on the website.
    brandName: "PRS",
    // Full product name displayed on the product card and details page.
    name: "PRS SE Paul's Guitar",
    // Short product description shown to the customer.
    description: "Flexible switching and a distinctive PRS voice.",
    // Product price stored as a display string.
    price: "$999",
    // Relative path to this product's image file.
    image: "assets/images/prs-se-pauls-guitar.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 46,
    // Brand slug used by filters and brand grouping.
    brand: "prs",
    // Human-readable brand name shown on the website.
    brandName: "PRS",
    // Full product name displayed on the product card and details page.
    name: "PRS SE Hollowbody Standard",
    // Short product description shown to the customer.
    description: "Resonant hollowbody character and smooth response.",
    // Product price stored as a display string.
    price: "$1,199",
    // Relative path to this product's image file.
    image: "assets/images/prs-se-hollowbody-standard.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 47,
    // Brand slug used by filters and brand grouping.
    brand: "prs",
    // Human-readable brand name shown on the website.
    brandName: "PRS",
    // Full product name displayed on the product card and details page.
    name: "PRS S2 Custom 24",
    // Short product description shown to the customer.
    description: "A refined instrument for stage and studio.",
    // Product price stored as a display string.
    price: "$1,699",
    // Relative path to this product's image file.
    image: "assets/images/prs-s2-custom-24.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 48,
    // Brand slug used by filters and brand grouping.
    brand: "prs",
    // Human-readable brand name shown on the website.
    brandName: "PRS",
    // Full product name displayed on the product card and details page.
    name: "PRS SE P20E",
    // Short product description shown to the customer.
    description: "A compact parlor acoustic with a warm voice.",
    // Product price stored as a display string.
    price: "$599",
    // Relative path to this product's image file.
    image: "assets/images/prs-se-p20e.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 49,
    // Brand slug used by filters and brand grouping.
    brand: "gretsch",
    // Human-readable brand name shown on the website.
    brandName: "Gretsch",
    // Full product name displayed on the product card and details page.
    name: "Gretsch G2622 Streamliner Center Block",
    // Short product description shown to the customer.
    description: "A lively center-block semi-hollow guitar.",
    // Product price stored as a display string.
    price: "$599",
    // Relative path to this product's image file.
    image: "assets/images/gretsch-g2622.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 50,
    // Brand slug used by filters and brand grouping.
    brand: "gretsch",
    // Human-readable brand name shown on the website.
    brandName: "Gretsch",
    // Full product name displayed on the product card and details page.
    name: "Gretsch G5420T Electromatic Hollow Body",
    // Short product description shown to the customer.
    description: "Classic hollowbody character and unmistakable style.",
    // Product price stored as a display string.
    price: "$899",
    // Relative path to this product's image file.
    image: "assets/images/gretsch-g5420t.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 51,
    // Brand slug used by filters and brand grouping.
    brand: "gretsch",
    // Human-readable brand name shown on the website.
    brandName: "Gretsch",
    // Full product name displayed on the product card and details page.
    name: "Gretsch G5220 Electromatic Jet",
    // Short product description shown to the customer.
    description: "A solidbody design with punchy, articulate tone.",
    // Product price stored as a display string.
    price: "$599",
    // Relative path to this product's image file.
    image: "assets/images/gretsch-g5220.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 52,
    // Brand slug used by filters and brand grouping.
    brand: "gretsch",
    // Human-readable brand name shown on the website.
    brandName: "Gretsch",
    // Full product name displayed on the product card and details page.
    name: "Gretsch G5230T Electromatic Jet",
    // Short product description shown to the customer.
    description: "Classic Jet styling with a Bigsby-style vibrato.",
    // Product price stored as a display string.
    price: "$699",
    // Relative path to this product's image file.
    image: "assets/images/gretsch-g5230t.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 53,
    // Brand slug used by filters and brand grouping.
    brand: "gretsch",
    // Human-readable brand name shown on the website.
    brandName: "Gretsch",
    // Full product name displayed on the product card and details page.
    name: "Gretsch G2215-P90 Streamliner Junior Jet",
    // Short product description shown to the customer.
    description: "Compact body and expressive P-90 sound.",
    // Product price stored as a display string.
    price: "$399",
    // Relative path to this product's image file.
    image: "assets/images/gretsch-g2215-p90.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 4,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 54,
    // Brand slug used by filters and brand grouping.
    brand: "gretsch",
    // Human-readable brand name shown on the website.
    brandName: "Gretsch",
    // Full product name displayed on the product card and details page.
    name: "Gretsch G5655T Electromatic Center Block Jr",
    // Short product description shown to the customer.
    description: "Compact center-block design for stage use.",
    // Product price stored as a display string.
    price: "$899",
    // Relative path to this product's image file.
    image: "assets/images/gretsch-g5655t.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 55,
    // Brand slug used by filters and brand grouping.
    brand: "gretsch",
    // Human-readable brand name shown on the website.
    brandName: "Gretsch",
    // Full product name displayed on the product card and details page.
    name: "Gretsch G6136T White Falcon",
    // Short product description shown to the customer.
    description: "A striking hollowbody with a rich, open voice.",
    // Product price stored as a display string.
    price: "$3,999",
    // Relative path to this product's image file.
    image: "assets/images/gretsch-white-falcon.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 56,
    // Brand slug used by filters and brand grouping.
    brand: "gretsch",
    // Human-readable brand name shown on the website.
    brandName: "Gretsch",
    // Full product name displayed on the product card and details page.
    name: "Gretsch G9500 Jim Dandy",
    // Short product description shown to the customer.
    description: "A compact parlor acoustic with vintage charm.",
    // Product price stored as a display string.
    price: "$199",
    // Relative path to this product's image file.
    image: "assets/images/gretsch-jim-dandy.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 57,
    // Brand slug used by filters and brand grouping.
    brand: "taylor",
    // Human-readable brand name shown on the website.
    brandName: "Taylor",
    // Full product name displayed on the product card and details page.
    name: "Taylor 214ce",
    // Short product description shown to the customer.
    description: "Grand Auditorium acoustic-electric with balanced tone.",
    // Product price stored as a display string.
    price: "$999",
    // Relative path to this product's image file.
    image: "assets/images/products/taylor-1.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 5,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 58,
    // Brand slug used by filters and brand grouping.
    brand: "taylor",
    // Human-readable brand name shown on the website.
    brandName: "Taylor",
    // Full product name displayed on the product card and details page.
    name: "Taylor 114ce",
    // Short product description shown to the customer.
    description: "Versatile acoustic-electric guitar for stage and home.",
    // Product price stored as a display string.
    price: "$799",
    // Relative path to this product's image file.
    image: "assets/images/products/taylor-2.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 7,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 59,
    // Brand slug used by filters and brand grouping.
    brand: "taylor",
    // Human-readable brand name shown on the website.
    brandName: "Taylor",
    // Full product name displayed on the product card and details page.
    name: "Taylor 314ce",
    // Short product description shown to the customer.
    description: "A refined Grand Auditorium with rich, clear projection.",
    // Product price stored as a display string.
    price: "$2,199",
    // Relative path to this product's image file.
    image: "assets/images/products/taylor-3.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 60,
    // Brand slug used by filters and brand grouping.
    brand: "taylor",
    // Human-readable brand name shown on the website.
    brandName: "Taylor",
    // Full product name displayed on the product card and details page.
    name: "Taylor 414ce",
    // Short product description shown to the customer.
    description: "Premium tonewoods and expressive acoustic response.",
    // Product price stored as a display string.
    price: "$2,799",
    // Relative path to this product's image file.
    image: "assets/images/products/taylor-4.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 6,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 61,
    // Brand slug used by filters and brand grouping.
    brand: "taylor",
    // Human-readable brand name shown on the website.
    brandName: "Taylor",
    // Full product name displayed on the product card and details page.
    name: "Taylor GS Mini",
    // Short product description shown to the customer.
    description: "Compact body with a full, lively sound.",
    // Product price stored as a display string.
    price: "$599",
    // Relative path to this product's image file.
    image: "assets/images/products/taylor-5.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 62,
    // Brand slug used by filters and brand grouping.
    brand: "taylor",
    // Human-readable brand name shown on the website.
    brandName: "Taylor",
    // Full product name displayed on the product card and details page.
    name: "Taylor Academy 10",
    // Short product description shown to the customer.
    description: "Comfortable dreadnought designed for everyday playing.",
    // Product price stored as a display string.
    price: "$699",
    // Relative path to this product's image file.
    image: "assets/images/products/taylor-6.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 63,
    // Brand slug used by filters and brand grouping.
    brand: "taylor",
    // Human-readable brand name shown on the website.
    brandName: "Taylor",
    // Full product name displayed on the product card and details page.
    name: "Taylor AD17e",
    // Short product description shown to the customer.
    description: "Grand Pacific body with a warm, round voice.",
    // Product price stored as a display string.
    price: "$1,999",
    // Relative path to this product's image file.
    image: "assets/images/products/taylor-7.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 64,
    // Brand slug used by filters and brand grouping.
    brand: "taylor",
    // Human-readable brand name shown on the website.
    brandName: "Taylor",
    // Full product name displayed on the product card and details page.
    name: "Taylor Builder’s Edition 814ce",
    // Short product description shown to the customer.
    description: "Premium acoustic-electric with detailed, balanced tone.",
    // Product price stored as a display string.
    price: "$4,499",
    // Relative path to this product's image file.
    image: "assets/images/products/taylor-8.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 8,
  },
];

const guitarBrands = [
  // Each object connects a brand slug to its display name.
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "fender",
    // Brand name displayed to customers.
    name: "Fender",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "gibson",
    // Brand name displayed to customers.
    name: "Gibson",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "epiphone",
    // Brand name displayed to customers.
    name: "Epiphone",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "ibanez",
    // Brand name displayed to customers.
    name: "Ibanez",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "yamaha",
    // Brand name displayed to customers.
    name: "Yamaha",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "prs",
    // Brand name displayed to customers.
    name: "PRS",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "gretsch",
    // Brand name displayed to customers.
    name: "Gretsch",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "taylor",
    // Brand name displayed to customers.
    name: "Taylor",
  },
];

// ==========================================
// Shop Rendering and Filters
// ==========================================

// Find the container where dynamically generated shop products will appear.
const shopContainer = document.querySelector("#shop-products-container");
// Find the guitar-type filter control.
const typeFilter = document.querySelector("#type-filter");
// Find the brand filter control.
const brandFilter = document.querySelector("#brand-filter");
// Find the stock-status filter control.
const stockFilter = document.querySelector("#stock-filter");
// Find the product sorting control.
const sortFilter = document.querySelector("#sort-filter");
// Find the product search input.
const productSearch = document.querySelector("#product-search");
// Find the minimum and maximum price range slider controls.
const minPriceFilter = document.querySelector("#min-price-filter");
const maxPriceFilter = document.querySelector("#max-price-filter");
// Find the labels that display the selected minimum and maximum prices.
const minPriceValue = document.querySelector("#min-price-value");
const maxPriceValue = document.querySelector("#max-price-value");
// Find the colored part of the price range track.
const priceRangeProgress = document.querySelector("#price-range-progress");
// Find the element that reports how many products are visible.
const productCount = document.querySelector("#product-count");
// Find the message shown when no products match the filters.
const noProductsMessage = document.querySelector("#no-products-message");
// Find the button that resets all filters.
const clearFiltersButton = document.querySelector("#clear-filters");

// Escape special HTML characters to reduce the risk of HTML injection.
function escapeHTML(value) {
  // Convert the input to a string and replace unsafe characters.
  return String(value).replace(
    // Match ampersands, angle brackets, quotation marks, and apostrophes.
    /[&<>"']/g,
    // Convert each matched character into its safe HTML entity.
    (character) =>
      ({
        // Escape an ampersand.
        "&": "&amp;",
        // Escape a less-than sign.
        "<": "&lt;",
        // Escape a greater-than sign.
        ">": "&gt;",
        // Escape a double quotation mark.
        '"': "&quot;",
        // Escape a single quotation mark.
        "'": "&#39;",
      })[character],
  );
}

// Add every available brand as an option in the brand filter.
function renderBrandOptions() {
  // Stop if the brand filter does not exist on this page.
  if (!brandFilter) return;
  // Loop through the list of known guitar brands.
  guitarBrands.forEach((brand) => {
    // Create a new dropdown option for the current brand.
    const option = document.createElement("option");
    // Use the brand slug as the option's underlying value.
    option.value = brand.slug;
    // Show the readable brand name in the dropdown.
    option.textContent = brand.name;
    // Add the option to the brand filter.
    brandFilter.appendChild(option);
  });
}

// Build and return one complete product card from a product record.
function createProductCard(product) {
  // Create an article element to represent the product card.
  const card = document.createElement("article");
  // Apply the CSS class used to style product cards.
  card.className = "product-card";
  // Store the product ID in a data attribute on the card.
  card.dataset.productId = product.id;
  // Store the guitar category on the card for possible styling or filtering.
  card.dataset.type = product.type;

  // Create the product image element.
  const image = document.createElement("img");
  // Set the image source from the product data.
  image.src = product.image;
  // Set alternative text for accessibility.
  image.alt = product.name;
  // Lazy-load the image when it approaches the viewport.
  image.loading = "lazy";
  // Listen for an image-loading error.
  image.addEventListener(
    "error",
    // Run this fallback when the image cannot be loaded.
    () => {
      // Hide the broken image element.
      image.hidden = true;
      // Find the placeholder text inside this card.
      const fallback = card.querySelector(".image-placeholder");
      // Show the placeholder if it exists.
      if (fallback) fallback.hidden = false;
    },
    // Run the error handler only once.
    { once: true },
  );

  // Create a wrapper to hold the image and its fallback text.
  const imageWrap = document.createElement("div");
  // Apply the image wrapper styling class.
  imageWrap.className = "product-image";
  // Create a text placeholder in case the image is unavailable.
  const fallback = document.createElement("span");
  // Apply the placeholder styling class.
  fallback.className = "image-placeholder";
  // Choose placeholder text based on the guitar category.
  fallback.textContent =
    // Check whether this product is a bass guitar.
    product.type === "bass"
      ? // Use the bass guitar label.
        "BASS GUITAR"
      : // Otherwise, check whether this product is acoustic.
        product.type === "acoustic"
        ? // Use the acoustic guitar label.
          "ACOUSTIC GUITAR"
        : // Use the electric guitar label for all other types.
          "ELECTRIC GUITAR";
  // Keep the placeholder hidden unless the image fails.
  fallback.hidden = true;
  // Place both the image and its placeholder inside the wrapper.
  imageWrap.append(image, fallback);

  // Create the container for the product's text information.
  const info = document.createElement("div");
  // Apply the product information styling class.
  info.className = "product-info";
  // Insert the product name safely into the card's HTML.

  info.innerHTML = `
  <h3 class="product-name">${escapeHTML(product.name)}</h3>
  <p class="product-description">${escapeHTML(product.description)}</p>
  <p class="product-price">${escapeHTML(product.price)}</p>
`;

  // Create a paragraph to show the product's stock status.
  const stock = document.createElement("p");
  // Add a stock-specific class so CSS can style each status.
  stock.className = `product-stock ${product.stock}`;
  // Create the small colored stock indicator dot.
  const dot = document.createElement("span");
  // Apply the stock indicator styling class.
  dot.className = "stock-dot";
  // Add the stock indicator dot to the status paragraph.
  stock.appendChild(dot);
  // Add the matching human-readable stock label.
  stock.appendChild(
    // Create a text node so the label is inserted as plain text.
    document.createTextNode(
      // Check whether the product is available.
      product.stock === "in-stock"
        ? // Display the In Stock label.
          "In Stock"
        : // Otherwise, check whether only a limited quantity remains.
          product.stock === "low-stock"
          ? // Display the Limited Stock label.
            "Limited Stock"
          : // Display the Out of Stock label when neither condition matches.
            "Out of Stock",
    ),
  );
  // Show the exact available quantity only when it is greater than zero.
  if (product.quantity > 0 && product.stock !== "out-of-stock") {
    // Create an element for the available unit count.
    const quantity = document.createElement("span");
    // Apply the available-quantity styling class.
    quantity.className = "stock-quantity";
    // Display how many units are available.
    quantity.textContent = `${product.quantity} available`;
    // Add the quantity label to the stock paragraph.
    stock.appendChild(quantity);
  }
  // Add the stock information to the product information container.
  info.appendChild(stock);

  // Create a wrapper for the product action buttons.
  const actions = document.createElement("div");
  // Apply the product actions styling class.
  actions.className = "product-actions";
  // Create the Add to Cart button.
  const addButton = document.createElement("button");
  // Make sure the button does not submit a form.
  addButton.type = "button";
  // Apply the class used by the cart click handler and CSS.
  addButton.className = "add-to-cart";
  // Set the button's visible label.
  addButton.textContent = "Add to Cart";
  // Disable adding the product when it is out of stock.
  addButton.disabled = product.stock === "out-of-stock";
  // Create a link to the product details page.
  const detailsLink = document.createElement("a");
  // Apply the View Details styling class.
  detailsLink.className = "view-details";
  // Pass the product ID in the URL so the details page knows what to show.
  detailsLink.href = `product-detail.html?id=${product.id}`;
  // Set the link's visible label.
  detailsLink.textContent = "View Details";
  // Place both action controls inside the actions wrapper.
  actions.append(addButton, detailsLink);

  // Assemble the image, product information, and actions into the card.
  card.append(imageWrap, info, actions);
  // Return the completed card so it can be added to the shop.
  return card;
}

// Render all products, grouped into their respective brand sections.
function renderShopProducts() {
  // Stop if this page has no shop products container.
  if (!shopContainer) return;
  // Clear previously rendered products before rebuilding the shop.
  shopContainer.innerHTML = "";
  // Loop through each brand to create a separate brand section.
  guitarBrands.forEach((brand) => {
    // Select only products belonging to the current brand.
    const brandProducts = guitarProducts.filter(
      // Compare each product's brand slug with the current brand slug.
      (product) => product.brand === brand.slug,
    );
    // Create a section element for this brand's products.
    const section = document.createElement("section");
    // Apply the brand section styling class.
    section.className = "brand-section";
    // Give the section an ID that can be targeted by a URL hash.
    section.id = `brand-${brand.slug}`;
    // Create a heading for the brand section.
    const heading = document.createElement("h2");
    // Display the brand name followed by the word Collection.
    heading.textContent = `${brand.name} Collection`;
    // Create a grid to hold this brand's product cards.
    const grid = document.createElement("div");
    // Apply the product grid styling class.
    grid.className = "products-grid";
    // Loop through the products belonging to this brand.
    brandProducts.forEach((product) =>
      // Create each product card and add it to the grid.
      grid.appendChild(createProductCard(product)),
    );
    // Place the heading and product grid inside the brand section.
    section.append(heading, grid);
    // Add the completed brand section to the shop page.
    shopContainer.appendChild(section);
  });
}

// Apply the selected filters and sorting option to the shop.
function filterProducts() {
  // Stop if the shop container or any required filter is missing.
  if (!shopContainer || !typeFilter || !brandFilter || !stockFilter) return;

  // Read the selected filter values.
  const selectedType = typeFilter.value;
  const selectedBrand = brandFilter.value;
  const selectedStock = stockFilter.value;
  const selectedSort = sortFilter?.value || "default";
  const searchTerm = productSearch?.value.trim().toLowerCase() || "";
  const minPrice =
    minPriceFilter?.value.trim() === "" ? null : Number(minPriceFilter.value);
  const maxPrice =
    maxPriceFilter?.value.trim() === "" ? null : Number(maxPriceFilter.value);

  // Return true when a product matches every active filter.
  function matchesFilters(product) {
    const brandName =
      guitarBrands.find((brand) => brand.slug === product.brand)?.name ||
      product.brand;
    const searchableText = `${product.name} ${brandName}`.toLowerCase();
    const productPrice =
      Number(String(product.price).replace(/[$,]/g, "")) || 0;

    return (
      (selectedType === "all" || product.type === selectedType) &&
      (selectedBrand === "all" || product.brand === selectedBrand) &&
      (selectedStock === "all" || product.stock === selectedStock) &&
      (minPrice === null || productPrice >= minPrice) &&
      (maxPrice === null || productPrice <= maxPrice) &&
      searchableText.includes(searchTerm)
    );
  }

  // Collect all products that match the active filters.
  const matchingProducts = guitarProducts.filter(matchesFilters);
  const visibleCount = matchingProducts.length;

  // When a sorting option is selected, show one combined list across brands.
  if (selectedSort !== "default") {
    // Hide the original brand-by-brand sections.
    shopContainer.querySelectorAll(".brand-section").forEach((section) => {
      if (!section.classList.contains("sorted-products-section")) {
        section.hidden = true;
      }
    });

    // Find or create the combined sorted-results section.
    let sortedSection = shopContainer.querySelector(".sorted-products-section");

    if (!sortedSection) {
      sortedSection = document.createElement("section");
      sortedSection.className = "brand-section sorted-products-section";

      const heading = document.createElement("h2");
      const grid = document.createElement("div");
      grid.className = "products-grid";

      sortedSection.append(heading, grid);
      shopContainer.appendChild(sortedSection);
    }

    // Update the heading to reflect the selected brand, when applicable.
    const heading = sortedSection.querySelector("h2");
    if (heading) {
      const selectedBrandName = guitarBrands.find(
        (brand) => brand.slug === selectedBrand,
      )?.name;
      heading.textContent = selectedBrandName
        ? `${selectedBrandName} Collection`
        : "All Guitars";
    }

    // Sort matching products together, regardless of their brand.
    const sortedProducts = [...matchingProducts].sort((productA, productB) => {
      const priceA = Number(String(productA.price).replace(/[$,]/g, "")) || 0;
      const priceB = Number(String(productB.price).replace(/[$,]/g, "")) || 0;

      if (selectedSort === "price-low-high") return priceA - priceB;
      if (selectedSort === "price-high-low") return priceB - priceA;
      if (selectedSort === "name-a-z") {
        return productA.name.localeCompare(productB.name);
      }

      return (
        guitarProducts.indexOf(productA) - guitarProducts.indexOf(productB)
      );
    });

    // Rebuild the combined grid in the newly sorted order.
    const sortedGrid = sortedSection.querySelector(".products-grid");
    if (sortedGrid) {
      sortedGrid.innerHTML = "";
      sortedProducts.forEach((product) => {
        sortedGrid.appendChild(createProductCard(product));
      });
    }

    // Hide the combined section when no products match.
    sortedSection.hidden = visibleCount === 0;
  } else {
    // Remove the combined sorted view and restore the original brand sections.
    shopContainer.querySelector(".sorted-products-section")?.remove();

    shopContainer.querySelectorAll(".brand-section").forEach((section) => {
      const brandSlug = section.id.replace("brand-", "");
      const sectionProducts = guitarProducts.filter(
        (product) => product.brand === brandSlug,
      );
      let visibleInSection = 0;

      // Apply the active search and filters to each product card.
      section.querySelectorAll(".product-card").forEach((card) => {
        const product = sectionProducts.find(
          (item) => String(item.id) === card.dataset.productId,
        );
        const isVisible = product ? matchesFilters(product) : false;

        card.hidden = !isVisible;
        if (isVisible) visibleInSection++;
      });

      // Hide brand sections with no matching products.
      section.hidden = visibleInSection === 0;
    });
  }

  // Update the product count.
  if (productCount) {
    productCount.textContent = `Showing ${visibleCount} of ${guitarProducts.length} products`;
  }

  // Show the no-results message only when no products match.
  if (noProductsMessage) {
    noProductsMessage.hidden = visibleCount !== 0;
  }
}

// Initialize shop rendering and filtering only on the shop page.
if (shopContainer && typeFilter && brandFilter && stockFilter) {
  // Populate the brand dropdown.
  renderBrandOptions();
  // Render all product cards grouped by brand.
  renderShopProducts();

  // Set the slider's upper limit to the highest guitar price.
  const highestProductPrice = Math.max(
    ...guitarProducts.map(
      (product) => Number(String(product.price).replace(/[$,]/g, "")) || 0,
    ),
  );
  if (minPriceFilter && maxPriceFilter) {
    minPriceFilter.max = highestProductPrice;
    maxPriceFilter.max = highestProductPrice;
    minPriceFilter.value = 0;
    maxPriceFilter.value = highestProductPrice;
  }

  // Update the price labels and orange track between the two handles.
  function updatePriceRangeUI() {
    if (!minPriceFilter || !maxPriceFilter) return;

    const minimum = Number(minPriceFilter.value);
    const maximum = Number(maxPriceFilter.value);
    const range = highestProductPrice || 1;
    const startPercent = (minimum / range) * 100;
    const endPercent = (maximum / range) * 100;

    if (minPriceValue) {
      minPriceValue.textContent = `$${minimum.toLocaleString("en-US")}`;
      minPriceValue.style.left = `${startPercent}%`;
    }
    if (maxPriceValue) {
      maxPriceValue.textContent = `$${maximum.toLocaleString("en-US")}`;
      maxPriceValue.style.left = `${endPercent}%`;
    }
    if (priceRangeProgress) {
      priceRangeProgress.style.left = `${startPercent}%`;
      priceRangeProgress.style.right = `${100 - endPercent}%`;
    }

    // Keep the active handle above the other one when they overlap.
    minPriceFilter.style.zIndex = minimum >= highestProductPrice ? "3" : "2";
    maxPriceFilter.style.zIndex = maximum <= 0 ? "3" : "2";
  }

  // Keep the two handles from crossing each other.
  function handlePriceRangeChange(changedFilter) {
    if (!minPriceFilter || !maxPriceFilter) return;

    if (Number(minPriceFilter.value) > Number(maxPriceFilter.value)) {
      if (changedFilter === minPriceFilter) {
        minPriceFilter.value = maxPriceFilter.value;
      } else {
        maxPriceFilter.value = minPriceFilter.value;
      }
    }

    updatePriceRangeUI();
    filterProducts();
  }

  updatePriceRangeUI();

  // Read the requested guitar type from homepage category links.
  // Read the requested guitar type from homepage category links.
  // Get the type value from the current page's URL query string.
  const requestedType = new URLSearchParams(window.location.search).get("type");
  // Accept only the three supported guitar categories.
  if (["electric", "acoustic", "bass"].includes(requestedType)) {
    // Preselect the matching type in the filter dropdown.
    typeFilter.value = requestedType;
  }

  // Reapply filters whenever the guitar type changes.
  typeFilter.addEventListener("change", filterProducts);
  // Reapply filters whenever the selected brand changes.
  brandFilter.addEventListener("change", filterProducts);
  // Reapply filters whenever the stock status changes.
  stockFilter.addEventListener("change", filterProducts);
  // Reorder products whenever the sorting option changes.
  sortFilter?.addEventListener("change", filterProducts);
  // Update visible products while the user types in the search field.
  productSearch?.addEventListener("input", filterProducts);
  // Update the selected minimum price while dragging the first handle.
  minPriceFilter?.addEventListener("input", () =>
    handlePriceRangeChange(minPriceFilter),
  );
  // Update the selected maximum price while dragging the second handle.
  maxPriceFilter?.addEventListener("input", () =>
    handlePriceRangeChange(maxPriceFilter),
  );
  // Reset all filters when the Clear Filters button is clicked.
  clearFiltersButton?.addEventListener("click", () => {
    // Set the guitar type filter back to All.
    typeFilter.value = "all";
    // Set the brand filter back to All.
    brandFilter.value = "all";
    // Set the stock filter back to All.
    stockFilter.value = "all";
    // Restore the original product order.
    if (sortFilter) sortFilter.value = "default";
    // Clear the product search field.
    if (productSearch) productSearch.value = "";
    // Reset the price range to include every product.
    if (minPriceFilter) minPriceFilter.value = 0;
    if (maxPriceFilter) maxPriceFilter.value = highestProductPrice;
    // Refresh the price labels and selected track.
    updatePriceRangeUI();
    // Refresh the product visibility and count after resetting.
    filterProducts();
  });

  // Apply the initial filter settings when the shop first loads.
  filterProducts();

  // Scroll to a brand section if its hash appears in the URL.
  // Open a selected brand section when the URL contains a brand hash.
  // Check whether the URL hash starts with the brand section prefix.
  if (window.location.hash.startsWith("#brand-")) {
    // Wait until the browser has a chance to render the sections.
    requestAnimationFrame(() =>
      // Find the brand section requested by the URL hash.
      document
        // Use optional chaining in case the requested section does not exist.
        .querySelector(window.location.hash)
        // Scroll smoothly to the selected brand section.
        ?.scrollIntoView({ behavior: "smooth" }),
    );
  }
}

// ==========================================
// Product Details Page
// ==========================================

// Find the container where the selected product's details will appear.
const productDetailContainer = document.querySelector(
  "#product-detail-content",
);

// Run the details-page logic only when its container exists.
if (productDetailContainer) {
  // Read the product ID from the current page's URL query string.
  const requestedProductId = new URLSearchParams(window.location.search).get(
    "id",
  );
  // Search the catalogue for the product whose ID matches the URL.
  const selectedProduct = guitarProducts.find(
    // Compare IDs as strings so URL text matches numeric catalogue IDs.
    (product) => String(product.id) === String(requestedProductId),
  );

  // Show an error message if the URL does not identify a real product.
  if (!selectedProduct) {
    // Insert a message into the details container.
    productDetailContainer.innerHTML = `
    <div class="product-not-found">
      <h1>Product Not Found</h1>
      <p>We couldn't find this guitar. Please return to the shop.</p>
      <a class="view-details" href="shop.html">Explore the Shop</a>
    </div>
  `;
  } else {
    // Choose the stock label shown on the product details page.
    const stockLabel =
      // Check whether the selected product is in stock.
      selectedProduct.stock === "in-stock"
        ? // Use the In Stock label.
          "In Stock"
        : // Otherwise, check whether the product has limited stock.
          selectedProduct.stock === "low-stock"
          ? // Use the Limited Stock label.
            "Limited Stock"
          : // Otherwise, use the Out of Stock label.
            "Out of Stock";

    // Build the selected product's details using its catalogue data.
    productDetailContainer.innerHTML = `
  <div class="detail-image-wrap">
    <img class="detail-product-image" src="${escapeHTML(selectedProduct.image)}"
      alt="${escapeHTML(selectedProduct.name)}" />

    <span class="detail-image-placeholder" hidden>
      ${escapeHTML(selectedProduct.type.toUpperCase())} GUITAR
    </span>
  </div>

  <div class="detail-product-info">
    <p class="detail-brand">${escapeHTML(selectedProduct.brandName)}</p>

    <h1>${escapeHTML(selectedProduct.name)}</h1>

    <p class="detail-description">${escapeHTML(selectedProduct.description)}</p>

    <p class="detail-price">${escapeHTML(selectedProduct.price)}</p>

    <p class="product-stock ${selectedProduct.stock}">
      <span class="stock-dot"></span>
      ${stockLabel}

      ${
        selectedProduct.quantity > 0
          ? `<span class="stock-quantity">${selectedProduct.quantity} available</span>`
          : ""
      }

    </p>

    <p class="detail-type">
      Category: ${escapeHTML(selectedProduct.type.charAt(0).toUpperCase() + selectedProduct.type.slice(1))} Guitar
    </p>

    <button
      type="button"
      class="add-to-cart detail-add-button"
      data-product-id="${selectedProduct.id}"
      ${selectedProduct.stock === "out-of-stock" ? "disabled" : ""}
    >
      Add to Cart
    </button>
  </div>
`;

    // Find the product image that was just added to the page.
    const detailImage = productDetailContainer.querySelector(
      ".detail-product-image",
    );
    // Listen for an image-loading error on the details page.
    detailImage.addEventListener(
      // Run the fallback if the product image cannot be loaded.
      "error",
      () => {
        // Hide the broken product image.
        detailImage.hidden = true;
        // Find the text placeholder for the missing image.
        productDetailContainer.querySelector(
          ".detail-image-placeholder",
          // Reveal the placeholder.
        ).hidden = false;
      },
      // Run this error handler only once.
      { once: true },
    );

    // Find the Add to Cart button inside the product details.
    const detailAddButton =
      productDetailContainer.querySelector(".detail-add-button");
    // Add the selected product when the details-page button is clicked.
    detailAddButton.addEventListener("click", () => {
      // Check whether this product is already in the cart.
      const existingProduct = cartItems.find(
        // Match the product ID with the selected product's ID.
        (item) => String(item.id) === String(selectedProduct.id),
      );
      // Increase quantity if the product is already in the cart.
      if (existingProduct) {
        // Add one to its current quantity.
        existingProduct.quantity = (Number(existingProduct.quantity) || 1) + 1;
        // Otherwise, add a new product entry to the cart.
      } else {
        // Store the selected product's basic cart information.
        cartItems.push({
          // Save the product ID as a string.
          id: String(selectedProduct.id),
          // Save the product name.
          name: selectedProduct.name,
          // Save the product price.
          price: selectedProduct.price,
          // Start the cart quantity at one.
          quantity: 1,
        });
      }
      // Save the cart and update the cart display.
      saveCart();
      // Temporarily change the button label to confirm the product was added.
      detailAddButton.textContent = "Added to Cart";
      // Wait briefly before restoring the original button label.
      window.setTimeout(() => {
        // Change the label back to Add to Cart.
        detailAddButton.textContent = "Add to Cart";
        // Wait 1,200 milliseconds before restoring the label.
      }, 1200);
    });
  }
}
