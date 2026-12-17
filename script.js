// ==========================================
// Global Navigation
// ==========================================
const menuToggle = document.querySelector(".menu-toggle");
const mainNavigation = document.querySelector("#main-navigation");
const header = document.querySelector("header");

if (menuToggle && mainNavigation) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute(
      "aria-label",
      isExpanded ? "Open navigation menu" : "Close navigation menu",
    );
    mainNavigation.classList.toggle("is-open");
  });

  mainNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNavigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      mainNavigation.classList.contains("is-open")
    ) {
      mainNavigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    }
  });
}

if (header) {
  window.addEventListener("scroll", () => {
    header.classList.toggle("is-scrolled", window.scrollY > 50);
  });
}

// ==========================================
// Shared Shopping Cart
// ==========================================
const cartCount = document.querySelector("#cart-count");
const cartItemsContainer = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
let cartItems = [];

try {
  cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
} catch (error) {
  cartItems = [];
}

function saveCart() {
  localStorage.setItem("cartItems", JSON.stringify(cartItems));
  updateCartCount();
  displayCartItems();
}

function updateCartCount() {
  if (!cartCount) return;
  const count = cartItems.reduce(
    (total, item) => total + (Number(item.quantity) || 1),
    0,
  );
  cartCount.textContent = count;
}

function addProductToCart(productCard) {
  if (!productCard) return;
  const productId = productCard.dataset.productId;
  const productName = productCard
    .querySelector(".product-name")
    ?.textContent.trim();
  const productPrice = productCard
    .querySelector(".product-price")
    ?.textContent.trim();
  if (!productName || !productPrice) return;

  const existingProduct = cartItems.find(
    (item) =>
      String(item.id || "") === String(productId) || item.name === productName,
  );
  if (existingProduct) {
    existingProduct.quantity = (Number(existingProduct.quantity) || 1) + 1;
  } else {
    cartItems.push({
      id: productId || "",
      name: productName,
      price: productPrice,
      quantity: 1,
    });
  }
  saveCart();
}

// Event delegation supports both static homepage cards and generated shop cards.
document.addEventListener("click", (event) => {
  const button = event.target.closest(".add-to-cart");
  if (!button || button.disabled) return;
  addProductToCart(button.closest(".product-card"));
});

function displayCartItems() {
  if (!cartItemsContainer || !cartTotal) return;
  cartItemsContainer.innerHTML = "";

  if (cartItems.length === 0) {
    cartItemsContainer.innerHTML =
      '<p class="empty-cart">Your cart is empty.</p>';
    cartTotal.textContent = "$0";
    return;
  }

  cartItems.forEach((product, index) => {
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    const info = document.createElement("div");
    info.className = "cart-product-info";
    const name = document.createElement("h3");
    name.textContent = product.name;
    const price = document.createElement("p");
    price.textContent = `Price: ${product.price}`;
    info.append(name, price);

    const controls = document.createElement("div");
    controls.className = "quantity-controls";
    const decrease = document.createElement("button");
    decrease.type = "button";
    decrease.className = "quantity-btn";
    decrease.textContent = "−";
    decrease.setAttribute("aria-label", `Decrease ${product.name} quantity`);
    const quantity = document.createElement("span");
    quantity.textContent = Number(product.quantity) || 1;
    const increase = document.createElement("button");
    increase.type = "button";
    increase.className = "quantity-btn";
    increase.textContent = "+";
    increase.setAttribute("aria-label", `Increase ${product.name} quantity`);
    controls.append(decrease, quantity, increase);

    decrease.addEventListener("click", () => {
      product.quantity = (Number(product.quantity) || 1) - 1;
      if (product.quantity <= 0) cartItems.splice(index, 1);
      saveCart();
    });
    increase.addEventListener("click", () => {
      product.quantity = (Number(product.quantity) || 1) + 1;
      saveCart();
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-item";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      cartItems.splice(index, 1);
      saveCart();
    });

    cartItem.append(info, controls, remove);
    cartItemsContainer.appendChild(cartItem);
  });

  const total = cartItems.reduce((sum, product) => {
    const numericPrice =
      Number(String(product.price).replace(/[$,]/g, "")) || 0;
    return sum + numericPrice * (Number(product.quantity) || 1);
  }, 0);
  cartTotal.textContent = `$${total.toLocaleString("en-US")}`;
}

updateCartCount();
displayCartItems();

// ==========================================
// Homepage Brand Slider
// ==========================================
const brandsGrid = document.querySelector(".brands-grid");
const brandsPrev = document.querySelector(".brands-prev");
const brandsNext = document.querySelector(".brands-next");
if (brandsGrid && brandsPrev && brandsNext) {
  brandsNext.addEventListener("click", () =>
    brandsGrid.scrollBy({ left: 300, behavior: "smooth" }),
  );
  brandsPrev.addEventListener("click", () =>
    brandsGrid.scrollBy({ left: -300, behavior: "smooth" }),
  );
}

// ==========================================
// Homepage Featured Products Slider
// ==========================================
const featuredGrid = document.querySelector(
  "#featured-products .products-grid",
);
const featuredPrev = document.querySelector(".featured-prev");
const featuredNext = document.querySelector(".featured-next");

if (featuredGrid && featuredPrev && featuredNext) {
  const getFeaturedScrollAmount = () =>
    Math.max(featuredGrid.clientWidth * 0.8, 240);

  featuredNext.addEventListener("click", () => {
    featuredGrid.scrollBy({
      left: getFeaturedScrollAmount(),
      behavior: "smooth",
    });
  });

  featuredPrev.addEventListener("click", () => {
    featuredGrid.scrollBy({
      left: -getFeaturedScrollAmount(),
      behavior: "smooth",
    });
  });
}

