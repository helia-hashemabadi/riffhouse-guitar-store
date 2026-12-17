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
    brand: "squier",
    // Human-readable brand name shown on the website.
    brandName: "Squier",
    // Full product name displayed on the product card and details page.
    name: "Squier Classic Vibe 50s Stratocaster",
    // Short product description shown to the customer.
    description: "Vintage-inspired Strat tone at an accessible price.",
    // Product price stored as a display string.
    price: "$449",
    // Relative path to this product's image file.
    image: "assets/images/squier-classic-vibe-50s-stratocaster.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 7,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 10,
    // Brand slug used by filters and brand grouping.
    brand: "squier",
    // Human-readable brand name shown on the website.
    brandName: "Squier",
    // Full product name displayed on the product card and details page.
    name: "Squier Classic Vibe 60s Telecaster",
    // Short product description shown to the customer.
    description: "Bright, clear Telecaster character.",
    // Product price stored as a display string.
    price: "$449",
    // Relative path to this product's image file.
    image: "assets/images/squier-classic-vibe-60s-telecaster.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 11,
    // Brand slug used by filters and brand grouping.
    brand: "squier",
    // Human-readable brand name shown on the website.
    brandName: "Squier",
    // Full product name displayed on the product card and details page.
    name: "Squier Affinity Stratocaster",
    // Short product description shown to the customer.
    description: "A versatile starting point for electric guitar players.",
    // Product price stored as a display string.
    price: "$279",
    // Relative path to this product's image file.
    image: "assets/images/squier-affinity-stratocaster.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 6,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 12,
    // Brand slug used by filters and brand grouping.
    brand: "squier",
    // Human-readable brand name shown on the website.
    brandName: "Squier",
    // Full product name displayed on the product card and details page.
    name: "Squier Affinity Telecaster",
    // Short product description shown to the customer.
    description: "Iconic Tele style with comfortable playability.",
    // Product price stored as a display string.
    price: "$279",
    // Relative path to this product's image file.
    image: "assets/images/squier-affinity-telecaster.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 13,
    // Brand slug used by filters and brand grouping.
    brand: "squier",
    // Human-readable brand name shown on the website.
    brandName: "Squier",
    // Full product name displayed on the product card and details page.
    name: "Squier Sonic Stratocaster",
    // Short product description shown to the customer.
    description: "Lightweight and approachable for new players.",
    // Product price stored as a display string.
    price: "$199",
    // Relative path to this product's image file.
    image: "assets/images/squier-sonic-stratocaster.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 14,
    // Brand slug used by filters and brand grouping.
    brand: "squier",
    // Human-readable brand name shown on the website.
    brandName: "Squier",
    // Full product name displayed on the product card and details page.
    name: "Squier Classic Vibe 70s Jazz Bass",
    // Short product description shown to the customer.
    description: "Classic bass style with punchy low-end tone.",
    // Product price stored as a display string.
    price: "$479",
    // Relative path to this product's image file.
    image: "assets/images/squier-classic-vibe-jazz-bass.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 15,
    // Brand slug used by filters and brand grouping.
    brand: "squier",
    // Human-readable brand name shown on the website.
    brandName: "Squier",
    // Full product name displayed on the product card and details page.
    name: "Squier Paranormal Jazzmaster XII",
    // Short product description shown to the customer.
    description: "A distinctive twelve-string offset guitar.",
    // Product price stored as a display string.
    price: "$599",
    // Relative path to this product's image file.
    image: "assets/images/squier-paranormal-jazzmaster-xii.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 16,
    // Brand slug used by filters and brand grouping.
    brand: "squier",
    // Human-readable brand name shown on the website.
    brandName: "Squier",
    // Full product name displayed on the product card and details page.
    name: "Squier Contemporary Stratocaster",
    // Short product description shown to the customer.
    description: "Modern features and a powerful playing feel.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/squier-contemporary-stratocaster.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 4,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 17,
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
    image: "assets/images/gibson.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 18,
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
    image: "assets/images/gibson-sg.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 19,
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
    image: "assets/images/gibson-es335.jpg",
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
    image: "assets/images/gibson-studio.jpg",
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
    image: "assets/images/gibson-j45.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 22,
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
    image: "assets/images/gibson-les-paul-custom.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 23,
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
    image: "assets/images/gibson-explorer.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 24,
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
    image: "assets/images/gibson-flying-v.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 25,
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
    image: "assets/images/epiphone-les-paul-standard-60s.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 6,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 26,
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
    image: "assets/images/epiphone-sg-standard.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 27,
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
    image: "assets/images/epiphone-casino.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 28,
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
    image: "assets/images/epiphone-es335.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 4,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 29,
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
    image: "assets/images/epiphone-les-paul-special.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 30,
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
    image: "assets/images/epiphone-hummingbird.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 31,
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
    image: "assets/images/epiphone-j45.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 32,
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
    image: "assets/images/epiphone-flying-v.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 33,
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
    id: 34,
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
    id: 35,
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
    id: 36,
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
    id: 37,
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
    id: 38,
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
    id: 39,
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
    id: 40,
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
    id: 41,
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
    id: 42,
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
    id: 43,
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
    id: 44,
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
    id: 45,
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
    id: 46,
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
    id: 47,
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
    id: 48,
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
    id: 49,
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
    id: 50,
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
    id: 51,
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
    id: 52,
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
    id: 53,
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
    id: 54,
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
    id: 55,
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
    id: 56,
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
    id: 57,
    // Brand slug used by filters and brand grouping.
    brand: "esp",
    // Human-readable brand name shown on the website.
    brandName: "ESP",
    // Full product name displayed on the product card and details page.
    name: "ESP E-II Eclipse",
    // Short product description shown to the customer.
    description: "Set-neck construction and powerful rock tones.",
    // Product price stored as a display string.
    price: "$2,299",
    // Relative path to this product's image file.
    image: "assets/images/esp-eii-eclipse.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 58,
    // Brand slug used by filters and brand grouping.
    brand: "esp",
    // Human-readable brand name shown on the website.
    brandName: "ESP",
    // Full product name displayed on the product card and details page.
    name: "ESP LTD EC-1000",
    // Short product description shown to the customer.
    description: "A versatile single-cut electric for demanding players.",
    // Product price stored as a display string.
    price: "$1,199",
    // Relative path to this product's image file.
    image: "assets/images/esp-ltd-ec1000.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 5,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 59,
    // Brand slug used by filters and brand grouping.
    brand: "esp",
    // Human-readable brand name shown on the website.
    brandName: "ESP",
    // Full product name displayed on the product card and details page.
    name: "ESP LTD M-1000",
    // Short product description shown to the customer.
    description: "Fast neck feel and modern high-performance design.",
    // Product price stored as a display string.
    price: "$1,299",
    // Relative path to this product's image file.
    image: "assets/images/esp-ltd-m1000.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 60,
    // Brand slug used by filters and brand grouping.
    brand: "esp",
    // Human-readable brand name shown on the website.
    brandName: "ESP",
    // Full product name displayed on the product card and details page.
    name: "ESP LTD MH-1000",
    // Short product description shown to the customer.
    description: "A flexible design for a wide range of heavy styles.",
    // Product price stored as a display string.
    price: "$1,299",
    // Relative path to this product's image file.
    image: "assets/images/esp-ltd-mh1000.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 61,
    // Brand slug used by filters and brand grouping.
    brand: "esp",
    // Human-readable brand name shown on the website.
    brandName: "ESP",
    // Full product name displayed on the product card and details page.
    name: "ESP LTD TE-200",
    // Short product description shown to the customer.
    description: "A modern take on a familiar single-cut shape.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/esp-ltd-te200.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 62,
    // Brand slug used by filters and brand grouping.
    brand: "esp",
    // Human-readable brand name shown on the website.
    brandName: "ESP",
    // Full product name displayed on the product card and details page.
    name: "ESP LTD Viper-256",
    // Short product description shown to the customer.
    description: "Double-cut styling with a strong, focused sound.",
    // Product price stored as a display string.
    price: "$599",
    // Relative path to this product's image file.
    image: "assets/images/esp-ltd-viper256.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 63,
    // Brand slug used by filters and brand grouping.
    brand: "esp",
    // Human-readable brand name shown on the website.
    brandName: "ESP",
    // Full product name displayed on the product card and details page.
    name: "ESP LTD EC-256",
    // Short product description shown to the customer.
    description: "Accessible single-cut design with versatile tone.",
    // Product price stored as a display string.
    price: "$599",
    // Relative path to this product's image file.
    image: "assets/images/esp-ltd-ec256.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 4,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 64,
    // Brand slug used by filters and brand grouping.
    brand: "esp",
    // Human-readable brand name shown on the website.
    brandName: "ESP",
    // Full product name displayed on the product card and details page.
    name: "ESP LTD B-204SM Bass",
    // Short product description shown to the customer.
    description: "A modern bass with a striking figured top.",
    // Product price stored as a display string.
    price: "$699",
    // Relative path to this product's image file.
    image: "assets/images/esp-ltd-b204sm.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 65,
    // Brand slug used by filters and brand grouping.
    brand: "jackson",
    // Human-readable brand name shown on the website.
    brandName: "Jackson",
    // Full product name displayed on the product card and details page.
    name: "Jackson Pro Series Soloist SL2",
    // Short product description shown to the customer.
    description: "Built for speed with a powerful modern voice.",
    // Product price stored as a display string.
    price: "$1,599",
    // Relative path to this product's image file.
    image: "assets/images/jackson-soloist-sl2.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 66,
    // Brand slug used by filters and brand grouping.
    brand: "jackson",
    // Human-readable brand name shown on the website.
    brandName: "Jackson",
    // Full product name displayed on the product card and details page.
    name: "Jackson X Series Dinky DK3XR",
    // Short product description shown to the customer.
    description: "A fast-playing electric with versatile pickup options.",
    // Product price stored as a display string.
    price: "$699",
    // Relative path to this product's image file.
    image: "assets/images/jackson-dk3xr.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 4,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 67,
    // Brand slug used by filters and brand grouping.
    brand: "jackson",
    // Human-readable brand name shown on the website.
    brandName: "Jackson",
    // Full product name displayed on the product card and details page.
    name: "Jackson JS32 Dinky",
    // Short product description shown to the customer.
    description: "An accessible shred guitar with classic Jackson style.",
    // Product price stored as a display string.
    price: "$399",
    // Relative path to this product's image file.
    image: "assets/images/jackson-js32-dinky.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 68,
    // Brand slug used by filters and brand grouping.
    brand: "jackson",
    // Human-readable brand name shown on the website.
    brandName: "Jackson",
    // Full product name displayed on the product card and details page.
    name: "Jackson Pro Series Rhoads RR3",
    // Short product description shown to the customer.
    description: "An iconic angular design for high-energy playing.",
    // Product price stored as a display string.
    price: "$1,299",
    // Relative path to this product's image file.
    image: "assets/images/jackson-rhoads-rr3.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 69,
    // Brand slug used by filters and brand grouping.
    brand: "jackson",
    // Human-readable brand name shown on the website.
    brandName: "Jackson",
    // Full product name displayed on the product card and details page.
    name: "Jackson King V KVXMG",
    // Short product description shown to the customer.
    description: "A bold V shape with a focused high-gain sound.",
    // Product price stored as a display string.
    price: "$899",
    // Relative path to this product's image file.
    image: "assets/images/jackson-king-v-kvxmg.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 70,
    // Brand slug used by filters and brand grouping.
    brand: "jackson",
    // Human-readable brand name shown on the website.
    brandName: "Jackson",
    // Full product name displayed on the product card and details page.
    name: "Jackson Monarkh SC JS22",
    // Short product description shown to the customer.
    description: "Single-cut comfort with a modern rock character.",
    // Product price stored as a display string.
    price: "$399",
    // Relative path to this product's image file.
    image: "assets/images/jackson-monarkh-js22.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 71,
    // Brand slug used by filters and brand grouping.
    brand: "jackson",
    // Human-readable brand name shown on the website.
    brandName: "Jackson",
    // Full product name displayed on the product card and details page.
    name: "Jackson American Series Soloist SL3",
    // Short product description shown to the customer.
    description: "Premium performance and refined playability.",
    // Product price stored as a display string.
    price: "$2,499",
    // Relative path to this product's image file.
    image: "assets/images/jackson-american-soloist-sl3.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 72,
    // Brand slug used by filters and brand grouping.
    brand: "jackson",
    // Human-readable brand name shown on the website.
    brandName: "Jackson",
    // Full product name displayed on the product card and details page.
    name: "Jackson Spectra Bass JS3QV",
    // Short product description shown to the customer.
    description: "Ergonomic bass design with flexible tones.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/jackson-spectra-js3qv.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 73,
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
    id: 74,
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
    id: 75,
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
    id: 76,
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
    id: 77,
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
    id: 78,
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
    id: 79,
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
    id: 80,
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
    id: 81,
    // Brand slug used by filters and brand grouping.
    brand: "music-man",
    // Human-readable brand name shown on the website.
    brandName: "Music Man",
    // Full product name displayed on the product card and details page.
    name: "Music Man St. Vincent Goldie",
    // Short product description shown to the customer.
    description: "Distinctive ergonomics and a versatile pickup layout.",
    // Product price stored as a display string.
    price: "$2,799",
    // Relative path to this product's image file.
    image: "assets/images/music-man-st-vincent-goldie.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 82,
    // Brand slug used by filters and brand grouping.
    brand: "music-man",
    // Human-readable brand name shown on the website.
    brandName: "Music Man",
    // Full product name displayed on the product card and details page.
    name: "Music Man Cutlass CT50",
    // Short product description shown to the customer.
    description: "A modern take on a familiar double-cut design.",
    // Product price stored as a display string.
    price: "$999",
    // Relative path to this product's image file.
    image: "assets/images/music-man-cutlass-ct50.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 83,
    // Brand slug used by filters and brand grouping.
    brand: "music-man",
    // Human-readable brand name shown on the website.
    brandName: "Music Man",
    // Full product name displayed on the product card and details page.
    name: "Music Man Mariposa",
    // Short product description shown to the customer.
    description: "A distinctive body shape with expressive tones.",
    // Product price stored as a display string.
    price: "$2,499",
    // Relative path to this product's image file.
    image: "assets/images/music-man-mariposa.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 84,
    // Brand slug used by filters and brand grouping.
    brand: "music-man",
    // Human-readable brand name shown on the website.
    brandName: "Music Man",
    // Full product name displayed on the product card and details page.
    name: "Music Man Axis",
    // Short product description shown to the customer.
    description: "A streamlined electric designed for precision.",
    // Product price stored as a display string.
    price: "$2,499",
    // Relative path to this product's image file.
    image: "assets/images/music-man-axis.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 85,
    // Brand slug used by filters and brand grouping.
    brand: "music-man",
    // Human-readable brand name shown on the website.
    brandName: "Music Man",
    // Full product name displayed on the product card and details page.
    name: "Music Man Luke III",
    // Short product description shown to the customer.
    description: "A refined signature-style instrument for expressive playing.",
    // Product price stored as a display string.
    price: "$2,999",
    // Relative path to this product's image file.
    image: "assets/images/music-man-luke-iii.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 86,
    // Brand slug used by filters and brand grouping.
    brand: "music-man",
    // Human-readable brand name shown on the website.
    brandName: "Music Man",
    // Full product name displayed on the product card and details page.
    name: "Music Man Silhouette Special",
    // Short product description shown to the customer.
    description: "Balanced feel and versatile electric tones.",
    // Product price stored as a display string.
    price: "$2,399",
    // Relative path to this product's image file.
    image: "assets/images/music-man-silhouette-special.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 87,
    // Brand slug used by filters and brand grouping.
    brand: "music-man",
    // Human-readable brand name shown on the website.
    brandName: "Music Man",
    // Full product name displayed on the product card and details page.
    name: "Music Man John Petrucci Majesty",
    // Short product description shown to the customer.
    description: "A high-performance instrument for technical playing.",
    // Product price stored as a display string.
    price: "$3,499",
    // Relative path to this product's image file.
    image: "assets/images/music-man-majesty.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 88,
    // Brand slug used by filters and brand grouping.
    brand: "music-man",
    // Human-readable brand name shown on the website.
    brandName: "Music Man",
    // Full product name displayed on the product card and details page.
    name: "Music Man StingRay Special Bass",
    // Short product description shown to the customer.
    description: "A powerful bass with unmistakable StingRay character.",
    // Product price stored as a display string.
    price: "$2,499",
    // Relative path to this product's image file.
    image: "assets/images/music-man-stingray-special-bass.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 4,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 89,
    // Brand slug used by filters and brand grouping.
    brand: "schecter",
    // Human-readable brand name shown on the website.
    brandName: "Schecter",
    // Full product name displayed on the product card and details page.
    name: "Schecter C-1 SLS Elite",
    // Short product description shown to the customer.
    description: "Modern construction and articulate high-output tone.",
    // Product price stored as a display string.
    price: "$1,499",
    // Relative path to this product's image file.
    image: "assets/images/schecter-c1-sls-elite.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 90,
    // Brand slug used by filters and brand grouping.
    brand: "schecter",
    // Human-readable brand name shown on the website.
    brandName: "Schecter",
    // Full product name displayed on the product card and details page.
    name: "Schecter Omen-6",
    // Short product description shown to the customer.
    description: "A versatile electric for rock and metal styles.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/schecter-omen-6.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 5,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 91,
    // Brand slug used by filters and brand grouping.
    brand: "schecter",
    // Human-readable brand name shown on the website.
    brandName: "Schecter",
    // Full product name displayed on the product card and details page.
    name: "Schecter Hellraiser C-1",
    // Short product description shown to the customer.
    description: "A stage-ready guitar with a bold, powerful voice.",
    // Product price stored as a display string.
    price: "$1,099",
    // Relative path to this product's image file.
    image: "assets/images/schecter-hellraiser-c1.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 92,
    // Brand slug used by filters and brand grouping.
    brand: "schecter",
    // Human-readable brand name shown on the website.
    brandName: "Schecter",
    // Full product name displayed on the product card and details page.
    name: "Schecter Nick Johnston Traditional",
    // Short product description shown to the customer.
    description: "Expressive single-coil tones and comfortable feel.",
    // Product price stored as a display string.
    price: "$999",
    // Relative path to this product's image file.
    image: "assets/images/schecter-nick-johnston-traditional.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 93,
    // Brand slug used by filters and brand grouping.
    brand: "schecter",
    // Human-readable brand name shown on the website.
    brandName: "Schecter",
    // Full product name displayed on the product card and details page.
    name: "Schecter Sun Valley Super Shredder",
    // Short product description shown to the customer.
    description: "Fast playability for modern lead guitar work.",
    // Product price stored as a display string.
    price: "$1,199",
    // Relative path to this product's image file.
    image: "assets/images/schecter-sun-valley-super-shredder.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 94,
    // Brand slug used by filters and brand grouping.
    brand: "schecter",
    // Human-readable brand name shown on the website.
    brandName: "Schecter",
    // Full product name displayed on the product card and details page.
    name: "Schecter Reaper-6",
    // Short product description shown to the customer.
    description: "A modern design with clear articulation and sustain.",
    // Product price stored as a display string.
    price: "$999",
    // Relative path to this product's image file.
    image: "assets/images/schecter-reaper-6.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 95,
    // Brand slug used by filters and brand grouping.
    brand: "schecter",
    // Human-readable brand name shown on the website.
    brandName: "Schecter",
    // Full product name displayed on the product card and details page.
    name: "Schecter C-7 Deluxe",
    // Short product description shown to the customer.
    description: "A seven-string platform for extended-range playing.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/schecter-c7-deluxe.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 4,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 96,
    // Brand slug used by filters and brand grouping.
    brand: "schecter",
    // Human-readable brand name shown on the website.
    brandName: "Schecter",
    // Full product name displayed on the product card and details page.
    name: "Schecter Stiletto Stealth Bass",
    // Short product description shown to the customer.
    description: "A sleek bass with a focused, punchy sound.",
    // Product price stored as a display string.
    price: "$599",
    // Relative path to this product's image file.
    image: "assets/images/schecter-stiletto-stealth-bass.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 97,
    // Brand slug used by filters and brand grouping.
    brand: "cort",
    // Human-readable brand name shown on the website.
    brandName: "Cort",
    // Full product name displayed on the product card and details page.
    name: "Cort G250 SE",
    // Short product description shown to the customer.
    description: "A versatile electric guitar with a comfortable feel.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/cort-g250-se.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 4,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 98,
    // Brand slug used by filters and brand grouping.
    brand: "cort",
    // Human-readable brand name shown on the website.
    brandName: "Cort",
    // Full product name displayed on the product card and details page.
    name: "Cort G290 FAT II",
    // Short product description shown to the customer.
    description: "A flexible electric with a modern feature set.",
    // Product price stored as a display string.
    price: "$799",
    // Relative path to this product's image file.
    image: "assets/images/cort-g290-fat-ii.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 99,
    // Brand slug used by filters and brand grouping.
    brand: "cort",
    // Human-readable brand name shown on the website.
    brandName: "Cort",
    // Full product name displayed on the product card and details page.
    name: "Cort KX300",
    // Short product description shown to the customer.
    description: "A modern double-cut guitar for heavier styles.",
    // Product price stored as a display string.
    price: "$599",
    // Relative path to this product's image file.
    image: "assets/images/cort-kx300.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 100,
    // Brand slug used by filters and brand grouping.
    brand: "cort",
    // Human-readable brand name shown on the website.
    brandName: "Cort",
    // Full product name displayed on the product card and details page.
    name: "Cort X100",
    // Short product description shown to the customer.
    description: "An accessible electric with a fast-playing feel.",
    // Product price stored as a display string.
    price: "$249",
    // Relative path to this product's image file.
    image: "assets/images/cort-x100.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 101,
    // Brand slug used by filters and brand grouping.
    brand: "cort",
    // Human-readable brand name shown on the website.
    brandName: "Cort",
    // Full product name displayed on the product card and details page.
    name: "Cort CR250",
    // Short product description shown to the customer.
    description: "Single-cut styling with warm, classic tones.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/cort-cr250.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 102,
    // Brand slug used by filters and brand grouping.
    brand: "cort",
    // Human-readable brand name shown on the website.
    brandName: "Cort",
    // Full product name displayed on the product card and details page.
    name: "Cort Earth 70",
    // Short product description shown to the customer.
    description: "A dependable acoustic guitar with a balanced voice.",
    // Product price stored as a display string.
    price: "$299",
    // Relative path to this product's image file.
    image: "assets/images/cort-earth-70.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 103,
    // Brand slug used by filters and brand grouping.
    brand: "cort",
    // Human-readable brand name shown on the website.
    brandName: "Cort",
    // Full product name displayed on the product card and details page.
    name: "Cort AD810",
    // Short product description shown to the customer.
    description: "A straightforward acoustic for everyday playing.",
    // Product price stored as a display string.
    price: "$179",
    // Relative path to this product's image file.
    image: "assets/images/cort-ad810.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 5,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 104,
    // Brand slug used by filters and brand grouping.
    brand: "cort",
    // Human-readable brand name shown on the website.
    brandName: "Cort",
    // Full product name displayed on the product card and details page.
    name: "Cort Action Bass Plus",
    // Short product description shown to the customer.
    description: "A comfortable and versatile electric bass.",
    // Product price stored as a display string.
    price: "$299",
    // Relative path to this product's image file.
    image: "assets/images/cort-action-bass-plus.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 105,
    // Brand slug used by filters and brand grouping.
    brand: "charvel",
    // Human-readable brand name shown on the website.
    brandName: "Charvel",
    // Full product name displayed on the product card and details page.
    name: "Charvel Pro-Mod So-Cal Style 1 HH",
    // Short product description shown to the customer.
    description: "Fast playability and powerful humbucker tone.",
    // Product price stored as a display string.
    price: "$1,199",
    // Relative path to this product's image file.
    image: "assets/images/charvel-socal-style1-hh.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 106,
    // Brand slug used by filters and brand grouping.
    brand: "charvel",
    // Human-readable brand name shown on the website.
    brandName: "Charvel",
    // Full product name displayed on the product card and details page.
    name: "Charvel Pro-Mod San Dimas Style 1 HSS",
    // Short product description shown to the customer.
    description: "A flexible pickup layout for many styles.",
    // Product price stored as a display string.
    price: "$1,199",
    // Relative path to this product's image file.
    image: "assets/images/charvel-san-dimas-hss.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 107,
    // Brand slug used by filters and brand grouping.
    brand: "charvel",
    // Human-readable brand name shown on the website.
    brandName: "Charvel",
    // Full product name displayed on the product card and details page.
    name: "Charvel Pro-Mod DK24 HH",
    // Short product description shown to the customer.
    description: "Modern performance with a comfortable body shape.",
    // Product price stored as a display string.
    price: "$1,399",
    // Relative path to this product's image file.
    image: "assets/images/charvel-dk24-hh.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 108,
    // Brand slug used by filters and brand grouping.
    brand: "charvel",
    // Human-readable brand name shown on the website.
    brandName: "Charvel",
    // Full product name displayed on the product card and details page.
    name: "Charvel Pro-Mod DK24 HSS",
    // Short product description shown to the customer.
    description: "Versatile tones and a smooth-playing neck.",
    // Product price stored as a display string.
    price: "$1,399",
    // Relative path to this product's image file.
    image: "assets/images/charvel-dk24-hss.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 109,
    // Brand slug used by filters and brand grouping.
    brand: "charvel",
    // Human-readable brand name shown on the website.
    brandName: "Charvel",
    // Full product name displayed on the product card and details page.
    name: "Charvel Pro-Mod So-Cal Style 1 HSS",
    // Short product description shown to the customer.
    description: "Classic hot-rod styling with broad tonal range.",
    // Product price stored as a display string.
    price: "$1,199",
    // Relative path to this product's image file.
    image: "assets/images/charvel-socal-hss.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 110,
    // Brand slug used by filters and brand grouping.
    brand: "charvel",
    // Human-readable brand name shown on the website.
    brandName: "Charvel",
    // Full product name displayed on the product card and details page.
    name: "Charvel MJ San Dimas Style 1",
    // Short product description shown to the customer.
    description: "Premium craftsmanship and high-performance feel.",
    // Product price stored as a display string.
    price: "$2,499",
    // Relative path to this product's image file.
    image: "assets/images/charvel-mj-san-dimas.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 111,
    // Brand slug used by filters and brand grouping.
    brand: "charvel",
    // Human-readable brand name shown on the website.
    brandName: "Charvel",
    // Full product name displayed on the product card and details page.
    name: "Charvel Pro-Mod Relic San Dimas",
    // Short product description shown to the customer.
    description: "Road-worn character with modern performance.",
    // Product price stored as a display string.
    price: "$1,499",
    // Relative path to this product's image file.
    image: "assets/images/charvel-relic-san-dimas.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 112,
    // Brand slug used by filters and brand grouping.
    brand: "charvel",
    // Human-readable brand name shown on the website.
    brandName: "Charvel",
    // Full product name displayed on the product card and details page.
    name: "Charvel Pro-Mod Bass",
    // Short product description shown to the customer.
    description: "A fast, comfortable bass for energetic playing.",
    // Product price stored as a display string.
    price: "$999",
    // Relative path to this product's image file.
    image: "assets/images/charvel-pro-mod-bass.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 113,
    // Brand slug used by filters and brand grouping.
    brand: "reverend",
    // Human-readable brand name shown on the website.
    brandName: "Reverend",
    // Full product name displayed on the product card and details page.
    name: "Reverend Double Agent OG",
    // Short product description shown to the customer.
    description: "A distinctive blend of pickup voices and feel.",
    // Product price stored as a display string.
    price: "$1,199",
    // Relative path to this product's image file.
    image: "assets/images/reverend-double-agent-og.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 114,
    // Brand slug used by filters and brand grouping.
    brand: "reverend",
    // Human-readable brand name shown on the website.
    brandName: "Reverend",
    // Full product name displayed on the product card and details page.
    name: "Reverend Dirtbike",
    // Short product description shown to the customer.
    description: "A bold design with a focused, punchy sound.",
    // Product price stored as a display string.
    price: "$1,199",
    // Relative path to this product's image file.
    image: "assets/images/reverend-dirtbike.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 115,
    // Brand slug used by filters and brand grouping.
    brand: "reverend",
    // Human-readable brand name shown on the website.
    brandName: "Reverend",
    // Full product name displayed on the product card and details page.
    name: "Reverend Six Gun HPP",
    // Short product description shown to the customer.
    description: "Flexible switching and classic single-coil character.",
    // Product price stored as a display string.
    price: "$1,299",
    // Relative path to this product's image file.
    image: "assets/images/reverend-six-gun-hpp.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 116,
    // Brand slug used by filters and brand grouping.
    brand: "reverend",
    // Human-readable brand name shown on the website.
    brandName: "Reverend",
    // Full product name displayed on the product card and details page.
    name: "Reverend Charger 290",
    // Short product description shown to the customer.
    description: "A streamlined guitar with expressive P-90 tones.",
    // Product price stored as a display string.
    price: "$1,199",
    // Relative path to this product's image file.
    image: "assets/images/reverend-charger-290.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 117,
    // Brand slug used by filters and brand grouping.
    brand: "reverend",
    // Human-readable brand name shown on the website.
    brandName: "Reverend",
    // Full product name displayed on the product card and details page.
    name: "Reverend Sensei RA",
    // Short product description shown to the customer.
    description: "A distinctive double-cut with powerful, clear response.",
    // Product price stored as a display string.
    price: "$1,399",
    // Relative path to this product's image file.
    image: "assets/images/reverend-sensei-ra.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 118,
    // Brand slug used by filters and brand grouping.
    brand: "reverend",
    // Human-readable brand name shown on the website.
    brandName: "Reverend",
    // Full product name displayed on the product card and details page.
    name: "Reverend Jetstream 390",
    // Short product description shown to the customer.
    description: "Three-pickup versatility with a lively feel.",
    // Product price stored as a display string.
    price: "$1,299",
    // Relative path to this product's image file.
    image: "assets/images/reverend-jetstream-390.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 119,
    // Brand slug used by filters and brand grouping.
    brand: "reverend",
    // Human-readable brand name shown on the website.
    brandName: "Reverend",
    // Full product name displayed on the product card and details page.
    name: "Reverend Roundhouse",
    // Short product description shown to the customer.
    description: "Single-cut styling with a modern Reverend voice.",
    // Product price stored as a display string.
    price: "$1,399",
    // Relative path to this product's image file.
    image: "assets/images/reverend-roundhouse.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 120,
    // Brand slug used by filters and brand grouping.
    brand: "reverend",
    // Human-readable brand name shown on the website.
    brandName: "Reverend",
    // Full product name displayed on the product card and details page.
    name: "Reverend Mercalli 5 Bass",
    // Short product description shown to the customer.
    description: "A modern bass with a comfortable, balanced design.",
    // Product price stored as a display string.
    price: "$1,499",
    // Relative path to this product's image file.
    image: "assets/images/reverend-mercalli-5.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 121,
    // Brand slug used by filters and brand grouping.
    brand: "kramer",
    // Human-readable brand name shown on the website.
    brandName: "Kramer",
    // Full product name displayed on the product card and details page.
    name: "Kramer Pacer Vintage",
    // Short product description shown to the customer.
    description: "A classic hot-rodded electric guitar design.",
    // Product price stored as a display string.
    price: "$999",
    // Relative path to this product's image file.
    image: "assets/images/kramer-pacer-vintage.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 122,
    // Brand slug used by filters and brand grouping.
    brand: "kramer",
    // Human-readable brand name shown on the website.
    brandName: "Kramer",
    // Full product name displayed on the product card and details page.
    name: "Kramer Baretta Special",
    // Short product description shown to the customer.
    description: "A straightforward rock guitar with bold character.",
    // Product price stored as a display string.
    price: "$249",
    // Relative path to this product's image file.
    image: "assets/images/kramer-baretta-special.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 5,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 123,
    // Brand slug used by filters and brand grouping.
    brand: "kramer",
    // Human-readable brand name shown on the website.
    brandName: "Kramer",
    // Full product name displayed on the product card and details page.
    name: "Kramer The 84",
    // Short product description shown to the customer.
    description: "A modern take on a classic Kramer style.",
    // Product price stored as a display string.
    price: "$899",
    // Relative path to this product's image file.
    image: "assets/images/kramer-the-84.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 124,
    // Brand slug used by filters and brand grouping.
    brand: "kramer",
    // Human-readable brand name shown on the website.
    brandName: "Kramer",
    // Full product name displayed on the product card and details page.
    name: "Kramer SM-1",
    // Short product description shown to the customer.
    description: "A fast-playing instrument for high-energy styles.",
    // Product price stored as a display string.
    price: "$1,199",
    // Relative path to this product's image file.
    image: "assets/images/kramer-sm1.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 125,
    // Brand slug used by filters and brand grouping.
    brand: "kramer",
    // Human-readable brand name shown on the website.
    brandName: "Kramer",
    // Full product name displayed on the product card and details page.
    name: "Kramer Jersey Star",
    // Short product description shown to the customer.
    description: "A distinctive body shape with a powerful voice.",
    // Product price stored as a display string.
    price: "$1,299",
    // Relative path to this product's image file.
    image: "assets/images/kramer-jersey-star.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 126,
    // Brand slug used by filters and brand grouping.
    brand: "kramer",
    // Human-readable brand name shown on the website.
    brandName: "Kramer",
    // Full product name displayed on the product card and details page.
    name: "Kramer Nite-V",
    // Short product description shown to the customer.
    description: "An angular V design made for the stage.",
    // Product price stored as a display string.
    price: "$899",
    // Relative path to this product's image file.
    image: "assets/images/kramer-nite-v.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 127,
    // Brand slug used by filters and brand grouping.
    brand: "kramer",
    // Human-readable brand name shown on the website.
    brandName: "Kramer",
    // Full product name displayed on the product card and details page.
    name: "Kramer Assault 220",
    // Short product description shown to the customer.
    description: "Single-cut styling with a modern rock feel.",
    // Product price stored as a display string.
    price: "$399",
    // Relative path to this product's image file.
    image: "assets/images/kramer-assault-220.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 128,
    // Brand slug used by filters and brand grouping.
    brand: "kramer",
    // Human-readable brand name shown on the website.
    brandName: "Kramer",
    // Full product name displayed on the product card and details page.
    name: "Kramer Focus VT-211S",
    // Short product description shown to the customer.
    description: "An accessible vintage-inspired electric guitar.",
    // Product price stored as a display string.
    price: "$299",
    // Relative path to this product's image file.
    image: "assets/images/kramer-focus-vt211s.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 129,
    // Brand slug used by filters and brand grouping.
    brand: "solar-guitars",
    // Human-readable brand name shown on the website.
    brandName: "Solar Guitars",
    // Full product name displayed on the product card and details page.
    name: "Solar Guitars A1.6",
    // Short product description shown to the customer.
    description: "A modern instrument designed for precision and power.",
    // Product price stored as a display string.
    price: "$1,299",
    // Relative path to this product's image file.
    image: "assets/images/solar-a16.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 130,
    // Brand slug used by filters and brand grouping.
    brand: "solar-guitars",
    // Human-readable brand name shown on the website.
    brandName: "Solar Guitars",
    // Full product name displayed on the product card and details page.
    name: "Solar Guitars A2.6",
    // Short product description shown to the customer.
    description: "A streamlined electric with a focused high-gain voice.",
    // Product price stored as a display string.
    price: "$999",
    // Relative path to this product's image file.
    image: "assets/images/solar-a26.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 131,
    // Brand slug used by filters and brand grouping.
    brand: "solar-guitars",
    // Human-readable brand name shown on the website.
    brandName: "Solar Guitars",
    // Full product name displayed on the product card and details page.
    name: "Solar Guitars S1.6",
    // Short product description shown to the customer.
    description: "A sharp, modern shape with performance-oriented features.",
    // Product price stored as a display string.
    price: "$1,399",
    // Relative path to this product's image file.
    image: "assets/images/solar-s16.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 132,
    // Brand slug used by filters and brand grouping.
    brand: "solar-guitars",
    // Human-readable brand name shown on the website.
    brandName: "Solar Guitars",
    // Full product name displayed on the product card and details page.
    name: "Solar Guitars V1.6",
    // Short product description shown to the customer.
    description: "A V-style guitar built for aggressive playing.",
    // Product price stored as a display string.
    price: "$1,299",
    // Relative path to this product's image file.
    image: "assets/images/solar-v16.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 133,
    // Brand slug used by filters and brand grouping.
    brand: "solar-guitars",
    // Human-readable brand name shown on the website.
    brandName: "Solar Guitars",
    // Full product name displayed on the product card and details page.
    name: "Solar Guitars E1.6",
    // Short product description shown to the customer.
    description: "An ergonomic single-cut design for modern players.",
    // Product price stored as a display string.
    price: "$1,299",
    // Relative path to this product's image file.
    image: "assets/images/solar-e16.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 134,
    // Brand slug used by filters and brand grouping.
    brand: "solar-guitars",
    // Human-readable brand name shown on the website.
    brandName: "Solar Guitars",
    // Full product name displayed on the product card and details page.
    name: "Solar Guitars GC1.6",
    // Short product description shown to the customer.
    description: "A modern double-cut with versatile performance.",
    // Product price stored as a display string.
    price: "$1,199",
    // Relative path to this product's image file.
    image: "assets/images/solar-gc16.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 135,
    // Brand slug used by filters and brand grouping.
    brand: "solar-guitars",
    // Human-readable brand name shown on the website.
    brandName: "Solar Guitars",
    // Full product name displayed on the product card and details page.
    name: "Solar Guitars AB1.6BOP",
    // Short product description shown to the customer.
    description: "A baritone platform for extended-range tones.",
    // Product price stored as a display string.
    price: "$1,399",
    // Relative path to this product's image file.
    image: "assets/images/solar-ab16bop.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 136,
    // Brand slug used by filters and brand grouping.
    brand: "solar-guitars",
    // Human-readable brand name shown on the website.
    brandName: "Solar Guitars",
    // Full product name displayed on the product card and details page.
    name: "Solar Guitars Type AB Bass",
    // Short product description shown to the customer.
    description: "A modern bass with a focused, powerful sound.",
    // Product price stored as a display string.
    price: "$1,099",
    // Relative path to this product's image file.
    image: "assets/images/solar-type-ab-bass.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 137,
    // Brand slug used by filters and brand grouping.
    brand: "rickenbacker",
    // Human-readable brand name shown on the website.
    brandName: "Rickenbacker",
    // Full product name displayed on the product card and details page.
    name: "Rickenbacker 330",
    // Short product description shown to the customer.
    description: "A classic semi-hollow electric with a distinctive voice.",
    // Product price stored as a display string.
    price: "$2,299",
    // Relative path to this product's image file.
    image: "assets/images/rickenbacker-330.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 138,
    // Brand slug used by filters and brand grouping.
    brand: "rickenbacker",
    // Human-readable brand name shown on the website.
    brandName: "Rickenbacker",
    // Full product name displayed on the product card and details page.
    name: "Rickenbacker 360",
    // Short product description shown to the customer.
    description: "Iconic styling and jangly, articulate tones.",
    // Product price stored as a display string.
    price: "$2,599",
    // Relative path to this product's image file.
    image: "assets/images/rickenbacker-360.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 139,
    // Brand slug used by filters and brand grouping.
    brand: "rickenbacker",
    // Human-readable brand name shown on the website.
    brandName: "Rickenbacker",
    // Full product name displayed on the product card and details page.
    name: "Rickenbacker 620",
    // Short product description shown to the customer.
    description: "A compact solidbody with unmistakable character.",
    // Product price stored as a display string.
    price: "$2,399",
    // Relative path to this product's image file.
    image: "assets/images/rickenbacker-620.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 140,
    // Brand slug used by filters and brand grouping.
    brand: "rickenbacker",
    // Human-readable brand name shown on the website.
    brandName: "Rickenbacker",
    // Full product name displayed on the product card and details page.
    name: "Rickenbacker 4003 Bass",
    // Short product description shown to the customer.
    description: "A legendary bass design with a bold, clear sound.",
    // Product price stored as a display string.
    price: "$2,399",
    // Relative path to this product's image file.
    image: "assets/images/rickenbacker-4003.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 141,
    // Brand slug used by filters and brand grouping.
    brand: "rickenbacker",
    // Human-readable brand name shown on the website.
    brandName: "Rickenbacker",
    // Full product name displayed on the product card and details page.
    name: "Rickenbacker 4003S Bass",
    // Short product description shown to the customer.
    description: "A streamlined take on a classic Rickenbacker bass.",
    // Product price stored as a display string.
    price: "$2,299",
    // Relative path to this product's image file.
    image: "assets/images/rickenbacker-4003s.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 142,
    // Brand slug used by filters and brand grouping.
    brand: "rickenbacker",
    // Human-readable brand name shown on the website.
    brandName: "Rickenbacker",
    // Full product name displayed on the product card and details page.
    name: "Rickenbacker 330/12",
    // Short product description shown to the customer.
    description: "A twelve-string electric with classic shimmer.",
    // Product price stored as a display string.
    price: "$2,599",
    // Relative path to this product's image file.
    image: "assets/images/rickenbacker-330-12.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 143,
    // Brand slug used by filters and brand grouping.
    brand: "rickenbacker",
    // Human-readable brand name shown on the website.
    brandName: "Rickenbacker",
    // Full product name displayed on the product card and details page.
    name: "Rickenbacker 360/12",
    // Short product description shown to the customer.
    description: "A distinctive twelve-string with rich, chiming tone.",
    // Product price stored as a display string.
    price: "$2,899",
    // Relative path to this product's image file.
    image: "assets/images/rickenbacker-360-12.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 144,
    // Brand slug used by filters and brand grouping.
    brand: "rickenbacker",
    // Human-readable brand name shown on the website.
    brandName: "Rickenbacker",
    // Full product name displayed on the product card and details page.
    name: "Rickenbacker 660",
    // Short product description shown to the customer.
    description: "A compact classic with a bright, articulate voice.",
    // Product price stored as a display string.
    price: "$2,499",
    // Relative path to this product's image file.
    image: "assets/images/rickenbacker-660.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "electric",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 145,
    // Brand slug used by filters and brand grouping.
    brand: "martin",
    // Human-readable brand name shown on the website.
    brandName: "Martin",
    // Full product name displayed on the product card and details page.
    name: "Martin D-28",
    // Short product description shown to the customer.
    description: "Iconic dreadnought tone with rich projection.",
    // Product price stored as a display string.
    price: "$3,199",
    // Relative path to this product's image file.
    image: "assets/images/products/martin-1.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 5,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 146,
    // Brand slug used by filters and brand grouping.
    brand: "martin",
    // Human-readable brand name shown on the website.
    brandName: "Martin",
    // Full product name displayed on the product card and details page.
    name: "Martin D-18",
    // Short product description shown to the customer.
    description: "A balanced acoustic voice with a classic feel.",
    // Product price stored as a display string.
    price: "$2,799",
    // Relative path to this product's image file.
    image: "assets/images/products/martin-2.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 7,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 147,
    // Brand slug used by filters and brand grouping.
    brand: "martin",
    // Human-readable brand name shown on the website.
    brandName: "Martin",
    // Full product name displayed on the product card and details page.
    name: "Martin 000-15M",
    // Short product description shown to the customer.
    description: "Warm mahogany tone in a comfortable 000 body.",
    // Product price stored as a display string.
    price: "$1,699",
    // Relative path to this product's image file.
    image: "assets/images/products/martin-3.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 148,
    // Brand slug used by filters and brand grouping.
    brand: "martin",
    // Human-readable brand name shown on the website.
    brandName: "Martin",
    // Full product name displayed on the product card and details page.
    name: "Martin 000-18",
    // Short product description shown to the customer.
    description: "Clear, articulate tone with a responsive feel.",
    // Product price stored as a display string.
    price: "$2,799",
    // Relative path to this product's image file.
    image: "assets/images/products/martin-4.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 6,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 149,
    // Brand slug used by filters and brand grouping.
    brand: "martin",
    // Human-readable brand name shown on the website.
    brandName: "Martin",
    // Full product name displayed on the product card and details page.
    name: "Martin D-10E",
    // Short product description shown to the customer.
    description: "A versatile solid-wood acoustic-electric guitar.",
    // Product price stored as a display string.
    price: "$999",
    // Relative path to this product's image file.
    image: "assets/images/products/martin-5.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 150,
    // Brand slug used by filters and brand grouping.
    brand: "martin",
    // Human-readable brand name shown on the website.
    brandName: "Martin",
    // Full product name displayed on the product card and details page.
    name: "Martin 000-X2E",
    // Short product description shown to the customer.
    description: "Comfortable body with a versatile acoustic-electric voice.",
    // Product price stored as a display string.
    price: "$699",
    // Relative path to this product's image file.
    image: "assets/images/products/martin-6.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 151,
    // Brand slug used by filters and brand grouping.
    brand: "martin",
    // Human-readable brand name shown on the website.
    brandName: "Martin",
    // Full product name displayed on the product card and details page.
    name: "Martin 000C Jr-10E",
    // Short product description shown to the customer.
    description: "Compact acoustic-electric design for easy playability.",
    // Product price stored as a display string.
    price: "$599",
    // Relative path to this product's image file.
    image: "assets/images/products/martin-7.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 152,
    // Brand slug used by filters and brand grouping.
    brand: "martin",
    // Human-readable brand name shown on the website.
    brandName: "Martin",
    // Full product name displayed on the product card and details page.
    name: "Martin LX1 Little Martin",
    // Short product description shown to the customer.
    description: "Compact travel guitar with a surprisingly full sound.",
    // Product price stored as a display string.
    price: "$399",
    // Relative path to this product's image file.
    image: "assets/images/products/martin-8.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 8,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 153,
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
    id: 154,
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
    id: 155,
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
    id: 156,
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
    id: 157,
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
    id: 158,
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
    id: 159,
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
    id: 160,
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
  {
    // Unique numeric identifier used to find this product.
    id: 161,
    // Brand slug used by filters and brand grouping.
    brand: "takamine",
    // Human-readable brand name shown on the website.
    brandName: "Takamine",
    // Full product name displayed on the product card and details page.
    name: "Takamine GD20",
    // Short product description shown to the customer.
    description: "Dreadnought body with a warm cedar-top voice.",
    // Product price stored as a display string.
    price: "$399",
    // Relative path to this product's image file.
    image: "assets/images/products/takamine-1.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 5,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 162,
    // Brand slug used by filters and brand grouping.
    brand: "takamine",
    // Human-readable brand name shown on the website.
    brandName: "Takamine",
    // Full product name displayed on the product card and details page.
    name: "Takamine GD30CE",
    // Short product description shown to the customer.
    description: "Cutaway acoustic-electric built for live performance.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/products/takamine-2.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 7,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 163,
    // Brand slug used by filters and brand grouping.
    brand: "takamine",
    // Human-readable brand name shown on the website.
    brandName: "Takamine",
    // Full product name displayed on the product card and details page.
    name: "Takamine GN93CE",
    // Short product description shown to the customer.
    description: "NEX body with a balanced acoustic-electric tone.",
    // Product price stored as a display string.
    price: "$799",
    // Relative path to this product's image file.
    image: "assets/images/products/takamine-3.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 164,
    // Brand slug used by filters and brand grouping.
    brand: "takamine",
    // Human-readable brand name shown on the website.
    brandName: "Takamine",
    // Full product name displayed on the product card and details page.
    name: "Takamine EF341SC",
    // Short product description shown to the customer.
    description: "Stage-ready acoustic-electric with a rich, focused sound.",
    // Product price stored as a display string.
    price: "$1,299",
    // Relative path to this product's image file.
    image: "assets/images/products/takamine-4.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 6,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 165,
    // Brand slug used by filters and brand grouping.
    brand: "takamine",
    // Human-readable brand name shown on the website.
    brandName: "Takamine",
    // Full product name displayed on the product card and details page.
    name: "Takamine P3DC",
    // Short product description shown to the customer.
    description: "Solid-wood dreadnought with detailed projection.",
    // Product price stored as a display string.
    price: "$1,499",
    // Relative path to this product's image file.
    image: "assets/images/products/takamine-5.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 166,
    // Brand slug used by filters and brand grouping.
    brand: "takamine",
    // Human-readable brand name shown on the website.
    brandName: "Takamine",
    // Full product name displayed on the product card and details page.
    name: "Takamine GN11MCE",
    // Short product description shown to the customer.
    description: "Comfortable NEX body with onboard electronics.",
    // Product price stored as a display string.
    price: "$299",
    // Relative path to this product's image file.
    image: "assets/images/products/takamine-6.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 167,
    // Brand slug used by filters and brand grouping.
    brand: "takamine",
    // Human-readable brand name shown on the website.
    brandName: "Takamine",
    // Full product name displayed on the product card and details page.
    name: "Takamine GD51",
    // Short product description shown to the customer.
    description: "Classic dreadnought with a full-bodied voice.",
    // Product price stored as a display string.
    price: "$599",
    // Relative path to this product's image file.
    image: "assets/images/products/takamine-7.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 168,
    // Brand slug used by filters and brand grouping.
    brand: "takamine",
    // Human-readable brand name shown on the website.
    brandName: "Takamine",
    // Full product name displayed on the product card and details page.
    name: "Takamine GC5",
    // Short product description shown to the customer.
    description: "Classical guitar with a warm nylon-string response.",
    // Product price stored as a display string.
    price: "$399",
    // Relative path to this product's image file.
    image: "assets/images/products/takamine-8.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 8,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 169,
    // Brand slug used by filters and brand grouping.
    brand: "alvarez",
    // Human-readable brand name shown on the website.
    brandName: "Alvarez",
    // Full product name displayed on the product card and details page.
    name: "Alvarez AD60",
    // Short product description shown to the customer.
    description: "Dreadnought acoustic with a balanced, resonant voice.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/products/alvarez-1.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 5,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 170,
    // Brand slug used by filters and brand grouping.
    brand: "alvarez",
    // Human-readable brand name shown on the website.
    brandName: "Alvarez",
    // Full product name displayed on the product card and details page.
    name: "Alvarez AF60",
    // Short product description shown to the customer.
    description: "Folk-style body with clear mids and comfortable feel.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/products/alvarez-2.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 7,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 171,
    // Brand slug used by filters and brand grouping.
    brand: "alvarez",
    // Human-readable brand name shown on the website.
    brandName: "Alvarez",
    // Full product name displayed on the product card and details page.
    name: "Alvarez AG60",
    // Short product description shown to the customer.
    description: "Grand Auditorium body for versatile playing.",
    // Product price stored as a display string.
    price: "$549",
    // Relative path to this product's image file.
    image: "assets/images/products/alvarez-3.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 172,
    // Brand slug used by filters and brand grouping.
    brand: "alvarez",
    // Human-readable brand name shown on the website.
    brandName: "Alvarez",
    // Full product name displayed on the product card and details page.
    name: "Alvarez MD60BG",
    // Short product description shown to the customer.
    description: "Bluegrass-ready dreadnought with strong projection.",
    // Product price stored as a display string.
    price: "$699",
    // Relative path to this product's image file.
    image: "assets/images/products/alvarez-4.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 6,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 173,
    // Brand slug used by filters and brand grouping.
    brand: "alvarez",
    // Human-readable brand name shown on the website.
    brandName: "Alvarez",
    // Full product name displayed on the product card and details page.
    name: "Alvarez Artist Series AF30",
    // Short product description shown to the customer.
    description: "Compact folk body with a warm acoustic sound.",
    // Product price stored as a display string.
    price: "$299",
    // Relative path to this product's image file.
    image: "assets/images/products/alvarez-5.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 174,
    // Brand slug used by filters and brand grouping.
    brand: "alvarez",
    // Human-readable brand name shown on the website.
    brandName: "Alvarez",
    // Full product name displayed on the product card and details page.
    name: "Alvarez MFA66CESHB",
    // Short product description shown to the customer.
    description: "Acoustic-electric guitar with a comfortable cutaway body.",
    // Product price stored as a display string.
    price: "$899",
    // Relative path to this product's image file.
    image: "assets/images/products/alvarez-6.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 175,
    // Brand slug used by filters and brand grouping.
    brand: "alvarez",
    // Human-readable brand name shown on the website.
    brandName: "Alvarez",
    // Full product name displayed on the product card and details page.
    name: "Alvarez Masterworks MD70",
    // Short product description shown to the customer.
    description: "Solid-wood dreadnought with rich tonal detail.",
    // Product price stored as a display string.
    price: "$1,099",
    // Relative path to this product's image file.
    image: "assets/images/products/alvarez-7.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 176,
    // Brand slug used by filters and brand grouping.
    brand: "alvarez",
    // Human-readable brand name shown on the website.
    brandName: "Alvarez",
    // Full product name displayed on the product card and details page.
    name: "Alvarez AP70E",
    // Short product description shown to the customer.
    description: "Parlor acoustic-electric with a focused, intimate voice.",
    // Product price stored as a display string.
    price: "$699",
    // Relative path to this product's image file.
    image: "assets/images/products/alvarez-8.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 8,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 177,
    // Brand slug used by filters and brand grouping.
    brand: "guild",
    // Human-readable brand name shown on the website.
    brandName: "Guild",
    // Full product name displayed on the product card and details page.
    name: "Guild D-20",
    // Short product description shown to the customer.
    description: "Solid mahogany dreadnought with a warm, woody voice.",
    // Product price stored as a display string.
    price: "$1,299",
    // Relative path to this product's image file.
    image: "assets/images/products/guild-1.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 5,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 178,
    // Brand slug used by filters and brand grouping.
    brand: "guild",
    // Human-readable brand name shown on the website.
    brandName: "Guild",
    // Full product name displayed on the product card and details page.
    name: "Guild D-40 Traditional",
    // Short product description shown to the customer.
    description: "Classic dreadnought projection and rich low end.",
    // Product price stored as a display string.
    price: "$2,199",
    // Relative path to this product's image file.
    image: "assets/images/products/guild-2.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 7,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 179,
    // Brand slug used by filters and brand grouping.
    brand: "guild",
    // Human-readable brand name shown on the website.
    brandName: "Guild",
    // Full product name displayed on the product card and details page.
    name: "Guild OM-240E",
    // Short product description shown to the customer.
    description: "Orchestra body acoustic-electric with balanced response.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/products/guild-3.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 180,
    // Brand slug used by filters and brand grouping.
    brand: "guild",
    // Human-readable brand name shown on the website.
    brandName: "Guild",
    // Full product name displayed on the product card and details page.
    name: "Guild M-240E Troubadour",
    // Short product description shown to the customer.
    description: "Compact mahogany guitar with a warm, direct sound.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/products/guild-4.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 6,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 181,
    // Brand slug used by filters and brand grouping.
    brand: "guild",
    // Human-readable brand name shown on the website.
    brandName: "Guild",
    // Full product name displayed on the product card and details page.
    name: "Guild F-55E",
    // Short product description shown to the customer.
    description: "Jumbo acoustic-electric with powerful projection.",
    // Product price stored as a display string.
    price: "$3,499",
    // Relative path to this product's image file.
    image: "assets/images/products/guild-5.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 182,
    // Brand slug used by filters and brand grouping.
    brand: "guild",
    // Human-readable brand name shown on the website.
    brandName: "Guild",
    // Full product name displayed on the product card and details page.
    name: "Guild D-260E Deluxe",
    // Short product description shown to the customer.
    description: "Dreadnought acoustic-electric with a full-bodied tone.",
    // Product price stored as a display string.
    price: "$899",
    // Relative path to this product's image file.
    image: "assets/images/products/guild-6.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 183,
    // Brand slug used by filters and brand grouping.
    brand: "guild",
    // Human-readable brand name shown on the website.
    brandName: "Guild",
    // Full product name displayed on the product card and details page.
    name: "Guild F-512",
    // Short product description shown to the customer.
    description: "Twelve-string jumbo with shimmering acoustic texture.",
    // Product price stored as a display string.
    price: "$4,499",
    // Relative path to this product's image file.
    image: "assets/images/products/guild-7.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 184,
    // Brand slug used by filters and brand grouping.
    brand: "guild",
    // Human-readable brand name shown on the website.
    brandName: "Guild",
    // Full product name displayed on the product card and details page.
    name: "Guild Jumbo Junior",
    // Short product description shown to the customer.
    description: "Compact jumbo design with a surprisingly big sound.",
    // Product price stored as a display string.
    price: "$399",
    // Relative path to this product's image file.
    image: "assets/images/products/guild-8.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "acoustic",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 8,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 185,
    // Brand slug used by filters and brand grouping.
    brand: "sire",
    // Human-readable brand name shown on the website.
    brandName: "Sire",
    // Full product name displayed on the product card and details page.
    name: "Sire Marcus Miller V3 4-String",
    // Short product description shown to the customer.
    description: "Versatile active bass with a comfortable modern neck.",
    // Product price stored as a display string.
    price: "$399",
    // Relative path to this product's image file.
    image: "assets/images/products/sire-1.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 5,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 186,
    // Brand slug used by filters and brand grouping.
    brand: "sire",
    // Human-readable brand name shown on the website.
    brandName: "Sire",
    // Full product name displayed on the product card and details page.
    name: "Sire Marcus Miller V5 4-String",
    // Short product description shown to the customer.
    description: "Vintage-inspired passive bass with a clear, punchy voice.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/products/sire-2.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 7,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 187,
    // Brand slug used by filters and brand grouping.
    brand: "sire",
    // Human-readable brand name shown on the website.
    brandName: "Sire",
    // Full product name displayed on the product card and details page.
    name: "Sire Marcus Miller V7 5-String",
    // Short product description shown to the customer.
    description: "Five-string bass with flexible tonal controls.",
    // Product price stored as a display string.
    price: "$699",
    // Relative path to this product's image file.
    image: "assets/images/products/sire-3.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 188,
    // Brand slug used by filters and brand grouping.
    brand: "sire",
    // Human-readable brand name shown on the website.
    brandName: "Sire",
    // Full product name displayed on the product card and details page.
    name: "Sire Marcus Miller P5",
    // Short product description shown to the customer.
    description: "Precision-style bass with a focused, powerful tone.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/products/sire-4.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 6,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 189,
    // Brand slug used by filters and brand grouping.
    brand: "sire",
    // Human-readable brand name shown on the website.
    brandName: "Sire",
    // Full product name displayed on the product card and details page.
    name: "Sire Marcus Miller M7 5-String",
    // Short product description shown to the customer.
    description: "Modern multi-voice bass for a wide range of styles.",
    // Product price stored as a display string.
    price: "$799",
    // Relative path to this product's image file.
    image: "assets/images/products/sire-5.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 190,
    // Brand slug used by filters and brand grouping.
    brand: "sire",
    // Human-readable brand name shown on the website.
    brandName: "Sire",
    // Full product name displayed on the product card and details page.
    name: "Sire Marcus Miller U5",
    // Short product description shown to the customer.
    description: "Short-scale bass with a compact, comfortable feel.",
    // Product price stored as a display string.
    price: "$399",
    // Relative path to this product's image file.
    image: "assets/images/products/sire-6.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 191,
    // Brand slug used by filters and brand grouping.
    brand: "sire",
    // Human-readable brand name shown on the website.
    brandName: "Sire",
    // Full product name displayed on the product card and details page.
    name: "Sire Larry Carlton D5",
    // Short product description shown to the customer.
    description: "Classic-style bass with a balanced, familiar response.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/products/sire-7.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 192,
    // Brand slug used by filters and brand grouping.
    brand: "sire",
    // Human-readable brand name shown on the website.
    brandName: "Sire",
    // Full product name displayed on the product card and details page.
    name: "Sire Marcus Miller V8 4-String",
    // Short product description shown to the customer.
    description: "Premium active bass with detailed tonal shaping.",
    // Product price stored as a display string.
    price: "$899",
    // Relative path to this product's image file.
    image: "assets/images/products/sire-8.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 8,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 193,
    // Brand slug used by filters and brand grouping.
    brand: "warwick",
    // Human-readable brand name shown on the website.
    brandName: "Warwick",
    // Full product name displayed on the product card and details page.
    name: "Warwick RockBass Corvette Basic 4",
    // Short product description shown to the customer.
    description: "Ergonomic bass with a punchy, defined midrange.",
    // Product price stored as a display string.
    price: "$899",
    // Relative path to this product's image file.
    image: "assets/images/products/warwick-1.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 5,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 194,
    // Brand slug used by filters and brand grouping.
    brand: "warwick",
    // Human-readable brand name shown on the website.
    brandName: "Warwick",
    // Full product name displayed on the product card and details page.
    name: "Warwick RockBass Corvette Basic 5",
    // Short product description shown to the customer.
    description: "Five-string version with extended low-end range.",
    // Product price stored as a display string.
    price: "$999",
    // Relative path to this product's image file.
    image: "assets/images/products/warwick-2.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 7,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 195,
    // Brand slug used by filters and brand grouping.
    brand: "warwick",
    // Human-readable brand name shown on the website.
    brandName: "Warwick",
    // Full product name displayed on the product card and details page.
    name: "Warwick RockBass Streamer LX 4",
    // Short product description shown to the customer.
    description: "Comfortable double-cut body with a versatile voice.",
    // Product price stored as a display string.
    price: "$1,099",
    // Relative path to this product's image file.
    image: "assets/images/products/warwick-3.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 196,
    // Brand slug used by filters and brand grouping.
    brand: "warwick",
    // Human-readable brand name shown on the website.
    brandName: "Warwick",
    // Full product name displayed on the product card and details page.
    name: "Warwick RockBass Streamer LX 5",
    // Short product description shown to the customer.
    description: "Five-string Streamer with a powerful, balanced response.",
    // Product price stored as a display string.
    price: "$1,199",
    // Relative path to this product's image file.
    image: "assets/images/products/warwick-4.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 6,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 197,
    // Brand slug used by filters and brand grouping.
    brand: "warwick",
    // Human-readable brand name shown on the website.
    brandName: "Warwick",
    // Full product name displayed on the product card and details page.
    name: "Warwick Thumb BO 4",
    // Short product description shown to the customer.
    description: "Distinctive body shape and focused, articulate tone.",
    // Product price stored as a display string.
    price: "$2,499",
    // Relative path to this product's image file.
    image: "assets/images/products/warwick-5.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 198,
    // Brand slug used by filters and brand grouping.
    brand: "warwick",
    // Human-readable brand name shown on the website.
    brandName: "Warwick",
    // Full product name displayed on the product card and details page.
    name: "Warwick German Pro Series Corvette $$ 4",
    // Short product description shown to the customer.
    description: "Dual-humbucker bass with broad tonal flexibility.",
    // Product price stored as a display string.
    price: "$2,199",
    // Relative path to this product's image file.
    image: "assets/images/products/warwick-6.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 199,
    // Brand slug used by filters and brand grouping.
    brand: "warwick",
    // Human-readable brand name shown on the website.
    brandName: "Warwick",
    // Full product name displayed on the product card and details page.
    name: "Warwick Streamer Stage I 4",
    // Short product description shown to the customer.
    description: "Premium bass with detailed dynamics and sustain.",
    // Product price stored as a display string.
    price: "$4,499",
    // Relative path to this product's image file.
    image: "assets/images/products/warwick-7.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 200,
    // Brand slug used by filters and brand grouping.
    brand: "warwick",
    // Human-readable brand name shown on the website.
    brandName: "Warwick",
    // Full product name displayed on the product card and details page.
    name: "Warwick RockBass Alien Standard",
    // Short product description shown to the customer.
    description: "Acoustic bass with a warm, resonant unplugged voice.",
    // Product price stored as a display string.
    price: "$799",
    // Relative path to this product's image file.
    image: "assets/images/products/warwick-8.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 8,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 201,
    // Brand slug used by filters and brand grouping.
    brand: "dingwall",
    // Human-readable brand name shown on the website.
    brandName: "Dingwall",
    // Full product name displayed on the product card and details page.
    name: "Dingwall Combustion 4",
    // Short product description shown to the customer.
    description: "Multi-scale bass with clear articulation and tight lows.",
    // Product price stored as a display string.
    price: "$2,699",
    // Relative path to this product's image file.
    image: "assets/images/products/dingwall-1.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 5,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 202,
    // Brand slug used by filters and brand grouping.
    brand: "dingwall",
    // Human-readable brand name shown on the website.
    brandName: "Dingwall",
    // Full product name displayed on the product card and details page.
    name: "Dingwall Combustion 5",
    // Short product description shown to the customer.
    description: "Five-string multi-scale bass with extended range.",
    // Product price stored as a display string.
    price: "$2,899",
    // Relative path to this product's image file.
    image: "assets/images/products/dingwall-2.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 7,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 203,
    // Brand slug used by filters and brand grouping.
    brand: "dingwall",
    // Human-readable brand name shown on the website.
    brandName: "Dingwall",
    // Full product name displayed on the product card and details page.
    name: "Dingwall NG-2 4",
    // Short product description shown to the customer.
    description: "Modern bass with powerful tone and ergonomic design.",
    // Product price stored as a display string.
    price: "$2,499",
    // Relative path to this product's image file.
    image: "assets/images/products/dingwall-3.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 204,
    // Brand slug used by filters and brand grouping.
    brand: "dingwall",
    // Human-readable brand name shown on the website.
    brandName: "Dingwall",
    // Full product name displayed on the product card and details page.
    name: "Dingwall NG-2 5",
    // Short product description shown to the customer.
    description: "Five-string signature model with focused low B response.",
    // Product price stored as a display string.
    price: "$2,699",
    // Relative path to this product's image file.
    image: "assets/images/products/dingwall-4.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 6,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 205,
    // Brand slug used by filters and brand grouping.
    brand: "dingwall",
    // Human-readable brand name shown on the website.
    brandName: "Dingwall",
    // Full product name displayed on the product card and details page.
    name: "Dingwall D-Roc 4",
    // Short product description shown to the customer.
    description: "Compact modern bass with a punchy, defined voice.",
    // Product price stored as a display string.
    price: "$2,799",
    // Relative path to this product's image file.
    image: "assets/images/products/dingwall-5.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 206,
    // Brand slug used by filters and brand grouping.
    brand: "dingwall",
    // Human-readable brand name shown on the website.
    brandName: "Dingwall",
    // Full product name displayed on the product card and details page.
    name: "Dingwall D-Roc 5",
    // Short product description shown to the customer.
    description: "Five-string D-Roc with extended low-end range.",
    // Product price stored as a display string.
    price: "$2,999",
    // Relative path to this product's image file.
    image: "assets/images/products/dingwall-6.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 207,
    // Brand slug used by filters and brand grouping.
    brand: "dingwall",
    // Human-readable brand name shown on the website.
    brandName: "Dingwall",
    // Full product name displayed on the product card and details page.
    name: "Dingwall Afterburner I 5",
    // Short product description shown to the customer.
    description: "Premium multi-scale bass with detailed tonal response.",
    // Product price stored as a display string.
    price: "$4,999",
    // Relative path to this product's image file.
    image: "assets/images/products/dingwall-7.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 208,
    // Brand slug used by filters and brand grouping.
    brand: "dingwall",
    // Human-readable brand name shown on the website.
    brandName: "Dingwall",
    // Full product name displayed on the product card and details page.
    name: "Dingwall Super P 4",
    // Short product description shown to the customer.
    description: "Modern P-style bass with a powerful, clear voice.",
    // Product price stored as a display string.
    price: "$2,899",
    // Relative path to this product's image file.
    image: "assets/images/products/dingwall-8.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 8,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 209,
    // Brand slug used by filters and brand grouping.
    brand: "lakland",
    // Human-readable brand name shown on the website.
    brandName: "Lakland",
    // Full product name displayed on the product card and details page.
    name: "Lakland Skyline 44-64 Custom",
    // Short product description shown to the customer.
    description: "Classic passive bass with articulate vintage character.",
    // Product price stored as a display string.
    price: "$1,799",
    // Relative path to this product's image file.
    image: "assets/images/products/lakland-1.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 5,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 210,
    // Brand slug used by filters and brand grouping.
    brand: "lakland",
    // Human-readable brand name shown on the website.
    brandName: "Lakland",
    // Full product name displayed on the product card and details page.
    name: "Lakland Skyline 44-60",
    // Short product description shown to the customer.
    description: "J-style bass with a balanced, expressive sound.",
    // Product price stored as a display string.
    price: "$1,699",
    // Relative path to this product's image file.
    image: "assets/images/products/lakland-2.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 7,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 211,
    // Brand slug used by filters and brand grouping.
    brand: "lakland",
    // Human-readable brand name shown on the website.
    brandName: "Lakland",
    // Full product name displayed on the product card and details page.
    name: "Lakland Skyline 55-02 5-String",
    // Short product description shown to the customer.
    description: "Versatile five-string bass with active electronics.",
    // Product price stored as a display string.
    price: "$2,199",
    // Relative path to this product's image file.
    image: "assets/images/products/lakland-3.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 212,
    // Brand slug used by filters and brand grouping.
    brand: "lakland",
    // Human-readable brand name shown on the website.
    brandName: "Lakland",
    // Full product name displayed on the product card and details page.
    name: "Lakland Skyline 44-02",
    // Short product description shown to the customer.
    description: "Modern bass with flexible pickup combinations.",
    // Product price stored as a display string.
    price: "$1,999",
    // Relative path to this product's image file.
    image: "assets/images/products/lakland-4.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 6,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 213,
    // Brand slug used by filters and brand grouping.
    brand: "lakland",
    // Human-readable brand name shown on the website.
    brandName: "Lakland",
    // Full product name displayed on the product card and details page.
    name: "Lakland USA 44-64",
    // Short product description shown to the customer.
    description: "Premium vintage-inspired bass with refined construction.",
    // Product price stored as a display string.
    price: "$4,499",
    // Relative path to this product's image file.
    image: "assets/images/products/lakland-5.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 214,
    // Brand slug used by filters and brand grouping.
    brand: "lakland",
    // Human-readable brand name shown on the website.
    brandName: "Lakland",
    // Full product name displayed on the product card and details page.
    name: "Lakland Skyline 44-AJ",
    // Short product description shown to the customer.
    description: "Jazz-style bass with clear attack and comfortable feel.",
    // Product price stored as a display string.
    price: "$1,899",
    // Relative path to this product's image file.
    image: "assets/images/products/lakland-6.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 215,
    // Brand slug used by filters and brand grouping.
    brand: "lakland",
    // Human-readable brand name shown on the website.
    brandName: "Lakland",
    // Full product name displayed on the product card and details page.
    name: "Lakland Skyline 55-60",
    // Short product description shown to the customer.
    description: "Five-string J-style bass with extended range.",
    // Product price stored as a display string.
    price: "$1,899",
    // Relative path to this product's image file.
    image: "assets/images/products/lakland-7.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 216,
    // Brand slug used by filters and brand grouping.
    brand: "lakland",
    // Human-readable brand name shown on the website.
    brandName: "Lakland",
    // Full product name displayed on the product card and details page.
    name: "Lakland Hollowbody 30th Anniversary",
    // Short product description shown to the customer.
    description: "Distinctive semi-hollow bass with a warm, woody voice.",
    // Product price stored as a display string.
    price: "$3,499",
    // Relative path to this product's image file.
    image: "assets/images/products/lakland-8.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 8,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 217,
    // Brand slug used by filters and brand grouping.
    brand: "spector",
    // Human-readable brand name shown on the website.
    brandName: "Spector",
    // Full product name displayed on the product card and details page.
    name: "Spector Euro4 LX",
    // Short product description shown to the customer.
    description: "Ergonomic bass with a rich, powerful low end.",
    // Product price stored as a display string.
    price: "$2,999",
    // Relative path to this product's image file.
    image: "assets/images/products/spector-1.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 5,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 218,
    // Brand slug used by filters and brand grouping.
    brand: "spector",
    // Human-readable brand name shown on the website.
    brandName: "Spector",
    // Full product name displayed on the product card and details page.
    name: "Spector Euro5 LX",
    // Short product description shown to the customer.
    description: "Five-string bass with articulate low-B response.",
    // Product price stored as a display string.
    price: "$3,299",
    // Relative path to this product's image file.
    image: "assets/images/products/spector-2.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 7,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 219,
    // Brand slug used by filters and brand grouping.
    brand: "spector",
    // Human-readable brand name shown on the website.
    brandName: "Spector",
    // Full product name displayed on the product card and details page.
    name: "Spector Legend 4 Standard",
    // Short product description shown to the customer.
    description: "Accessible bass with a balanced, modern voice.",
    // Product price stored as a display string.
    price: "$699",
    // Relative path to this product's image file.
    image: "assets/images/products/spector-3.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 2,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 220,
    // Brand slug used by filters and brand grouping.
    brand: "spector",
    // Human-readable brand name shown on the website.
    brandName: "Spector",
    // Full product name displayed on the product card and details page.
    name: "Spector Legend 5 Standard",
    // Short product description shown to the customer.
    description: "Five-string model with comfortable playability.",
    // Product price stored as a display string.
    price: "$799",
    // Relative path to this product's image file.
    image: "assets/images/products/spector-4.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 6,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 221,
    // Brand slug used by filters and brand grouping.
    brand: "spector",
    // Human-readable brand name shown on the website.
    brandName: "Spector",
    // Full product name displayed on the product card and details page.
    name: "Spector NS Pulse II 4",
    // Short product description shown to the customer.
    description: "Modern bass with active electronics and clear attack.",
    // Product price stored as a display string.
    price: "$1,399",
    // Relative path to this product's image file.
    image: "assets/images/products/spector-5.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "out-of-stock",
    // Number of units currently available in inventory.
    quantity: 0,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 222,
    // Brand slug used by filters and brand grouping.
    brand: "spector",
    // Human-readable brand name shown on the website.
    brandName: "Spector",
    // Full product name displayed on the product card and details page.
    name: "Spector NS Pulse II 5",
    // Short product description shown to the customer.
    description: "Five-string bass with versatile modern tone.",
    // Product price stored as a display string.
    price: "$1,599",
    // Relative path to this product's image file.
    image: "assets/images/products/spector-6.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "low-stock",
    // Number of units currently available in inventory.
    quantity: 1,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 223,
    // Brand slug used by filters and brand grouping.
    brand: "spector",
    // Human-readable brand name shown on the website.
    brandName: "Spector",
    // Full product name displayed on the product card and details page.
    name: "Spector Performer 4",
    // Short product description shown to the customer.
    description: "Straightforward bass with a focused, punchy sound.",
    // Product price stored as a display string.
    price: "$499",
    // Relative path to this product's image file.
    image: "assets/images/products/spector-7.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
    // Availability status used by the stock label and filters.
    stock: "in-stock",
    // Number of units currently available in inventory.
    quantity: 3,
  },
  {
    // Unique numeric identifier used to find this product.
    id: 224,
    // Brand slug used by filters and brand grouping.
    brand: "spector",
    // Human-readable brand name shown on the website.
    brandName: "Spector",
    // Full product name displayed on the product card and details page.
    name: "Spector Euro RST 4",
    // Short product description shown to the customer.
    description: "Premium bass with detailed response and sustain.",
    // Product price stored as a display string.
    price: "$3,499",
    // Relative path to this product's image file.
    image: "assets/images/products/spector-8.jpg",
    // Guitar category: electric, acoustic, or bass.
    type: "bass",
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
    slug: "squier",
    // Brand name displayed to customers.
    name: "Squier",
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
    slug: "esp",
    // Brand name displayed to customers.
    name: "ESP",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "jackson",
    // Brand name displayed to customers.
    name: "Jackson",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "gretsch",
    // Brand name displayed to customers.
    name: "Gretsch",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "music-man",
    // Brand name displayed to customers.
    name: "Music Man",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "schecter",
    // Brand name displayed to customers.
    name: "Schecter",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "cort",
    // Brand name displayed to customers.
    name: "Cort",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "charvel",
    // Brand name displayed to customers.
    name: "Charvel",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "reverend",
    // Brand name displayed to customers.
    name: "Reverend",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "kramer",
    // Brand name displayed to customers.
    name: "Kramer",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "solar-guitars",
    // Brand name displayed to customers.
    name: "Solar Guitars",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "rickenbacker",
    // Brand name displayed to customers.
    name: "Rickenbacker",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "martin",
    // Brand name displayed to customers.
    name: "Martin",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "taylor",
    // Brand name displayed to customers.
    name: "Taylor",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "takamine",
    // Brand name displayed to customers.
    name: "Takamine",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "alvarez",
    // Brand name displayed to customers.
    name: "Alvarez",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "guild",
    // Brand name displayed to customers.
    name: "Guild",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "sire",
    // Brand name displayed to customers.
    name: "Sire",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "warwick",
    // Brand name displayed to customers.
    name: "Warwick",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "dingwall",
    // Brand name displayed to customers.
    name: "Dingwall",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "lakland",
    // Brand name displayed to customers.
    name: "Lakland",
  },
  {
    // URL/filter-friendly identifier for this guitar brand.
    slug: "spector",
    // Brand name displayed to customers.
    name: "Spector",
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

// Apply the selected type, brand, and stock filters to the shop.
function filterProducts() {
  // Stop if the shop container or any required filter is missing.
  if (!shopContainer || !typeFilter || !brandFilter || !stockFilter) return;
  // Read the selected guitar category.
  const selectedType = typeFilter.value;
  // Read the selected brand slug.
  const selectedBrand = brandFilter.value;
  // Read the selected stock status.
  const selectedStock = stockFilter.value;
  // Start counting the products that pass all filters.
  let visibleCount = 0;

  // Check each brand section separately.
  shopContainer.querySelectorAll(".brand-section").forEach((section) => {
    // Count how many products remain visible in this brand section.
    let visibleInSection = 0;
    // Check every product card inside the current brand section.
    section.querySelectorAll(".product-card").forEach((card) => {
      // Find the matching product record using the card's stored ID.
      const product = guitarProducts.find(
        // Compare IDs as strings to avoid number/string mismatches.
        (item) => String(item.id) === card.dataset.productId,
      );
      // Check whether the product matches the selected guitar type.
      const matchesType =
        // Accept every type when the user selected All.
        selectedType === "all" || product.type === selectedType;
      // Check whether the product matches the selected brand.
      const matchesBrand =
        // Accept every brand when the user selected All.
        selectedBrand === "all" || product.brand === selectedBrand;
      // Check whether the product matches the selected stock status.
      const matchesStock =
        // Accept every stock status when the user selected All.
        selectedStock === "all" || product.stock === selectedStock;
      // A product is visible only when it passes all three filters.
      const isVisible = matchesType && matchesBrand && matchesStock;
      // Hide the card when it does not match the selected filters.
      card.hidden = !isVisible;
      // Update counts only for products that remain visible.
      if (isVisible) {
        // Increase the visible count for this brand section.
        visibleInSection++;
        // Increase the overall visible product count.
        visibleCount++;
      }
    });
    // Hide a brand section if none of its products are visible.
    section.hidden = visibleInSection === 0;
  });

  // Update the product count if that element exists.
  if (productCount)
    // Show the number of matching products and the catalogue size.
    productCount.textContent = `Showing ${visibleCount} of ${guitarProducts.length} products`;
  // Show the no-results message only when no products are visible.
  if (noProductsMessage) noProductsMessage.hidden = visibleCount !== 0;
}

// Initialize shop rendering and filtering only on the shop page.
if (shopContainer && typeFilter && brandFilter && stockFilter) {
  // Populate the brand dropdown.
  renderBrandOptions();
  // Render all product cards grouped by brand.
  renderShopProducts();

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
  // Reset all filters when the Clear Filters button is clicked.
  clearFiltersButton?.addEventListener("click", () => {
    // Set the guitar type filter back to All.
    typeFilter.value = "all";
    // Set the brand filter back to All.
    brandFilter.value = "all";
    // Set the stock filter back to All.
    stockFilter.value = "all";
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