// ==========================================
// RIFFHOUSE Product Catalogue
// ==========================================
const guitarProducts = [
  {
    id: 1,
    brand: "fender",
    brandName: "Fender",
    name: "Fender Player Stratocaster",
    description: "Versatile tone with a timeless design.",
    price: "$799",
    image: "assets/images/fender.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 8,
  },
  {
    id: 2,
    brand: "fender",
    brandName: "Fender",
    name: "Fender Player Telecaster",
    description: "Classic Telecaster twang with a versatile modern sound.",
    price: "$799",
    image: "assets/images/fender-telecaster.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 3,
    brand: "fender",
    brandName: "Fender",
    name: "Fender Player II Jazzmaster",
    description: "Distinctive offset style with rich, expressive tones.",
    price: "$899",
    image: "assets/images/fender-jazzmaster.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 4,
    brand: "fender",
    brandName: "Fender",
    name: "Fender Player II Mustang",
    description: "Compact design with punchy and dynamic tones.",
    price: "$829",
    image: "assets/images/fender-mustang.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 5,
    brand: "fender",
    brandName: "Fender",
    name: "Fender American Professional II Stratocaster",
    description: "Premium feel and exceptional performance.",
    price: "$1,699",
    image: "assets/images/fender-american-pro-ii-stratocaster.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 6,
    brand: "fender",
    brandName: "Fender",
    name: "Fender American Professional II Telecaster",
    description: "A refined Telecaster built for professional players.",
    price: "$1,699",
    image: "assets/images/fender-american-pro-ii-telecaster.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 7,
    brand: "fender",
    brandName: "Fender",
    name: "Fender Vintera II 60s Stratocaster",
    description: "Vintage-inspired sound and classic styling.",
    price: "$1,149",
    image: "assets/images/fender-vintera-ii-stratocaster.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 8,
    brand: "fender",
    brandName: "Fender",
    name: "Fender CD-60S Acoustic",
    description: "Comfortable playability and a warm acoustic sound.",
    price: "$229",
    image: "assets/images/fender-cd60s.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 9,
    brand: "squier",
    brandName: "Squier",
    name: "Squier Classic Vibe 50s Stratocaster",
    description: "Vintage-inspired Strat tone at an accessible price.",
    price: "$449",
    image: "assets/images/squier-classic-vibe-50s-stratocaster.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 7,
  },
  {
    id: 10,
    brand: "squier",
    brandName: "Squier",
    name: "Squier Classic Vibe 60s Telecaster",
    description: "Bright, clear Telecaster character.",
    price: "$449",
    image: "assets/images/squier-classic-vibe-60s-telecaster.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 11,
    brand: "squier",
    brandName: "Squier",
    name: "Squier Affinity Stratocaster",
    description: "A versatile starting point for electric guitar players.",
    price: "$279",
    image: "assets/images/squier-affinity-stratocaster.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 6,
  },
  {
    id: 12,
    brand: "squier",
    brandName: "Squier",
    name: "Squier Affinity Telecaster",
    description: "Iconic Tele style with comfortable playability.",
    price: "$279",
    image: "assets/images/squier-affinity-telecaster.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 13,
    brand: "squier",
    brandName: "Squier",
    name: "Squier Sonic Stratocaster",
    description: "Lightweight and approachable for new players.",
    price: "$199",
    image: "assets/images/squier-sonic-stratocaster.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 14,
    brand: "squier",
    brandName: "Squier",
    name: "Squier Classic Vibe 70s Jazz Bass",
    description: "Classic bass style with punchy low-end tone.",
    price: "$479",
    image: "assets/images/squier-classic-vibe-jazz-bass.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 15,
    brand: "squier",
    brandName: "Squier",
    name: "Squier Paranormal Jazzmaster XII",
    description: "A distinctive twelve-string offset guitar.",
    price: "$599",
    image: "assets/images/squier-paranormal-jazzmaster-xii.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 16,
    brand: "squier",
    brandName: "Squier",
    name: "Squier Contemporary Stratocaster",
    description: "Modern features and a powerful playing feel.",
    price: "$499",
    image: "assets/images/squier-contemporary-stratocaster.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 17,
    brand: "gibson",
    brandName: "Gibson",
    name: "Gibson Les Paul Standard 50s",
    description: "Rich sustain and iconic rock sound.",
    price: "$2,799",
    image: "assets/images/gibson.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 18,
    brand: "gibson",
    brandName: "Gibson",
    name: "Gibson SG Standard",
    description: "Lightweight body with powerful rock character.",
    price: "$1,799",
    image: "assets/images/gibson-sg.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 19,
    brand: "gibson",
    brandName: "Gibson",
    name: "Gibson ES-335",
    description: "Classic semi-hollow design with warm, versatile tones.",
    price: "$3,499",
    image: "assets/images/gibson-es335.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 20,
    brand: "gibson",
    brandName: "Gibson",
    name: "Gibson Les Paul Studio",
    description: "Classic Les Paul performance with a clean design.",
    price: "$1,599",
    image: "assets/images/gibson-studio.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 21,
    brand: "gibson",
    brandName: "Gibson",
    name: "Gibson J-45 Standard",
    description: "Iconic acoustic guitar with a rich, balanced voice.",
    price: "$2,999",
    image: "assets/images/gibson-j45.jpg",
    type: "acoustic",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 22,
    brand: "gibson",
    brandName: "Gibson",
    name: "Gibson Les Paul Custom",
    description: "Elegant appointments and a commanding sound.",
    price: "$4,999",
    image: "assets/images/gibson-les-paul-custom.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 23,
    brand: "gibson",
    brandName: "Gibson",
    name: "Gibson Explorer",
    description: "Bold body shape and powerful electric tone.",
    price: "$1,999",
    image: "assets/images/gibson-explorer.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 24,
    brand: "gibson",
    brandName: "Gibson",
    name: "Gibson Flying V",
    description: "A striking classic built for high-energy performance.",
    price: "$1,999",
    image: "assets/images/gibson-flying-v.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 25,
    brand: "epiphone",
    brandName: "Epiphone",
    name: "Epiphone Les Paul Standard 60s",
    description: "Classic Les Paul looks and versatile humbucker tone.",
    price: "$699",
    image: "assets/images/epiphone-les-paul-standard-60s.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 6,
  },
  {
    id: 26,
    brand: "epiphone",
    brandName: "Epiphone",
    name: "Epiphone SG Standard",
    description: "A lightweight classic with punchy rock sound.",
    price: "$599",
    image: "assets/images/epiphone-sg-standard.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 27,
    brand: "epiphone",
    brandName: "Epiphone",
    name: "Epiphone Casino",
    description: "A fully hollow electric with bright, open character.",
    price: "$699",
    image: "assets/images/epiphone-casino.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 28,
    brand: "epiphone",
    brandName: "Epiphone",
    name: "Epiphone ES-335",
    description: "A versatile semi-hollow guitar for many styles.",
    price: "$599",
    image: "assets/images/epiphone-es335.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 29,
    brand: "epiphone",
    brandName: "Epiphone",
    name: "Epiphone Les Paul Special",
    description: "Straightforward design with bold P-90 character.",
    price: "$449",
    image: "assets/images/epiphone-les-paul-special.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 30,
    brand: "epiphone",
    brandName: "Epiphone",
    name: "Epiphone Hummingbird",
    description: "A square-shoulder acoustic with a full voice.",
    price: "$899",
    image: "assets/images/epiphone-hummingbird.jpg",
    type: "acoustic",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 31,
    brand: "epiphone",
    brandName: "Epiphone",
    name: "Epiphone Inspired by Gibson J-45",
    description: "Warm acoustic sound for stage and studio.",
    price: "$799",
    image: "assets/images/epiphone-j45.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 32,
    brand: "epiphone",
    brandName: "Epiphone",
    name: "Epiphone Flying V",
    description: "A bold electric design with strong stage presence.",
    price: "$699",
    image: "assets/images/epiphone-flying-v.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 33,
    brand: "ibanez",
    brandName: "Ibanez",
    name: "Ibanez RG550 Genesis Collection",
    description: "Built for speed, precision and shredding.",
    price: "$999",
    image: "assets/images/ibanez.webp",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 34,
    brand: "ibanez",
    brandName: "Ibanez",
    name: "Ibanez AZES40",
    description: "Modern versatility and comfortable playability.",
    price: "$349",
    image: "assets/images/ibanez-azes40.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 35,
    brand: "ibanez",
    brandName: "Ibanez",
    name: "Ibanez GRG121DX",
    description: "A powerful and affordable guitar for rock players.",
    price: "$229",
    image: "assets/images/ibanez-grg121dx.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 36,
    brand: "ibanez",
    brandName: "Ibanez",
    name: "Ibanez Artcore AS73",
    description: "Semi-hollow construction with warm, expressive tones.",
    price: "$599",
    image: "assets/images/ibanez-as73.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 37,
    brand: "ibanez",
    brandName: "Ibanez",
    name: "Ibanez RG652AHM",
    description: "Fast playability and focused high-output tone.",
    price: "$1,699",
    image: "assets/images/ibanez-rg652ahm.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 38,
    brand: "ibanez",
    brandName: "Ibanez",
    name: "Ibanez S series S521",
    description: "A slim, lightweight body for agile playing.",
    price: "$499",
    image: "assets/images/ibanez-s521.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 39,
    brand: "ibanez",
    brandName: "Ibanez",
    name: "Ibanez Artwood AW54",
    description: "Natural acoustic tone with a warm mahogany body.",
    price: "$299",
    image: "assets/images/ibanez-aw54.jpg",
    type: "acoustic",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 40,
    brand: "ibanez",
    brandName: "Ibanez",
    name: "Ibanez SR300E Bass",
    description: "Comfortable bass design with flexible electronics.",
    price: "$399",
    image: "assets/images/ibanez-sr300e.jpg",
    type: "bass",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 41,
    brand: "yamaha",
    brandName: "Yamaha",
    name: "Yamaha FG800",
    description: "Warm acoustic tone for everyday playing.",
    price: "$229",
    image: "assets/images/yamaha.webp",
    type: "acoustic",
    stock: "in-stock",
    quantity: 10,
  },
  {
    id: 42,
    brand: "yamaha",
    brandName: "Yamaha",
    name: "Yamaha F310",
    description: "A reliable acoustic guitar for beginners.",
    price: "$199",
    image: "assets/images/yamaha-f310.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 6,
  },
  {
    id: 43,
    brand: "yamaha",
    brandName: "Yamaha",
    name: "Yamaha FS800",
    description: "Compact body with a clear and balanced acoustic tone.",
    price: "$249",
    image: "assets/images/yamaha-fs800.jpg",
    type: "acoustic",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 44,
    brand: "yamaha",
    brandName: "Yamaha",
    name: "Yamaha APX600",
    description: "Slim-body acoustic-electric guitar for live performance.",
    price: "$349",
    image: "assets/images/yamaha-apx600.jpg",
    type: "acoustic",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 45,
    brand: "yamaha",
    brandName: "Yamaha",
    name: "Yamaha Pacifica 112V",
    description: "Versatile electric guitar with excellent value.",
    price: "$329",
    image: "assets/images/yamaha-pacifica.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 7,
  },
  {
    id: 46,
    brand: "yamaha",
    brandName: "Yamaha",
    name: "Yamaha Revstar Element RSE20",
    description: "Distinctive styling and versatile electric tones.",
    price: "$499",
    image: "assets/images/yamaha-revstar-rse20.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 47,
    brand: "yamaha",
    brandName: "Yamaha",
    name: "Yamaha FGX800C",
    description: "A cutaway acoustic-electric with stage-ready features.",
    price: "$399",
    image: "assets/images/yamaha-fgx800c.jpg",
    type: "acoustic",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 48,
    brand: "yamaha",
    brandName: "Yamaha",
    name: "Yamaha TRBX304 Bass",
    description: "A comfortable bass with flexible tone controls.",
    price: "$399",
    image: "assets/images/yamaha-trbx304.jpg",
    type: "bass",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 49,
    brand: "prs",
    brandName: "PRS",
    name: "PRS SE Custom 24",
    description: "A versatile guitar with a wide range of tones.",
    price: "$899",
    image: "assets/images/prs-se-custom-24.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 50,
    brand: "prs",
    brandName: "PRS",
    name: "PRS SE McCarty 594",
    description: "Vintage-inspired feel with modern reliability.",
    price: "$999",
    image: "assets/images/prs-se-mccarty-594.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 51,
    brand: "prs",
    brandName: "PRS",
    name: "PRS SE CE 24 Standard Satin",
    description: "A lively bolt-on design with clear articulation.",
    price: "$599",
    image: "assets/images/prs-se-ce24-satin.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 52,
    brand: "prs",
    brandName: "PRS",
    name: "PRS SE Silver Sky",
    description: "A modern take on a classic single-coil platform.",
    price: "$849",
    image: "assets/images/prs-se-silver-sky.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 53,
    brand: "prs",
    brandName: "PRS",
    name: "PRS SE Paul's Guitar",
    description: "Flexible switching and a distinctive PRS voice.",
    price: "$999",
    image: "assets/images/prs-se-pauls-guitar.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 54,
    brand: "prs",
    brandName: "PRS",
    name: "PRS SE Hollowbody Standard",
    description: "Resonant hollowbody character and smooth response.",
    price: "$1,199",
    image: "assets/images/prs-se-hollowbody-standard.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 55,
    brand: "prs",
    brandName: "PRS",
    name: "PRS S2 Custom 24",
    description: "A refined instrument for stage and studio.",
    price: "$1,699",
    image: "assets/images/prs-s2-custom-24.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 56,
    brand: "prs",
    brandName: "PRS",
    name: "PRS SE P20E",
    description: "A compact parlor acoustic with a warm voice.",
    price: "$599",
    image: "assets/images/prs-se-p20e.jpg",
    type: "acoustic",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 57,
    brand: "esp",
    brandName: "ESP",
    name: "ESP E-II Eclipse",
    description: "Set-neck construction and powerful rock tones.",
    price: "$2,299",
    image: "assets/images/esp-eii-eclipse.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 58,
    brand: "esp",
    brandName: "ESP",
    name: "ESP LTD EC-1000",
    description: "A versatile single-cut electric for demanding players.",
    price: "$1,199",
    image: "assets/images/esp-ltd-ec1000.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 59,
    brand: "esp",
    brandName: "ESP",
    name: "ESP LTD M-1000",
    description: "Fast neck feel and modern high-performance design.",
    price: "$1,299",
    image: "assets/images/esp-ltd-m1000.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 60,
    brand: "esp",
    brandName: "ESP",
    name: "ESP LTD MH-1000",
    description: "A flexible design for a wide range of heavy styles.",
    price: "$1,299",
    image: "assets/images/esp-ltd-mh1000.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 61,
    brand: "esp",
    brandName: "ESP",
    name: "ESP LTD TE-200",
    description: "A modern take on a familiar single-cut shape.",
    price: "$499",
    image: "assets/images/esp-ltd-te200.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 62,
    brand: "esp",
    brandName: "ESP",
    name: "ESP LTD Viper-256",
    description: "Double-cut styling with a strong, focused sound.",
    price: "$599",
    image: "assets/images/esp-ltd-viper256.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 63,
    brand: "esp",
    brandName: "ESP",
    name: "ESP LTD EC-256",
    description: "Accessible single-cut design with versatile tone.",
    price: "$599",
    image: "assets/images/esp-ltd-ec256.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 64,
    brand: "esp",
    brandName: "ESP",
    name: "ESP LTD B-204SM Bass",
    description: "A modern bass with a striking figured top.",
    price: "$699",
    image: "assets/images/esp-ltd-b204sm.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 65,
    brand: "jackson",
    brandName: "Jackson",
    name: "Jackson Pro Series Soloist SL2",
    description: "Built for speed with a powerful modern voice.",
    price: "$1,599",
    image: "assets/images/jackson-soloist-sl2.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 66,
    brand: "jackson",
    brandName: "Jackson",
    name: "Jackson X Series Dinky DK3XR",
    description: "A fast-playing electric with versatile pickup options.",
    price: "$699",
    image: "assets/images/jackson-dk3xr.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 67,
    brand: "jackson",
    brandName: "Jackson",
    name: "Jackson JS32 Dinky",
    description: "An accessible shred guitar with classic Jackson style.",
    price: "$399",
    image: "assets/images/jackson-js32-dinky.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 68,
    brand: "jackson",
    brandName: "Jackson",
    name: "Jackson Pro Series Rhoads RR3",
    description: "An iconic angular design for high-energy playing.",
    price: "$1,299",
    image: "assets/images/jackson-rhoads-rr3.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 69,
    brand: "jackson",
    brandName: "Jackson",
    name: "Jackson King V KVXMG",
    description: "A bold V shape with a focused high-gain sound.",
    price: "$899",
    image: "assets/images/jackson-king-v-kvxmg.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 70,
    brand: "jackson",
    brandName: "Jackson",
    name: "Jackson Monarkh SC JS22",
    description: "Single-cut comfort with a modern rock character.",
    price: "$399",
    image: "assets/images/jackson-monarkh-js22.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 71,
    brand: "jackson",
    brandName: "Jackson",
    name: "Jackson American Series Soloist SL3",
    description: "Premium performance and refined playability.",
    price: "$2,499",
    image: "assets/images/jackson-american-soloist-sl3.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 72,
    brand: "jackson",
    brandName: "Jackson",
    name: "Jackson Spectra Bass JS3QV",
    description: "Ergonomic bass design with flexible tones.",
    price: "$499",
    image: "assets/images/jackson-spectra-js3qv.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 73,
    brand: "gretsch",
    brandName: "Gretsch",
    name: "Gretsch G2622 Streamliner Center Block",
    description: "A lively center-block semi-hollow guitar.",
    price: "$599",
    image: "assets/images/gretsch-g2622.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 74,
    brand: "gretsch",
    brandName: "Gretsch",
    name: "Gretsch G5420T Electromatic Hollow Body",
    description: "Classic hollowbody character and unmistakable style.",
    price: "$899",
    image: "assets/images/gretsch-g5420t.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 75,
    brand: "gretsch",
    brandName: "Gretsch",
    name: "Gretsch G5220 Electromatic Jet",
    description: "A solidbody design with punchy, articulate tone.",
    price: "$599",
    image: "assets/images/gretsch-g5220.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 76,
    brand: "gretsch",
    brandName: "Gretsch",
    name: "Gretsch G5230T Electromatic Jet",
    description: "Classic Jet styling with a Bigsby-style vibrato.",
    price: "$699",
    image: "assets/images/gretsch-g5230t.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 77,
    brand: "gretsch",
    brandName: "Gretsch",
    name: "Gretsch G2215-P90 Streamliner Junior Jet",
    description: "Compact body and expressive P-90 sound.",
    price: "$399",
    image: "assets/images/gretsch-g2215-p90.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 78,
    brand: "gretsch",
    brandName: "Gretsch",
    name: "Gretsch G5655T Electromatic Center Block Jr",
    description: "Compact center-block design for stage use.",
    price: "$899",
    image: "assets/images/gretsch-g5655t.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 79,
    brand: "gretsch",
    brandName: "Gretsch",
    name: "Gretsch G6136T White Falcon",
    description: "A striking hollowbody with a rich, open voice.",
    price: "$3,999",
    image: "assets/images/gretsch-white-falcon.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 80,
    brand: "gretsch",
    brandName: "Gretsch",
    name: "Gretsch G9500 Jim Dandy",
    description: "A compact parlor acoustic with vintage charm.",
    price: "$199",
    image: "assets/images/gretsch-jim-dandy.jpg",
    type: "acoustic",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 81,
    brand: "music-man",
    brandName: "Music Man",
    name: "Music Man St. Vincent Goldie",
    description: "Distinctive ergonomics and a versatile pickup layout.",
    price: "$2,799",
    image: "assets/images/music-man-st-vincent-goldie.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 82,
    brand: "music-man",
    brandName: "Music Man",
    name: "Music Man Cutlass CT50",
    description: "A modern take on a familiar double-cut design.",
    price: "$999",
    image: "assets/images/music-man-cutlass-ct50.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 83,
    brand: "music-man",
    brandName: "Music Man",
    name: "Music Man Mariposa",
    description: "A distinctive body shape with expressive tones.",
    price: "$2,499",
    image: "assets/images/music-man-mariposa.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 84,
    brand: "music-man",
    brandName: "Music Man",
    name: "Music Man Axis",
    description: "A streamlined electric designed for precision.",
    price: "$2,499",
    image: "assets/images/music-man-axis.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 85,
    brand: "music-man",
    brandName: "Music Man",
    name: "Music Man Luke III",
    description: "A refined signature-style instrument for expressive playing.",
    price: "$2,999",
    image: "assets/images/music-man-luke-iii.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 86,
    brand: "music-man",
    brandName: "Music Man",
    name: "Music Man Silhouette Special",
    description: "Balanced feel and versatile electric tones.",
    price: "$2,399",
    image: "assets/images/music-man-silhouette-special.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 87,
    brand: "music-man",
    brandName: "Music Man",
    name: "Music Man John Petrucci Majesty",
    description: "A high-performance instrument for technical playing.",
    price: "$3,499",
    image: "assets/images/music-man-majesty.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 88,
    brand: "music-man",
    brandName: "Music Man",
    name: "Music Man StingRay Special Bass",
    description: "A powerful bass with unmistakable StingRay character.",
    price: "$2,499",
    image: "assets/images/music-man-stingray-special-bass.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 89,
    brand: "schecter",
    brandName: "Schecter",
    name: "Schecter C-1 SLS Elite",
    description: "Modern construction and articulate high-output tone.",
    price: "$1,499",
    image: "assets/images/schecter-c1-sls-elite.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 90,
    brand: "schecter",
    brandName: "Schecter",
    name: "Schecter Omen-6",
    description: "A versatile electric for rock and metal styles.",
    price: "$499",
    image: "assets/images/schecter-omen-6.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 91,
    brand: "schecter",
    brandName: "Schecter",
    name: "Schecter Hellraiser C-1",
    description: "A stage-ready guitar with a bold, powerful voice.",
    price: "$1,099",
    image: "assets/images/schecter-hellraiser-c1.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 92,
    brand: "schecter",
    brandName: "Schecter",
    name: "Schecter Nick Johnston Traditional",
    description: "Expressive single-coil tones and comfortable feel.",
    price: "$999",
    image: "assets/images/schecter-nick-johnston-traditional.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 93,
    brand: "schecter",
    brandName: "Schecter",
    name: "Schecter Sun Valley Super Shredder",
    description: "Fast playability for modern lead guitar work.",
    price: "$1,199",
    image: "assets/images/schecter-sun-valley-super-shredder.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 94,
    brand: "schecter",
    brandName: "Schecter",
    name: "Schecter Reaper-6",
    description: "A modern design with clear articulation and sustain.",
    price: "$999",
    image: "assets/images/schecter-reaper-6.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 95,
    brand: "schecter",
    brandName: "Schecter",
    name: "Schecter C-7 Deluxe",
    description: "A seven-string platform for extended-range playing.",
    price: "$499",
    image: "assets/images/schecter-c7-deluxe.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 96,
    brand: "schecter",
    brandName: "Schecter",
    name: "Schecter Stiletto Stealth Bass",
    description: "A sleek bass with a focused, punchy sound.",
    price: "$599",
    image: "assets/images/schecter-stiletto-stealth-bass.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 97,
    brand: "cort",
    brandName: "Cort",
    name: "Cort G250 SE",
    description: "A versatile electric guitar with a comfortable feel.",
    price: "$499",
    image: "assets/images/cort-g250-se.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 98,
    brand: "cort",
    brandName: "Cort",
    name: "Cort G290 FAT II",
    description: "A flexible electric with a modern feature set.",
    price: "$799",
    image: "assets/images/cort-g290-fat-ii.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 99,
    brand: "cort",
    brandName: "Cort",
    name: "Cort KX300",
    description: "A modern double-cut guitar for heavier styles.",
    price: "$599",
    image: "assets/images/cort-kx300.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 100,
    brand: "cort",
    brandName: "Cort",
    name: "Cort X100",
    description: "An accessible electric with a fast-playing feel.",
    price: "$249",
    image: "assets/images/cort-x100.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 101,
    brand: "cort",
    brandName: "Cort",
    name: "Cort CR250",
    description: "Single-cut styling with warm, classic tones.",
    price: "$499",
    image: "assets/images/cort-cr250.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 102,
    brand: "cort",
    brandName: "Cort",
    name: "Cort Earth 70",
    description: "A dependable acoustic guitar with a balanced voice.",
    price: "$299",
    image: "assets/images/cort-earth-70.jpg",
    type: "acoustic",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 103,
    brand: "cort",
    brandName: "Cort",
    name: "Cort AD810",
    description: "A straightforward acoustic for everyday playing.",
    price: "$179",
    image: "assets/images/cort-ad810.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 104,
    brand: "cort",
    brandName: "Cort",
    name: "Cort Action Bass Plus",
    description: "A comfortable and versatile electric bass.",
    price: "$299",
    image: "assets/images/cort-action-bass-plus.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 105,
    brand: "charvel",
    brandName: "Charvel",
    name: "Charvel Pro-Mod So-Cal Style 1 HH",
    description: "Fast playability and powerful humbucker tone.",
    price: "$1,199",
    image: "assets/images/charvel-socal-style1-hh.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 106,
    brand: "charvel",
    brandName: "Charvel",
    name: "Charvel Pro-Mod San Dimas Style 1 HSS",
    description: "A flexible pickup layout for many styles.",
    price: "$1,199",
    image: "assets/images/charvel-san-dimas-hss.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 107,
    brand: "charvel",
    brandName: "Charvel",
    name: "Charvel Pro-Mod DK24 HH",
    description: "Modern performance with a comfortable body shape.",
    price: "$1,399",
    image: "assets/images/charvel-dk24-hh.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 108,
    brand: "charvel",
    brandName: "Charvel",
    name: "Charvel Pro-Mod DK24 HSS",
    description: "Versatile tones and a smooth-playing neck.",
    price: "$1,399",
    image: "assets/images/charvel-dk24-hss.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 109,
    brand: "charvel",
    brandName: "Charvel",
    name: "Charvel Pro-Mod So-Cal Style 1 HSS",
    description: "Classic hot-rod styling with broad tonal range.",
    price: "$1,199",
    image: "assets/images/charvel-socal-hss.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 110,
    brand: "charvel",
    brandName: "Charvel",
    name: "Charvel MJ San Dimas Style 1",
    description: "Premium craftsmanship and high-performance feel.",
    price: "$2,499",
    image: "assets/images/charvel-mj-san-dimas.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 111,
    brand: "charvel",
    brandName: "Charvel",
    name: "Charvel Pro-Mod Relic San Dimas",
    description: "Road-worn character with modern performance.",
    price: "$1,499",
    image: "assets/images/charvel-relic-san-dimas.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 112,
    brand: "charvel",
    brandName: "Charvel",
    name: "Charvel Pro-Mod Bass",
    description: "A fast, comfortable bass for energetic playing.",
    price: "$999",
    image: "assets/images/charvel-pro-mod-bass.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 113,
    brand: "reverend",
    brandName: "Reverend",
    name: "Reverend Double Agent OG",
    description: "A distinctive blend of pickup voices and feel.",
    price: "$1,199",
    image: "assets/images/reverend-double-agent-og.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 114,
    brand: "reverend",
    brandName: "Reverend",
    name: "Reverend Dirtbike",
    description: "A bold design with a focused, punchy sound.",
    price: "$1,199",
    image: "assets/images/reverend-dirtbike.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 115,
    brand: "reverend",
    brandName: "Reverend",
    name: "Reverend Six Gun HPP",
    description: "Flexible switching and classic single-coil character.",
    price: "$1,299",
    image: "assets/images/reverend-six-gun-hpp.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 116,
    brand: "reverend",
    brandName: "Reverend",
    name: "Reverend Charger 290",
    description: "A streamlined guitar with expressive P-90 tones.",
    price: "$1,199",
    image: "assets/images/reverend-charger-290.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 117,
    brand: "reverend",
    brandName: "Reverend",
    name: "Reverend Sensei RA",
    description: "A distinctive double-cut with powerful, clear response.",
    price: "$1,399",
    image: "assets/images/reverend-sensei-ra.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 118,
    brand: "reverend",
    brandName: "Reverend",
    name: "Reverend Jetstream 390",
    description: "Three-pickup versatility with a lively feel.",
    price: "$1,299",
    image: "assets/images/reverend-jetstream-390.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 119,
    brand: "reverend",
    brandName: "Reverend",
    name: "Reverend Roundhouse",
    description: "Single-cut styling with a modern Reverend voice.",
    price: "$1,399",
    image: "assets/images/reverend-roundhouse.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 120,
    brand: "reverend",
    brandName: "Reverend",
    name: "Reverend Mercalli 5 Bass",
    description: "A modern bass with a comfortable, balanced design.",
    price: "$1,499",
    image: "assets/images/reverend-mercalli-5.jpg",
    type: "bass",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 121,
    brand: "kramer",
    brandName: "Kramer",
    name: "Kramer Pacer Vintage",
    description: "A classic hot-rodded electric guitar design.",
    price: "$999",
    image: "assets/images/kramer-pacer-vintage.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 122,
    brand: "kramer",
    brandName: "Kramer",
    name: "Kramer Baretta Special",
    description: "A straightforward rock guitar with bold character.",
    price: "$249",
    image: "assets/images/kramer-baretta-special.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 123,
    brand: "kramer",
    brandName: "Kramer",
    name: "Kramer The 84",
    description: "A modern take on a classic Kramer style.",
    price: "$899",
    image: "assets/images/kramer-the-84.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 124,
    brand: "kramer",
    brandName: "Kramer",
    name: "Kramer SM-1",
    description: "A fast-playing instrument for high-energy styles.",
    price: "$1,199",
    image: "assets/images/kramer-sm1.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 125,
    brand: "kramer",
    brandName: "Kramer",
    name: "Kramer Jersey Star",
    description: "A distinctive body shape with a powerful voice.",
    price: "$1,299",
    image: "assets/images/kramer-jersey-star.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 126,
    brand: "kramer",
    brandName: "Kramer",
    name: "Kramer Nite-V",
    description: "An angular V design made for the stage.",
    price: "$899",
    image: "assets/images/kramer-nite-v.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 127,
    brand: "kramer",
    brandName: "Kramer",
    name: "Kramer Assault 220",
    description: "Single-cut styling with a modern rock feel.",
    price: "$399",
    image: "assets/images/kramer-assault-220.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 128,
    brand: "kramer",
    brandName: "Kramer",
    name: "Kramer Focus VT-211S",
    description: "An accessible vintage-inspired electric guitar.",
    price: "$299",
    image: "assets/images/kramer-focus-vt211s.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 129,
    brand: "solar-guitars",
    brandName: "Solar Guitars",
    name: "Solar Guitars A1.6",
    description: "A modern instrument designed for precision and power.",
    price: "$1,299",
    image: "assets/images/solar-a16.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 130,
    brand: "solar-guitars",
    brandName: "Solar Guitars",
    name: "Solar Guitars A2.6",
    description: "A streamlined electric with a focused high-gain voice.",
    price: "$999",
    image: "assets/images/solar-a26.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 131,
    brand: "solar-guitars",
    brandName: "Solar Guitars",
    name: "Solar Guitars S1.6",
    description: "A sharp, modern shape with performance-oriented features.",
    price: "$1,399",
    image: "assets/images/solar-s16.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 132,
    brand: "solar-guitars",
    brandName: "Solar Guitars",
    name: "Solar Guitars V1.6",
    description: "A V-style guitar built for aggressive playing.",
    price: "$1,299",
    image: "assets/images/solar-v16.jpg",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 133,
    brand: "solar-guitars",
    brandName: "Solar Guitars",
    name: "Solar Guitars E1.6",
    description: "An ergonomic single-cut design for modern players.",
    price: "$1,299",
    image: "assets/images/solar-e16.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 134,
    brand: "solar-guitars",
    brandName: "Solar Guitars",
    name: "Solar Guitars GC1.6",
    description: "A modern double-cut with versatile performance.",
    price: "$1,199",
    image: "assets/images/solar-gc16.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 135,
    brand: "solar-guitars",
    brandName: "Solar Guitars",
    name: "Solar Guitars AB1.6BOP",
    description: "A baritone platform for extended-range tones.",
    price: "$1,399",
    image: "assets/images/solar-ab16bop.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 136,
    brand: "solar-guitars",
    brandName: "Solar Guitars",
    name: "Solar Guitars Type AB Bass",
    description: "A modern bass with a focused, powerful sound.",
    price: "$1,099",
    image: "assets/images/solar-type-ab-bass.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 137,
    brand: "rickenbacker",
    brandName: "Rickenbacker",
    name: "Rickenbacker 330",
    description: "A classic semi-hollow electric with a distinctive voice.",
    price: "$2,299",
    image: "assets/images/rickenbacker-330.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 138,
    brand: "rickenbacker",
    brandName: "Rickenbacker",
    name: "Rickenbacker 360",
    description: "Iconic styling and jangly, articulate tones.",
    price: "$2,599",
    image: "assets/images/rickenbacker-360.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 139,
    brand: "rickenbacker",
    brandName: "Rickenbacker",
    name: "Rickenbacker 620",
    description: "A compact solidbody with unmistakable character.",
    price: "$2,399",
    image: "assets/images/rickenbacker-620.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 140,
    brand: "rickenbacker",
    brandName: "Rickenbacker",
    name: "Rickenbacker 4003 Bass",
    description: "A legendary bass design with a bold, clear sound.",
    price: "$2,399",
    image: "assets/images/rickenbacker-4003.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 141,
    brand: "rickenbacker",
    brandName: "Rickenbacker",
    name: "Rickenbacker 4003S Bass",
    description: "A streamlined take on a classic Rickenbacker bass.",
    price: "$2,299",
    image: "assets/images/rickenbacker-4003s.jpg",
    type: "bass",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 142,
    brand: "rickenbacker",
    brandName: "Rickenbacker",
    name: "Rickenbacker 330/12",
    description: "A twelve-string electric with classic shimmer.",
    price: "$2,599",
    image: "assets/images/rickenbacker-330-12.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 143,
    brand: "rickenbacker",
    brandName: "Rickenbacker",
    name: "Rickenbacker 360/12",
    description: "A distinctive twelve-string with rich, chiming tone.",
    price: "$2,899",
    image: "assets/images/rickenbacker-360-12.jpg",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 144,
    brand: "rickenbacker",
    brandName: "Rickenbacker",
    name: "Rickenbacker 660",
    description: "A compact classic with a bright, articulate voice.",
    price: "$2,499",
    image: "assets/images/rickenbacker-660.jpg",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 145,
    brand: "martin",
    brandName: "Martin",
    name: "Martin D-28",
    description: "Iconic dreadnought tone with rich projection.",
    price: "$3,199",
    image: "assets/images/products/martin-1.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 146,
    brand: "martin",
    brandName: "Martin",
    name: "Martin D-18",
    description: "A balanced acoustic voice with a classic feel.",
    price: "$2,799",
    image: "assets/images/products/martin-2.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 7,
  },
  {
    id: 147,
    brand: "martin",
    brandName: "Martin",
    name: "Martin 000-15M",
    description: "Warm mahogany tone in a comfortable 000 body.",
    price: "$1,699",
    image: "assets/images/products/martin-3.jpg",
    type: "acoustic",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 148,
    brand: "martin",
    brandName: "Martin",
    name: "Martin 000-18",
    description: "Clear, articulate tone with a responsive feel.",
    price: "$2,799",
    image: "assets/images/products/martin-4.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 6,
  },
  {
    id: 149,
    brand: "martin",
    brandName: "Martin",
    name: "Martin D-10E",
    description: "A versatile solid-wood acoustic-electric guitar.",
    price: "$999",
    image: "assets/images/products/martin-5.jpg",
    type: "acoustic",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 150,
    brand: "martin",
    brandName: "Martin",
    name: "Martin 000-X2E",
    description: "Comfortable body with a versatile acoustic-electric voice.",
    price: "$699",
    image: "assets/images/products/martin-6.jpg",
    type: "acoustic",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 151,
    brand: "martin",
    brandName: "Martin",
    name: "Martin 000C Jr-10E",
    description: "Compact acoustic-electric design for easy playability.",
    price: "$599",
    image: "assets/images/products/martin-7.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 152,
    brand: "martin",
    brandName: "Martin",
    name: "Martin LX1 Little Martin",
    description: "Compact travel guitar with a surprisingly full sound.",
    price: "$399",
    image: "assets/images/products/martin-8.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 8,
  },
  {
    id: 153,
    brand: "taylor",
    brandName: "Taylor",
    name: "Taylor 214ce",
    description: "Grand Auditorium acoustic-electric with balanced tone.",
    price: "$999",
    image: "assets/images/products/taylor-1.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 154,
    brand: "taylor",
    brandName: "Taylor",
    name: "Taylor 114ce",
    description: "Versatile acoustic-electric guitar for stage and home.",
    price: "$799",
    image: "assets/images/products/taylor-2.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 7,
  },
  {
    id: 155,
    brand: "taylor",
    brandName: "Taylor",
    name: "Taylor 314ce",
    description: "A refined Grand Auditorium with rich, clear projection.",
    price: "$2,199",
    image: "assets/images/products/taylor-3.jpg",
    type: "acoustic",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 156,
    brand: "taylor",
    brandName: "Taylor",
    name: "Taylor 414ce",
    description: "Premium tonewoods and expressive acoustic response.",
    price: "$2,799",
    image: "assets/images/products/taylor-4.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 6,
  },
  {
    id: 157,
    brand: "taylor",
    brandName: "Taylor",
    name: "Taylor GS Mini",
    description: "Compact body with a full, lively sound.",
    price: "$599",
    image: "assets/images/products/taylor-5.jpg",
    type: "acoustic",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 158,
    brand: "taylor",
    brandName: "Taylor",
    name: "Taylor Academy 10",
    description: "Comfortable dreadnought designed for everyday playing.",
    price: "$699",
    image: "assets/images/products/taylor-6.jpg",
    type: "acoustic",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 159,
    brand: "taylor",
    brandName: "Taylor",
    name: "Taylor AD17e",
    description: "Grand Pacific body with a warm, round voice.",
    price: "$1,999",
    image: "assets/images/products/taylor-7.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 160,
    brand: "taylor",
    brandName: "Taylor",
    name: "Taylor Builder’s Edition 814ce",
    description: "Premium acoustic-electric with detailed, balanced tone.",
    price: "$4,499",
    image: "assets/images/products/taylor-8.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 8,
  },
  {
    id: 161,
    brand: "takamine",
    brandName: "Takamine",
    name: "Takamine GD20",
    description: "Dreadnought body with a warm cedar-top voice.",
    price: "$399",
    image: "assets/images/products/takamine-1.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 162,
    brand: "takamine",
    brandName: "Takamine",
    name: "Takamine GD30CE",
    description: "Cutaway acoustic-electric built for live performance.",
    price: "$499",
    image: "assets/images/products/takamine-2.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 7,
  },
  {
    id: 163,
    brand: "takamine",
    brandName: "Takamine",
    name: "Takamine GN93CE",
    description: "NEX body with a balanced acoustic-electric tone.",
    price: "$799",
    image: "assets/images/products/takamine-3.jpg",
    type: "acoustic",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 164,
    brand: "takamine",
    brandName: "Takamine",
    name: "Takamine EF341SC",
    description: "Stage-ready acoustic-electric with a rich, focused sound.",
    price: "$1,299",
    image: "assets/images/products/takamine-4.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 6,
  },
  {
    id: 165,
    brand: "takamine",
    brandName: "Takamine",
    name: "Takamine P3DC",
    description: "Solid-wood dreadnought with detailed projection.",
    price: "$1,499",
    image: "assets/images/products/takamine-5.jpg",
    type: "acoustic",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 166,
    brand: "takamine",
    brandName: "Takamine",
    name: "Takamine GN11MCE",
    description: "Comfortable NEX body with onboard electronics.",
    price: "$299",
    image: "assets/images/products/takamine-6.jpg",
    type: "acoustic",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 167,
    brand: "takamine",
    brandName: "Takamine",
    name: "Takamine GD51",
    description: "Classic dreadnought with a full-bodied voice.",
    price: "$599",
    image: "assets/images/products/takamine-7.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 168,
    brand: "takamine",
    brandName: "Takamine",
    name: "Takamine GC5",
    description: "Classical guitar with a warm nylon-string response.",
    price: "$399",
    image: "assets/images/products/takamine-8.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 8,
  },
  {
    id: 169,
    brand: "alvarez",
    brandName: "Alvarez",
    name: "Alvarez AD60",
    description: "Dreadnought acoustic with a balanced, resonant voice.",
    price: "$499",
    image: "assets/images/products/alvarez-1.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 170,
    brand: "alvarez",
    brandName: "Alvarez",
    name: "Alvarez AF60",
    description: "Folk-style body with clear mids and comfortable feel.",
    price: "$499",
    image: "assets/images/products/alvarez-2.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 7,
  },
  {
    id: 171,
    brand: "alvarez",
    brandName: "Alvarez",
    name: "Alvarez AG60",
    description: "Grand Auditorium body for versatile playing.",
    price: "$549",
    image: "assets/images/products/alvarez-3.jpg",
    type: "acoustic",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 172,
    brand: "alvarez",
    brandName: "Alvarez",
    name: "Alvarez MD60BG",
    description: "Bluegrass-ready dreadnought with strong projection.",
    price: "$699",
    image: "assets/images/products/alvarez-4.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 6,
  },
  {
    id: 173,
    brand: "alvarez",
    brandName: "Alvarez",
    name: "Alvarez Artist Series AF30",
    description: "Compact folk body with a warm acoustic sound.",
    price: "$299",
    image: "assets/images/products/alvarez-5.jpg",
    type: "acoustic",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 174,
    brand: "alvarez",
    brandName: "Alvarez",
    name: "Alvarez MFA66CESHB",
    description: "Acoustic-electric guitar with a comfortable cutaway body.",
    price: "$899",
    image: "assets/images/products/alvarez-6.jpg",
    type: "acoustic",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 175,
    brand: "alvarez",
    brandName: "Alvarez",
    name: "Alvarez Masterworks MD70",
    description: "Solid-wood dreadnought with rich tonal detail.",
    price: "$1,099",
    image: "assets/images/products/alvarez-7.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 176,
    brand: "alvarez",
    brandName: "Alvarez",
    name: "Alvarez AP70E",
    description: "Parlor acoustic-electric with a focused, intimate voice.",
    price: "$699",
    image: "assets/images/products/alvarez-8.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 8,
  },
  {
    id: 177,
    brand: "guild",
    brandName: "Guild",
    name: "Guild D-20",
    description: "Solid mahogany dreadnought with a warm, woody voice.",
    price: "$1,299",
    image: "assets/images/products/guild-1.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 178,
    brand: "guild",
    brandName: "Guild",
    name: "Guild D-40 Traditional",
    description: "Classic dreadnought projection and rich low end.",
    price: "$2,199",
    image: "assets/images/products/guild-2.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 7,
  },
  {
    id: 179,
    brand: "guild",
    brandName: "Guild",
    name: "Guild OM-240E",
    description: "Orchestra body acoustic-electric with balanced response.",
    price: "$499",
    image: "assets/images/products/guild-3.jpg",
    type: "acoustic",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 180,
    brand: "guild",
    brandName: "Guild",
    name: "Guild M-240E Troubadour",
    description: "Compact mahogany guitar with a warm, direct sound.",
    price: "$499",
    image: "assets/images/products/guild-4.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 6,
  },
  {
    id: 181,
    brand: "guild",
    brandName: "Guild",
    name: "Guild F-55E",
    description: "Jumbo acoustic-electric with powerful projection.",
    price: "$3,499",
    image: "assets/images/products/guild-5.jpg",
    type: "acoustic",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 182,
    brand: "guild",
    brandName: "Guild",
    name: "Guild D-260E Deluxe",
    description: "Dreadnought acoustic-electric with a full-bodied tone.",
    price: "$899",
    image: "assets/images/products/guild-6.jpg",
    type: "acoustic",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 183,
    brand: "guild",
    brandName: "Guild",
    name: "Guild F-512",
    description: "Twelve-string jumbo with shimmering acoustic texture.",
    price: "$4,499",
    image: "assets/images/products/guild-7.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 184,
    brand: "guild",
    brandName: "Guild",
    name: "Guild Jumbo Junior",
    description: "Compact jumbo design with a surprisingly big sound.",
    price: "$399",
    image: "assets/images/products/guild-8.jpg",
    type: "acoustic",
    stock: "in-stock",
    quantity: 8,
  },
  {
    id: 185,
    brand: "sire",
    brandName: "Sire",
    name: "Sire Marcus Miller V3 4-String",
    description: "Versatile active bass with a comfortable modern neck.",
    price: "$399",
    image: "assets/images/products/sire-1.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 186,
    brand: "sire",
    brandName: "Sire",
    name: "Sire Marcus Miller V5 4-String",
    description: "Vintage-inspired passive bass with a clear, punchy voice.",
    price: "$499",
    image: "assets/images/products/sire-2.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 7,
  },
  {
    id: 187,
    brand: "sire",
    brandName: "Sire",
    name: "Sire Marcus Miller V7 5-String",
    description: "Five-string bass with flexible tonal controls.",
    price: "$699",
    image: "assets/images/products/sire-3.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 188,
    brand: "sire",
    brandName: "Sire",
    name: "Sire Marcus Miller P5",
    description: "Precision-style bass with a focused, powerful tone.",
    price: "$499",
    image: "assets/images/products/sire-4.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 6,
  },
  {
    id: 189,
    brand: "sire",
    brandName: "Sire",
    name: "Sire Marcus Miller M7 5-String",
    description: "Modern multi-voice bass for a wide range of styles.",
    price: "$799",
    image: "assets/images/products/sire-5.jpg",
    type: "bass",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 190,
    brand: "sire",
    brandName: "Sire",
    name: "Sire Marcus Miller U5",
    description: "Short-scale bass with a compact, comfortable feel.",
    price: "$399",
    image: "assets/images/products/sire-6.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 191,
    brand: "sire",
    brandName: "Sire",
    name: "Sire Larry Carlton D5",
    description: "Classic-style bass with a balanced, familiar response.",
    price: "$499",
    image: "assets/images/products/sire-7.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 192,
    brand: "sire",
    brandName: "Sire",
    name: "Sire Marcus Miller V8 4-String",
    description: "Premium active bass with detailed tonal shaping.",
    price: "$899",
    image: "assets/images/products/sire-8.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 8,
  },
  {
    id: 193,
    brand: "warwick",
    brandName: "Warwick",
    name: "Warwick RockBass Corvette Basic 4",
    description: "Ergonomic bass with a punchy, defined midrange.",
    price: "$899",
    image: "assets/images/products/warwick-1.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 194,
    brand: "warwick",
    brandName: "Warwick",
    name: "Warwick RockBass Corvette Basic 5",
    description: "Five-string version with extended low-end range.",
    price: "$999",
    image: "assets/images/products/warwick-2.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 7,
  },
  {
    id: 195,
    brand: "warwick",
    brandName: "Warwick",
    name: "Warwick RockBass Streamer LX 4",
    description: "Comfortable double-cut body with a versatile voice.",
    price: "$1,099",
    image: "assets/images/products/warwick-3.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 196,
    brand: "warwick",
    brandName: "Warwick",
    name: "Warwick RockBass Streamer LX 5",
    description: "Five-string Streamer with a powerful, balanced response.",
    price: "$1,199",
    image: "assets/images/products/warwick-4.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 6,
  },
  {
    id: 197,
    brand: "warwick",
    brandName: "Warwick",
    name: "Warwick Thumb BO 4",
    description: "Distinctive body shape and focused, articulate tone.",
    price: "$2,499",
    image: "assets/images/products/warwick-5.jpg",
    type: "bass",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 198,
    brand: "warwick",
    brandName: "Warwick",
    name: "Warwick German Pro Series Corvette $$ 4",
    description: "Dual-humbucker bass with broad tonal flexibility.",
    price: "$2,199",
    image: "assets/images/products/warwick-6.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 199,
    brand: "warwick",
    brandName: "Warwick",
    name: "Warwick Streamer Stage I 4",
    description: "Premium bass with detailed dynamics and sustain.",
    price: "$4,499",
    image: "assets/images/products/warwick-7.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 200,
    brand: "warwick",
    brandName: "Warwick",
    name: "Warwick RockBass Alien Standard",
    description: "Acoustic bass with a warm, resonant unplugged voice.",
    price: "$799",
    image: "assets/images/products/warwick-8.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 8,
  },
  {
    id: 201,
    brand: "dingwall",
    brandName: "Dingwall",
    name: "Dingwall Combustion 4",
    description: "Multi-scale bass with clear articulation and tight lows.",
    price: "$2,699",
    image: "assets/images/products/dingwall-1.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 202,
    brand: "dingwall",
    brandName: "Dingwall",
    name: "Dingwall Combustion 5",
    description: "Five-string multi-scale bass with extended range.",
    price: "$2,899",
    image: "assets/images/products/dingwall-2.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 7,
  },
  {
    id: 203,
    brand: "dingwall",
    brandName: "Dingwall",
    name: "Dingwall NG-2 4",
    description: "Modern bass with powerful tone and ergonomic design.",
    price: "$2,499",
    image: "assets/images/products/dingwall-3.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 204,
    brand: "dingwall",
    brandName: "Dingwall",
    name: "Dingwall NG-2 5",
    description: "Five-string signature model with focused low B response.",
    price: "$2,699",
    image: "assets/images/products/dingwall-4.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 6,
  },
  {
    id: 205,
    brand: "dingwall",
    brandName: "Dingwall",
    name: "Dingwall D-Roc 4",
    description: "Compact modern bass with a punchy, defined voice.",
    price: "$2,799",
    image: "assets/images/products/dingwall-5.jpg",
    type: "bass",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 206,
    brand: "dingwall",
    brandName: "Dingwall",
    name: "Dingwall D-Roc 5",
    description: "Five-string D-Roc with extended low-end range.",
    price: "$2,999",
    image: "assets/images/products/dingwall-6.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 207,
    brand: "dingwall",
    brandName: "Dingwall",
    name: "Dingwall Afterburner I 5",
    description: "Premium multi-scale bass with detailed tonal response.",
    price: "$4,999",
    image: "assets/images/products/dingwall-7.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 208,
    brand: "dingwall",
    brandName: "Dingwall",
    name: "Dingwall Super P 4",
    description: "Modern P-style bass with a powerful, clear voice.",
    price: "$2,899",
    image: "assets/images/products/dingwall-8.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 8,
  },
  {
    id: 209,
    brand: "lakland",
    brandName: "Lakland",
    name: "Lakland Skyline 44-64 Custom",
    description: "Classic passive bass with articulate vintage character.",
    price: "$1,799",
    image: "assets/images/products/lakland-1.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 210,
    brand: "lakland",
    brandName: "Lakland",
    name: "Lakland Skyline 44-60",
    description: "J-style bass with a balanced, expressive sound.",
    price: "$1,699",
    image: "assets/images/products/lakland-2.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 7,
  },
  {
    id: 211,
    brand: "lakland",
    brandName: "Lakland",
    name: "Lakland Skyline 55-02 5-String",
    description: "Versatile five-string bass with active electronics.",
    price: "$2,199",
    image: "assets/images/products/lakland-3.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 212,
    brand: "lakland",
    brandName: "Lakland",
    name: "Lakland Skyline 44-02",
    description: "Modern bass with flexible pickup combinations.",
    price: "$1,999",
    image: "assets/images/products/lakland-4.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 6,
  },
  {
    id: 213,
    brand: "lakland",
    brandName: "Lakland",
    name: "Lakland USA 44-64",
    description: "Premium vintage-inspired bass with refined construction.",
    price: "$4,499",
    image: "assets/images/products/lakland-5.jpg",
    type: "bass",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 214,
    brand: "lakland",
    brandName: "Lakland",
    name: "Lakland Skyline 44-AJ",
    description: "Jazz-style bass with clear attack and comfortable feel.",
    price: "$1,899",
    image: "assets/images/products/lakland-6.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 215,
    brand: "lakland",
    brandName: "Lakland",
    name: "Lakland Skyline 55-60",
    description: "Five-string J-style bass with extended range.",
    price: "$1,899",
    image: "assets/images/products/lakland-7.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 216,
    brand: "lakland",
    brandName: "Lakland",
    name: "Lakland Hollowbody 30th Anniversary",
    description: "Distinctive semi-hollow bass with a warm, woody voice.",
    price: "$3,499",
    image: "assets/images/products/lakland-8.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 8,
  },
  {
    id: 217,
    brand: "spector",
    brandName: "Spector",
    name: "Spector Euro4 LX",
    description: "Ergonomic bass with a rich, powerful low end.",
    price: "$2,999",
    image: "assets/images/products/spector-1.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 218,
    brand: "spector",
    brandName: "Spector",
    name: "Spector Euro5 LX",
    description: "Five-string bass with articulate low-B response.",
    price: "$3,299",
    image: "assets/images/products/spector-2.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 7,
  },
  {
    id: 219,
    brand: "spector",
    brandName: "Spector",
    name: "Spector Legend 4 Standard",
    description: "Accessible bass with a balanced, modern voice.",
    price: "$699",
    image: "assets/images/products/spector-3.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 220,
    brand: "spector",
    brandName: "Spector",
    name: "Spector Legend 5 Standard",
    description: "Five-string model with comfortable playability.",
    price: "$799",
    image: "assets/images/products/spector-4.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 6,
  },
  {
    id: 221,
    brand: "spector",
    brandName: "Spector",
    name: "Spector NS Pulse II 4",
    description: "Modern bass with active electronics and clear attack.",
    price: "$1,399",
    image: "assets/images/products/spector-5.jpg",
    type: "bass",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 222,
    brand: "spector",
    brandName: "Spector",
    name: "Spector NS Pulse II 5",
    description: "Five-string bass with versatile modern tone.",
    price: "$1,599",
    image: "assets/images/products/spector-6.jpg",
    type: "bass",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 223,
    brand: "spector",
    brandName: "Spector",
    name: "Spector Performer 4",
    description: "Straightforward bass with a focused, punchy sound.",
    price: "$499",
    image: "assets/images/products/spector-7.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 224,
    brand: "spector",
    brandName: "Spector",
    name: "Spector Euro RST 4",
    description: "Premium bass with detailed response and sustain.",
    price: "$3,499",
    image: "assets/images/products/spector-8.jpg",
    type: "bass",
    stock: "in-stock",
    quantity: 8,
  },
];

const guitarBrands = [
  {
    slug: "fender",
    name: "Fender",
  },
  {
    slug: "squier",
    name: "Squier",
  },
  {
    slug: "gibson",
    name: "Gibson",
  },
  {
    slug: "epiphone",
    name: "Epiphone",
  },
  {
    slug: "ibanez",
    name: "Ibanez",
  },
  {
    slug: "yamaha",
    name: "Yamaha",
  },
  {
    slug: "prs",
    name: "PRS",
  },
  {
    slug: "esp",
    name: "ESP",
  },
  {
    slug: "jackson",
    name: "Jackson",
  },
  {
    slug: "gretsch",
    name: "Gretsch",
  },
  {
    slug: "music-man",
    name: "Music Man",
  },
  {
    slug: "schecter",
    name: "Schecter",
  },
  {
    slug: "cort",
    name: "Cort",
  },
  {
    slug: "charvel",
    name: "Charvel",
  },
  {
    slug: "reverend",
    name: "Reverend",
  },
  {
    slug: "kramer",
    name: "Kramer",
  },
  {
    slug: "solar-guitars",
    name: "Solar Guitars",
  },
  {
    slug: "rickenbacker",
    name: "Rickenbacker",
  },
  {
    slug: "martin",
    name: "Martin",
  },
  {
    slug: "taylor",
    name: "Taylor",
  },
  {
    slug: "takamine",
    name: "Takamine",
  },
  {
    slug: "alvarez",
    name: "Alvarez",
  },
  {
    slug: "guild",
    name: "Guild",
  },
  {
    slug: "sire",
    name: "Sire",
  },
  {
    slug: "warwick",
    name: "Warwick",
  },
  {
    slug: "dingwall",
    name: "Dingwall",
  },
  {
    slug: "lakland",
    name: "Lakland",
  },
  {
    slug: "spector",
    name: "Spector",
  },
];

// ==========================================
// Shop Rendering and Filters
// ==========================================
const shopContainer = document.querySelector("#shop-products-container");
const typeFilter = document.querySelector("#type-filter");
const brandFilter = document.querySelector("#brand-filter");
const stockFilter = document.querySelector("#stock-filter");
const productCount = document.querySelector("#product-count");
const noProductsMessage = document.querySelector("#no-products-message");
const clearFiltersButton = document.querySelector("#clear-filters");

function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}

function renderBrandOptions() {
  if (!brandFilter) return;
  guitarBrands.forEach((brand) => {
    const option = document.createElement("option");
    option.value = brand.slug;
    option.textContent = brand.name;
    brandFilter.appendChild(option);
  });
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.dataset.productId = product.id;
  card.dataset.type = product.type;

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.name;
  image.loading = "lazy";
  image.addEventListener(
    "error",
    () => {
      image.hidden = true;
      const fallback = card.querySelector(".image-placeholder");
      if (fallback) fallback.hidden = false;
    },
    { once: true },
  );

  const imageWrap = document.createElement("div");
  imageWrap.className = "product-image";
  const fallback = document.createElement("span");
  fallback.className = "image-placeholder";
  fallback.textContent =
    product.type === "bass"
      ? "BASS GUITAR"
      : product.type === "acoustic"
        ? "ACOUSTIC GUITAR"
        : "ELECTRIC GUITAR";
  fallback.hidden = true;
  imageWrap.append(image, fallback);

  const info = document.createElement("div");
  info.className = "product-info";
  info.innerHTML = `<h3 class="product-name">${escapeHTML(product.name)}</h3>
    <p class="product-description">${escapeHTML(product.description)}</p>
    <p class="product-price">${escapeHTML(product.price)}</p>`;

  const stock = document.createElement("p");
  stock.className = `product-stock ${product.stock}`;
  const dot = document.createElement("span");
  dot.className = "stock-dot";
  stock.appendChild(dot);
  stock.appendChild(
    document.createTextNode(
      product.stock === "in-stock"
        ? "In Stock"
        : product.stock === "low-stock"
          ? "Limited Stock"
          : "Out of Stock",
    ),
  );
  if (product.quantity > 0 && product.stock !== "out-of-stock") {
    const quantity = document.createElement("span");
    quantity.className = "stock-quantity";
    quantity.textContent = `${product.quantity} available`;
    stock.appendChild(quantity);
  }
  info.appendChild(stock);

  const actions = document.createElement("div");
  actions.className = "product-actions";
  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "add-to-cart";
  addButton.textContent = "Add to Cart";
  addButton.disabled = product.stock === "out-of-stock";
  const detailsLink = document.createElement("a");
  detailsLink.className = "view-details";
  detailsLink.href = `product-detail.html?id=${product.id}`;
  detailsLink.textContent = "View Details";
  actions.append(addButton, detailsLink);

  card.append(imageWrap, info, actions);
  return card;
}

function renderShopProducts() {
  if (!shopContainer) return;
  shopContainer.innerHTML = "";
  guitarBrands.forEach((brand) => {
    const brandProducts = guitarProducts.filter(
      (product) => product.brand === brand.slug,
    );
    const section = document.createElement("section");
    section.className = "brand-section";
    section.id = `brand-${brand.slug}`;
    const heading = document.createElement("h2");
    heading.textContent = `${brand.name} Collection`;
    const grid = document.createElement("div");
    grid.className = "products-grid";
    brandProducts.forEach((product) =>
      grid.appendChild(createProductCard(product)),
    );
    section.append(heading, grid);
    shopContainer.appendChild(section);
  });
}

function filterProducts() {
  if (!shopContainer || !typeFilter || !brandFilter || !stockFilter) return;
  const selectedType = typeFilter.value;
  const selectedBrand = brandFilter.value;
  const selectedStock = stockFilter.value;
  let visibleCount = 0;

  shopContainer.querySelectorAll(".brand-section").forEach((section) => {
    let visibleInSection = 0;
    section.querySelectorAll(".product-card").forEach((card) => {
      const product = guitarProducts.find(
        (item) => String(item.id) === card.dataset.productId,
      );
      const matchesType =
        selectedType === "all" || product.type === selectedType;
      const matchesBrand =
        selectedBrand === "all" || product.brand === selectedBrand;
      const matchesStock =
        selectedStock === "all" || product.stock === selectedStock;
      const isVisible = matchesType && matchesBrand && matchesStock;
      card.hidden = !isVisible;
      if (isVisible) {
        visibleInSection++;
        visibleCount++;
      }
    });
    section.hidden = visibleInSection === 0;
  });

  if (productCount)
    productCount.textContent = `Showing ${visibleCount} of ${guitarProducts.length} products`;
  if (noProductsMessage) noProductsMessage.hidden = visibleCount !== 0;
}

if (shopContainer && typeFilter && brandFilter && stockFilter) {
  renderBrandOptions();
  renderShopProducts();

  // Read the requested guitar type from homepage category links.
  const requestedType = new URLSearchParams(window.location.search).get("type");
  if (["electric", "acoustic", "bass"].includes(requestedType)) {
    typeFilter.value = requestedType;
  }

  typeFilter.addEventListener("change", filterProducts);
  brandFilter.addEventListener("change", filterProducts);
  stockFilter.addEventListener("change", filterProducts);
  clearFiltersButton?.addEventListener("click", () => {
    typeFilter.value = "all";
    brandFilter.value = "all";
    stockFilter.value = "all";
    filterProducts();
  });

  filterProducts();

  // Open a selected brand section when the URL contains a brand hash.
  if (window.location.hash.startsWith("#brand-")) {
    requestAnimationFrame(() =>
      document
        .querySelector(window.location.hash)
        ?.scrollIntoView({ behavior: "smooth" }),
    );
  }
}

// ==========================================
// Product Details Page
// ==========================================
const productDetailContainer = document.querySelector(
  "#product-detail-content",
);

if (productDetailContainer) {
  const requestedProductId = new URLSearchParams(window.location.search).get(
    "id",
  );
  const selectedProduct = guitarProducts.find(
    (product) => String(product.id) === String(requestedProductId),
  );

  if (!selectedProduct) {
    productDetailContainer.innerHTML = `
      <div class="product-not-found">
        <h1>Product Not Found</h1>
        <p>We couldn't find this guitar. Please return to the shop.</p>
        <a class="view-details" href="shop.html">Explore the Shop</a>
      </div>`;
  } else {
    const stockLabel =
      selectedProduct.stock === "in-stock"
        ? "In Stock"
        : selectedProduct.stock === "low-stock"
          ? "Limited Stock"
          : "Out of Stock";

    productDetailContainer.innerHTML = `
      <div class="detail-image-wrap">
        <img class="detail-product-image" src="${escapeHTML(selectedProduct.image)}"
          alt="${escapeHTML(selectedProduct.name)}" />
        <span class="detail-image-placeholder" hidden>${escapeHTML(selectedProduct.type.toUpperCase())} GUITAR</span>
      </div>
      <div class="detail-product-info">
        <p class="detail-brand">${escapeHTML(selectedProduct.brandName)}</p>
        <h1>${escapeHTML(selectedProduct.name)}</h1>
        <p class="detail-description">${escapeHTML(selectedProduct.description)}</p>
        <p class="detail-price">${escapeHTML(selectedProduct.price)}</p>
        <p class="product-stock ${selectedProduct.stock}">
          <span class="stock-dot"></span>${stockLabel}
          ${selectedProduct.quantity > 0 ? `<span class="stock-quantity">${selectedProduct.quantity} available</span>` : ""}
        </p>
        <p class="detail-type">Category: ${escapeHTML(selectedProduct.type.charAt(0).toUpperCase() + selectedProduct.type.slice(1))} Guitar</p>
        <button type="button" class="add-to-cart detail-add-button"
          data-product-id="${selectedProduct.id}" ${selectedProduct.stock === "out-of-stock" ? "disabled" : ""}>
          Add to Cart
        </button>
      </div>`;

    const detailImage = productDetailContainer.querySelector(
      ".detail-product-image",
    );
    detailImage.addEventListener(
      "error",
      () => {
        detailImage.hidden = true;
        productDetailContainer.querySelector(
          ".detail-image-placeholder",
        ).hidden = false;
      },
      { once: true },
    );

    const detailAddButton =
      productDetailContainer.querySelector(".detail-add-button");
    detailAddButton.addEventListener("click", () => {
      const existingProduct = cartItems.find(
        (item) => String(item.id) === String(selectedProduct.id),
      );
      if (existingProduct) {
        existingProduct.quantity = (Number(existingProduct.quantity) || 1) + 1;
      } else {
        cartItems.push({
          id: String(selectedProduct.id),
          name: selectedProduct.name,
          price: selectedProduct.price,
          quantity: 1,
        });
      }
      saveCart();
      detailAddButton.textContent = "Added to Cart";
      window.setTimeout(() => {
        detailAddButton.textContent = "Add to Cart";
      }, 1200);
    });
  }
}
