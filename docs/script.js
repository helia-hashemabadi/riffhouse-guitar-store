// ==========================================
// 1. Utility Helpers
// ==========================================

function parsePrice(priceString) {
  return Number(String(priceString).replace(/[$,]/g, "")) || 0;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[character];
  });
}

function formatPrice(amount) {
  return `$${Number(amount).toLocaleString("en-US")}`;
}

function getStockLabel(stockStatus) {
  if (stockStatus === "in-stock") return "In Stock";
  if (stockStatus === "low-stock") return "Limited Stock";
  return "Out of Stock";
}

// ==========================================
// 2. Global Navigation & Header
// ==========================================

const menuToggle = document.querySelector(".menu-toggle");
const mainNavigation = document.querySelector("#main-navigation");
const header = document.querySelector("header");

function closeMobileMenu() {
  if (!menuToggle || !mainNavigation) return;

  mainNavigation.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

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
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      mainNavigation.classList.contains("is-open")
    ) {
      closeMobileMenu();
    }
  });
}

if (header) {
  window.addEventListener("scroll", () => {
    header.classList.toggle("is-scrolled", window.scrollY > 50);
  });
}

// ==========================================
// 3. Product Catalogue Data
// ==========================================

const guitarProducts = [
  {
    id: 1,
    brand: "fender",
    brandName: "Fender",
    name: "Fender Player Stratocaster",
    description: "Versatile tone with a timeless design.",
    price: "$799",
    image: "assets/images/fender/fender-player-stratocaster.webp",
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
    image: "assets/images/fender/fender-player-telecaster.webp",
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
    image: "assets/images/fender/fender-player-jazzmaster.webp",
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
    image: "assets/images/fender/fender-player-mustang.webp",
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
    image: "assets/images/fender/fender-american-stratocaster.webp",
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
    image: "assets/images/fender/fender-american-telecaster.webp",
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
    image: "assets/images/fender/fender-vintera-stratocaster.webp",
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
    image: "assets/images/fender/fender-60s-acoustic.webp",
    type: "acoustic",
    stock: "in-stock",
    quantity: 4,
  },

  {
    id: 9,
    brand: "gibson",
    brandName: "Gibson",
    name: "Gibson Les Paul Standard 50s",
    description: "Rich sustain and iconic rock sound.",
    price: "$2,799",
    image: "assets/images/gibson/gibson-les-paul-standard-50s.webp",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 10,
    brand: "gibson",
    brandName: "Gibson",
    name: "Gibson SG Standard",
    description: "Lightweight body with powerful rock character.",
    price: "$1,799",
    image: "assets/images/gibson/gibson-sg-standard.webp",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 11,
    brand: "gibson",
    brandName: "Gibson",
    name: "Gibson ES-335",
    description: "Classic semi-hollow design with warm, versatile tones.",
    price: "$3,499",
    image: "assets/images/gibson/gibson-es-335.webp",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 12,
    brand: "gibson",
    brandName: "Gibson",
    name: "Gibson Les Paul Studio",
    description: "Classic Les Paul performance with a clean design.",
    price: "$1,599",
    image: "assets/images/gibson/gibson-les-paul-studio.webp",
    type: "electric",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 13,
    brand: "gibson",
    brandName: "Gibson",
    name: "Gibson J-45 Standard",
    description: "Iconic acoustic guitar with a rich, balanced voice.",
    price: "$2,999",
    image: "assets/images/gibson/gibson-j-45-standard.webp",
    type: "acoustic",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 14,
    brand: "gibson",
    brandName: "Gibson",
    name: "Gibson Les Paul Custom",
    description: "Elegant appointments and a commanding sound.",
    price: "$4,999",
    image: "assets/images/gibson/gibson-les-paul-custom.webp",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 15,
    brand: "gibson",
    brandName: "Gibson",
    name: "Gibson Explorer",
    description: "Bold body shape and powerful electric tone.",
    price: "$1,999",
    image: "assets/images/gibson/gibson-explorer.webp",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 16,
    brand: "gibson",
    brandName: "Gibson",
    name: "Gibson Flying V",
    description: "A striking classic built for high-energy performance.",
    price: "$1,999",
    image: "assets/images/gibson/gibson-flying-v.webp",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },

  {
    id: 17,
    brand: "epiphone",
    brandName: "Epiphone",
    name: "Epiphone Les Paul Standard 60s",
    description: "Classic Les Paul looks and versatile humbucker tone.",
    price: "$699",
    image: "assets/images/epiphone/epiphone-les-paul-standard-60s.webp",
    type: "electric",
    stock: "in-stock",
    quantity: 6,
  },
  {
    id: 18,
    brand: "epiphone",
    brandName: "Epiphone",
    name: "Epiphone SG Standard",
    description: "A lightweight classic with punchy rock sound.",
    price: "$599",
    image: "assets/images/epiphone/epiphone-sg-standard.webp",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 19,
    brand: "epiphone",
    brandName: "Epiphone",
    name: "Epiphone Casino",
    description: "A fully hollow electric with bright, open character.",
    price: "$699",
    image: "assets/images/epiphone/epiphone-casino.webp",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 20,
    brand: "epiphone",
    brandName: "Epiphone",
    name: "Epiphone ES-335",
    description: "A versatile semi-hollow guitar for many styles.",
    price: "$599",
    image: "assets/images/epiphone/epiphone-es-335.webp",
    type: "electric",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 21,
    brand: "epiphone",
    brandName: "Epiphone",
    name: "Epiphone Les Paul Special",
    description: "Straightforward design with bold P-90 character.",
    price: "$449",
    image: "assets/images/epiphone/epiphone-les-paul-special.webp",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 22,
    brand: "epiphone",
    brandName: "Epiphone",
    name: "Epiphone Hummingbird",
    description: "A square-shoulder acoustic with a full voice.",
    price: "$899",
    image: "assets/images/epiphone/epiphone-hummingbird.webp",
    type: "acoustic",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 23,
    brand: "epiphone",
    brandName: "Epiphone",
    name: "Epiphone Inspired by Gibson J-45",
    description: "Warm acoustic sound for stage and studio.",
    price: "$799",
    image: "assets/images/epiphone/epiphone-inspired-by-gibson-j-45.webp",
    type: "acoustic",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 24,
    brand: "epiphone",
    brandName: "Epiphone",
    name: "Epiphone Flying V",
    description: "A bold electric design with strong stage presence.",
    price: "$699",
    image: "assets/images/epiphone/epiphone-flying-v.webp",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },

  {
    id: 25,
    brand: "ibanez",
    brandName: "Ibanez",
    name: "Ibanez RG550 Genesis Collection",
    description: "Built for speed, precision and shredding.",
    price: "$999",
    image: "assets/images/ibanez/ibanez-rg550-genesis-collection.webp",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 26,
    brand: "ibanez",
    brandName: "Ibanez",
    name: "Ibanez AZES40",
    description: "Modern versatility and comfortable playability.",
    price: "$349",
    image: "assets/images/ibanez/ibanez-azes40.webp",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 27,
    brand: "ibanez",
    brandName: "Ibanez",
    name: "Ibanez GRG121DX",
    description: "A powerful and affordable guitar for rock players.",
    price: "$229",
    image: "assets/images/ibanez/ibanez-grg121dx.webp",
    type: "electric",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 28,
    brand: "ibanez",
    brandName: "Ibanez",
    name: "Ibanez Artcore AS73",
    description: "Semi-hollow construction with warm, expressive tones.",
    price: "$599",
    image: "assets/images/ibanez/ibanez-artcore-as73.webp",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 29,
    brand: "ibanez",
    brandName: "Ibanez",
    name: "Ibanez RG652AHM",
    description: "Fast playability and focused high-output tone.",
    price: "$1,699",
    image: "assets/images/ibanez/ibanez-rg652ahm.webp",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 30,
    brand: "ibanez",
    brandName: "Ibanez",
    name: "Ibanez S series S521",
    description: "A slim, lightweight body for agile playing.",
    price: "$499",
    image: "assets/images/ibanez/ibanez-s-series-s521.webp",
    type: "electric",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 31,
    brand: "ibanez",
    brandName: "Ibanez",
    name: "Ibanez Artwood AW54",
    description: "Natural acoustic tone with a warm mahogany body.",
    price: "$299",
    image: "assets/images/ibanez/ibanez-artwood-aw54.webp",
    type: "acoustic",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 32,
    brand: "ibanez",
    brandName: "Ibanez",
    name: "Ibanez SR300E Bass",
    description: "Comfortable bass design with flexible electronics.",
    price: "$399",
    image: "assets/images/ibanez/ibanez-sr300e-bass.webp",
    type: "bass",
    stock: "out-of-stock",
    quantity: 0,
  },

  {
    id: 33,
    brand: "yamaha",
    brandName: "Yamaha",
    name: "Yamaha FG800",
    description: "Warm acoustic tone for everyday playing.",
    price: "$229",
    image: "assets/images/yamaha/yamaha-fg800.webp",
    type: "acoustic",
    stock: "in-stock",
    quantity: 10,
  },
  {
    id: 34,
    brand: "yamaha",
    brandName: "Yamaha",
    name: "Yamaha F310",
    description: "A reliable acoustic guitar for beginners.",
    price: "$199",
    image: "assets/images/yamaha/yamaha-f310.webp",
    type: "acoustic",
    stock: "in-stock",
    quantity: 6,
  },
  {
    id: 35,
    brand: "yamaha",
    brandName: "Yamaha",
    name: "Yamaha FS800",
    description: "Compact body with a clear and balanced acoustic tone.",
    price: "$249",
    image: "assets/images/yamaha/yamaha-fs800.webp",
    type: "acoustic",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 36,
    brand: "yamaha",
    brandName: "Yamaha",
    name: "Yamaha APX600",
    description: "Slim-body acoustic-electric guitar for live performance.",
    price: "$349",
    image: "assets/images/yamaha/yamaha-apx600.webp",
    type: "acoustic",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 37,
    brand: "yamaha",
    brandName: "Yamaha",
    name: "Yamaha Pacifica 112V",
    description: "Versatile electric guitar with excellent value.",
    price: "$329",
    image: "assets/images/yamaha/yamaha-pacifica-112v.webp",
    type: "electric",
    stock: "in-stock",
    quantity: 7,
  },
  {
    id: 38,
    brand: "yamaha",
    brandName: "Yamaha",
    name: "Yamaha Revstar Element RSE20",
    description: "Distinctive styling and versatile electric tones.",
    price: "$499",
    image: "assets/images/yamaha/yamaha-revstar-element-rse20.webp",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 39,
    brand: "yamaha",
    brandName: "Yamaha",
    name: "Yamaha FGX800C",
    description: "A cutaway acoustic-electric with stage-ready features.",
    price: "$399",
    image: "assets/images/yamaha/yamaha-fgx800c.webp",
    type: "acoustic",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 40,
    brand: "yamaha",
    brandName: "Yamaha",
    name: "Yamaha TRBX304 Bass",
    description: "A comfortable bass with flexible tone controls.",
    price: "$399",
    image: "assets/images/yamaha/yamaha-trbx304-bass.webp",
    type: "bass",
    stock: "out-of-stock",
    quantity: 0,
  },

  {
    id: 41,
    brand: "prs",
    brandName: "PRS",
    name: "PRS SE Custom 24",
    description: "A versatile guitar with a wide range of tones.",
    price: "$899",
    image: "assets/images/prs/prs-se-custom-24.webp",
    type: "electric",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 42,
    brand: "prs",
    brandName: "PRS",
    name: "PRS SE McCarty 594",
    description: "Vintage-inspired feel with modern reliability.",
    price: "$999",
    image: "assets/images/prs/prs-se-mccarty-594.webp",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 43,
    brand: "prs",
    brandName: "PRS",
    name: "PRS SE CE 24 Standard Satin",
    description: "A lively bolt-on design with clear articulation.",
    price: "$599",
    image: "assets/images/prs/prs-se-ce-24-standard-satin.webp",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 44,
    brand: "prs",
    brandName: "PRS",
    name: "PRS SE Silver Sky",
    description: "A modern take on a classic single-coil platform.",
    price: "$849",
    image: "assets/images/prs/prs-se-silver-sky.webp",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 45,
    brand: "prs",
    brandName: "PRS",
    name: "PRS SE Paul's Guitar",
    description: "Flexible switching and a distinctive PRS voice.",
    price: "$999",
    image: "assets/images/prs/prs-se-paul's-guitar.webp",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 46,
    brand: "prs",
    brandName: "PRS",
    name: "PRS SE Hollowbody Standard",
    description: "Resonant hollowbody character and smooth response.",
    price: "$1,199",
    image: "assets/images/prs/prs-se-hollowbody-standard.webp",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 47,
    brand: "prs",
    brandName: "PRS",
    name: "PRS S2 Custom 24",
    description: "A refined instrument for stage and studio.",
    price: "$1,699",
    image: "assets/images/prs/prs-s2-custom-24.webp",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 48,
    brand: "prs",
    brandName: "PRS",
    name: "PRS SE P20E",
    description: "A compact parlor acoustic with a warm voice.",
    price: "$599",
    image: "assets/images/prs/prs-se-p20e.webp",
    type: "acoustic",
    stock: "low-stock",
    quantity: 1,
  },

  {
    id: 49,
    brand: "gretsch",
    brandName: "Gretsch",
    name: "Gretsch G2622 Streamliner Center Block",
    description: "A lively center-block semi-hollow guitar.",
    price: "$599",
    image: "assets/images/gretsch/gretsch-g2622-streamliner-center-block.webp",
    type: "electric",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 50,
    brand: "gretsch",
    brandName: "Gretsch",
    name: "Gretsch G5420T Electromatic Hollow Body",
    description: "Classic hollowbody character and unmistakable style.",
    price: "$899",
    image: "assets/images/gretsch/gretsch-g5420t-electromatic-hollow-body.webp",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 51,
    brand: "gretsch",
    brandName: "Gretsch",
    name: "Gretsch G5220 Electromatic Jet",
    description: "A solidbody design with punchy, articulate tone.",
    price: "$599",
    image: "assets/images/gretsch/gretsch-g5220-electromatic-jet.webp",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 52,
    brand: "gretsch",
    brandName: "Gretsch",
    name: "Gretsch G5230T Electromatic Jet",
    description: "Classic Jet styling with a Bigsby-style vibrato.",
    price: "$699",
    image: "assets/images/gretsch/gretsch-g5230t-electromatic-jet.webp",
    type: "electric",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 53,
    brand: "gretsch",
    brandName: "Gretsch",
    name: "Gretsch G2215-P90 Streamliner Junior Jet",
    description: "Compact body and expressive P-90 sound.",
    price: "$399",
    image:
      "assets/images/gretsch/gretsch-g2215-p90-streamliner-junior-jet.webp",
    type: "electric",
    stock: "in-stock",
    quantity: 4,
  },
  {
    id: 54,
    brand: "gretsch",
    brandName: "Gretsch",
    name: "Gretsch G5655T Electromatic Center Block Jr",
    description: "Compact center-block design for stage use.",
    price: "$899",
    image:
      "assets/images/gretsch/gretsch-g5655t-electromatic-center-block-jr.webp",
    type: "electric",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 55,
    brand: "gretsch",
    brandName: "Gretsch",
    name: "Gretsch G6136T White Falcon",
    description: "A striking hollowbody with a rich, open voice.",
    price: "$3,999",
    image: "assets/images/gretsch/gretsch-g6136t-white-falcon.webp",
    type: "electric",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 56,
    brand: "gretsch",
    brandName: "Gretsch",
    name: "Gretsch G9500 Jim Dandy",
    description: "A compact parlor acoustic with vintage charm.",
    price: "$199",
    image: "assets/images/gretsch/gretsch-g9500-jim-dandy.webp",
    type: "acoustic",
    stock: "low-stock",
    quantity: 2,
  },

  {
    id: 57,
    brand: "taylor",
    brandName: "Taylor",
    name: "Taylor 214ce",
    description: "Grand Auditorium acoustic-electric with balanced tone.",
    price: "$999",
    image: "assets/images/taylor/taylor-214ce.webp",
    type: "acoustic",
    stock: "in-stock",
    quantity: 5,
  },
  {
    id: 58,
    brand: "taylor",
    brandName: "Taylor",
    name: "Taylor 114ce",
    description: "Versatile acoustic-electric guitar for stage and home.",
    price: "$799",
    image: "assets/images/taylor/taylor-114ce.webp",
    type: "acoustic",
    stock: "in-stock",
    quantity: 7,
  },
  {
    id: 59,
    brand: "taylor",
    brandName: "Taylor",
    name: "Taylor 314ce",
    description: "A refined Grand Auditorium with rich, clear projection.",
    price: "$2,199",
    image: "assets/images/taylor/taylor-314ce.webp",
    type: "acoustic",
    stock: "low-stock",
    quantity: 2,
  },
  {
    id: 60,
    brand: "taylor",
    brandName: "Taylor",
    name: "Taylor 414ce",
    description: "Premium tonewoods and expressive acoustic response.",
    price: "$2,799",
    image: "assets/images/taylor/taylor-414ce.webp",
    type: "acoustic",
    stock: "in-stock",
    quantity: 6,
  },
  {
    id: 61,
    brand: "taylor",
    brandName: "Taylor",
    name: "Taylor GS Mini",
    description: "Compact body with a full, lively sound.",
    price: "$599",
    image: "assets/images/taylor/taylor-gs-mini.webp",
    type: "acoustic",
    stock: "out-of-stock",
    quantity: 0,
  },
  {
    id: 62,
    brand: "taylor",
    brandName: "Taylor",
    name: "Taylor Academy 10",
    description: "Comfortable dreadnought designed for everyday playing.",
    price: "$699",
    image: "assets/images/taylor/taylor-academy-10.webp",
    type: "acoustic",
    stock: "low-stock",
    quantity: 1,
  },
  {
    id: 63,
    brand: "taylor",
    brandName: "Taylor",
    name: "Taylor AD17e",
    description: "Grand Pacific body with a warm, round voice.",
    price: "$1,999",
    image: "assets/images/taylor/taylor-ad17e.webp",
    type: "acoustic",
    stock: "in-stock",
    quantity: 3,
  },
  {
    id: 64,
    brand: "taylor",
    brandName: "Taylor",
    name: "Taylor Builder’s Edition 814ce",
    description: "Premium acoustic-electric with detailed, balanced tone.",
    price: "$4,499",
    image: "assets/images/taylor/taylor-builders-edition-814ce.webp",
    type: "acoustic",
    stock: "in-stock",
    quantity: 8,
  },
];

const guitarBrands = [
  { slug: "fender", name: "Fender" },
  { slug: "gibson", name: "Gibson" },
  { slug: "epiphone", name: "Epiphone" },
  { slug: "ibanez", name: "Ibanez" },
  { slug: "yamaha", name: "Yamaha" },
  { slug: "prs", name: "PRS" },
  { slug: "gretsch", name: "Gretsch" },
  { slug: "taylor", name: "Taylor" },
];

// ==========================================
// 3.1 Product Stock API
// ==========================================

const PRODUCTS_API_URL = "http://127.0.0.1:8000/api/products/";

// Fetch the latest stock quantities from Django.
async function syncProductStock() {
  try {
    const response = await fetch(PRODUCTS_API_URL);

    if (!response.ok) {
      throw new Error("Unable to fetch product stock.");
    }

    const apiProducts = await response.json();

    if (!Array.isArray(apiProducts)) {
      throw new Error("The products API did not return an array.");
    }

    const stockById = new Map(
      apiProducts.map((product) => [Number(product.id), Number(product.stock)]),
    );

    guitarProducts.forEach((product) => {
      const currentStock = stockById.get(Number(product.id));

      if (currentStock === undefined || !Number.isFinite(currentStock)) {
        product.quantity = 0;
        product.stock = "out-of-stock";
        return;
      }

      product.quantity = Math.max(0, currentStock);

      if (product.quantity === 0) {
        product.stock = "out-of-stock";
      } else if (product.quantity <= 2) {
        product.stock = "low-stock";
      } else {
        product.stock = "in-stock";
      }
    });

    console.log("Product stock successfully synchronized.");
  } catch (error) {
    console.error("Product stock synchronization failed:", error);
  }
}

// Start synchronizing stock as soon as the script loads.
const productStockReady = syncProductStock();

function findProductById(productId) {
  return guitarProducts.find((item) => String(item.id) === String(productId));
}

// ==========================================
// 4. Shared Shopping Cart
// ==========================================

const cartCount = document.querySelector("#cart-count");
const cartItemsContainer = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");

let cartItems = [];

try {
  cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
  if (!Array.isArray(cartItems)) cartItems = [];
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

  const totalUnits = cartItems.reduce(
    (sum, item) => sum + (Number(item.quantity) || 1),
    0,
  );

  cartCount.textContent = totalUnits;
}

function calculateCartTotal(items = cartItems) {
  return items.reduce(
    (sum, item) => sum + parsePrice(item.price) * (Number(item.quantity) || 1),
    0,
  );
}

function addToCartById(productId) {
  const product = findProductById(productId);

  if (!product || product.stock === "out-of-stock" || product.quantity <= 0) {
    return false;
  }

  const existingItem = cartItems.find(
    (item) => String(item.id) === String(product.id),
  );

  if (existingItem) {
    const currentQty = Number(existingItem.quantity) || 1;

    if (currentQty >= product.quantity) {
      return false;
    }

    existingItem.quantity = currentQty + 1;
  } else {
    cartItems.push({
      id: String(product.id),
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  }

  saveCart();
  return true;
}

function showButtonFeedback(button, tempText, duration = 1200) {
  const originalText = button.dataset.originalText || button.textContent;
  button.dataset.originalText = originalText;
  button.textContent = tempText;

  window.setTimeout(() => {
    button.textContent = originalText;
  }, duration);
}

// Wait for Django stock data before checking whether an item can be added.
document.addEventListener("click", async (event) => {
  const button = event.target.closest(".add-to-cart");
  if (!button) return;

  const productId =
    button.dataset.productId ||
    button.closest(".product-card")?.dataset.productId;

  if (!productId) return;

  await productStockReady;

  const product = findProductById(productId);

  if (!product || product.quantity <= 0) {
    button.disabled = true;
    showButtonFeedback(button, "Out of Stock");
    return;
  }

  button.disabled = false;

  const added = addToCartById(productId);

  if (added) {
    showButtonFeedback(button, "Added to Cart");
  } else {
    showButtonFeedback(button, "Max Stock Reached");
  }
});

function displayCartItems() {
  if (!cartItemsContainer || !cartTotal) return;

  cartItemsContainer.innerHTML = "";

  if (cartItems.length === 0) {
    cartItemsContainer.innerHTML =
      '<p class="empty-cart-message">Your cart is empty.</p>';
    cartTotal.textContent = "$0";
    return;
  }

  cartItems.forEach((item, index) => {
    const catalogProduct = findProductById(item.id);
    const maxStock = catalogProduct ? catalogProduct.quantity : 0;
    const currentQty = Number(item.quantity) || 1;

    const row = document.createElement("div");
    row.className = "cart-item";

    const info = document.createElement("div");
    info.className = "cart-product-info";
    info.innerHTML = `
      <h3>${escapeHTML(item.name)}</h3>
      <p>Price: ${escapeHTML(item.price)}</p>
      ${
        catalogProduct && maxStock < currentQty
          ? `<p class="cart-stock-warning">Only ${maxStock} available. Please adjust the quantity.</p>`
          : ""
      }
    `;

    const controls = document.createElement("div");
    controls.className = "quantity-controls";

    const decreaseBtn = document.createElement("button");
    decreaseBtn.type = "button";
    decreaseBtn.className = "quantity-btn";
    decreaseBtn.textContent = "−";
    decreaseBtn.setAttribute("aria-label", `Decrease ${item.name} quantity`);

    const qtyDisplay = document.createElement("span");
    qtyDisplay.textContent = currentQty;

    const increaseBtn = document.createElement("button");
    increaseBtn.type = "button";
    increaseBtn.className = "quantity-btn";
    increaseBtn.textContent = "+";
    increaseBtn.setAttribute("aria-label", `Increase ${item.name} quantity`);
    increaseBtn.disabled = currentQty >= maxStock;

    decreaseBtn.addEventListener("click", () => {
      const nextQty = currentQty - 1;

      if (nextQty <= 0) {
        cartItems.splice(index, 1);
      } else {
        item.quantity = nextQty;
      }

      saveCart();
    });

    increaseBtn.addEventListener("click", async () => {
      await productStockReady;

      const latestProduct = findProductById(item.id);
      const latestMaxStock = latestProduct ? latestProduct.quantity : 0;
      const latestQty = Number(item.quantity) || 1;

      if (latestQty >= latestMaxStock) return;

      item.quantity = latestQty + 1;
      saveCart();
    });

    controls.append(decreaseBtn, qtyDisplay, increaseBtn);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-item";
    removeBtn.textContent = "Remove";

    removeBtn.addEventListener("click", () => {
      cartItems.splice(index, 1);
      saveCart();
    });

    row.append(info, controls, removeBtn);
    cartItemsContainer.appendChild(row);
  });

  cartTotal.textContent = formatPrice(calculateCartTotal());
}

updateCartCount();
displayCartItems();

// ==========================================
// 5. Homepage Sliders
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

const featuredGrid = document.querySelector(
  "#featured-products .products-grid",
);
const featuredPrev = document.querySelector(".featured-prev");
const featuredNext = document.querySelector(".featured-next");

if (featuredGrid && featuredPrev && featuredNext) {
  const getScrollAmount = () => Math.max(featuredGrid.clientWidth * 0.8, 240);

  featuredNext.addEventListener("click", () => {
    featuredGrid.scrollBy({ left: getScrollAmount(), behavior: "smooth" });
  });

  featuredPrev.addEventListener("click", () => {
    featuredGrid.scrollBy({ left: -getScrollAmount(), behavior: "smooth" });
  });
}

// ==========================================
// 6. Shop Page Rendering & Filters
// ==========================================

const shopContainer = document.querySelector("#shop-products-container");
const typeFilter = document.querySelector("#type-filter");
const brandFilter = document.querySelector("#brand-filter");
const stockFilter = document.querySelector("#stock-filter");
const sortFilter = document.querySelector("#sort-filter");
const productSearch = document.querySelector("#product-search");
const minPriceFilter = document.querySelector("#min-price-filter");
const maxPriceFilter = document.querySelector("#max-price-filter");
const minPriceValue = document.querySelector("#min-price-value");
const maxPriceValue = document.querySelector("#max-price-value");
const priceRangeProgress = document.querySelector("#price-range-progress");
const productCount = document.querySelector("#product-count");
const noProductsMessage = document.querySelector("#no-products-message");
const clearFiltersButton = document.querySelector("#clear-filters");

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

  const imageWrap = document.createElement("div");
  imageWrap.className = "product-image";

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.name;
  image.loading = "lazy";

  const fallback = document.createElement("span");
  fallback.className = "image-placeholder";
  fallback.textContent = `${product.type.toUpperCase()} GUITAR`;
  fallback.hidden = true;

  image.addEventListener(
    "error",
    () => {
      image.hidden = true;
      fallback.hidden = false;
    },
    { once: true },
  );

  imageWrap.append(image, fallback);

  const info = document.createElement("div");
  info.className = "product-info";
  info.innerHTML = `
    <h3 class="product-name">${escapeHTML(product.name)}</h3>
    <p class="product-description">${escapeHTML(product.description)}</p>
    <p class="product-price">${escapeHTML(product.price)}</p>
  `;

  const stock = document.createElement("p");
  stock.className = `product-stock ${product.stock}`;

  const dot = document.createElement("span");
  dot.className = "stock-dot";
  stock.append(dot, document.createTextNode(getStockLabel(product.stock)));

  if (product.quantity > 0 && product.stock !== "out-of-stock") {
    const qty = document.createElement("span");
    qty.className = "stock-quantity";
    qty.textContent = `${product.quantity} available`;
    stock.appendChild(qty);
  }

  info.appendChild(stock);

  const actions = document.createElement("div");
  actions.className = "product-actions";

  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "add-to-cart";
  addButton.dataset.productId = product.id;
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

    brandProducts.forEach((product) => {
      grid.appendChild(createProductCard(product));
    });

    section.append(heading, grid);
    shopContainer.appendChild(section);
  });
}

function filterProducts() {
  if (!shopContainer || !typeFilter || !brandFilter || !stockFilter) return;

  const selectedType = typeFilter.value;
  const selectedBrand = brandFilter.value;
  const selectedStock = stockFilter.value;
  const selectedSort = sortFilter?.value || "default";
  const searchTerm = productSearch?.value.trim().toLowerCase() || "";

  const minPrice =
    minPriceFilter?.value.trim() === "" ? null : Number(minPriceFilter.value);
  const maxPrice =
    maxPriceFilter?.value.trim() === "" ? null : Number(maxPriceFilter.value);

  const matchesFilters = (product) => {
    const searchable =
      `${product.name} ${product.brandName} ${product.type} ${product.description}`.toLowerCase();
    const price = parsePrice(product.price);

    return (
      (selectedType === "all" || product.type === selectedType) &&
      (selectedBrand === "all" || product.brand === selectedBrand) &&
      (selectedStock === "all" || product.stock === selectedStock) &&
      (minPrice === null || price >= minPrice) &&
      (maxPrice === null || price <= maxPrice) &&
      searchable.includes(searchTerm)
    );
  };

  const matchingProducts = guitarProducts.filter(matchesFilters);
  const visibleCount = matchingProducts.length;

  if (selectedSort !== "default") {
    shopContainer.querySelectorAll(".brand-section").forEach((section) => {
      if (!section.classList.contains("sorted-products-section")) {
        section.hidden = true;
      }
    });

    let sortedSection = shopContainer.querySelector(".sorted-products-section");

    if (!sortedSection) {
      sortedSection = document.createElement("section");
      sortedSection.className = "brand-section sorted-products-section";
      sortedSection.append(document.createElement("h2"));

      const grid = document.createElement("div");
      grid.className = "products-grid";
      sortedSection.append(grid);
      shopContainer.appendChild(sortedSection);
    }

    const heading = sortedSection.querySelector("h2");
    if (heading) {
      const selectedBrandName = guitarBrands.find(
        (brand) => brand.slug === selectedBrand,
      )?.name;

      heading.textContent = selectedBrandName
        ? `${selectedBrandName} Collection`
        : "All Guitars";
    }

    const sortedProducts = [...matchingProducts].sort((a, b) => {
      if (selectedSort === "price-low-high") {
        return parsePrice(a.price) - parsePrice(b.price);
      }

      if (selectedSort === "price-high-low") {
        return parsePrice(b.price) - parsePrice(a.price);
      }

      if (selectedSort === "name-a-z") {
        return a.name.localeCompare(b.name);
      }

      return guitarProducts.indexOf(a) - guitarProducts.indexOf(b);
    });

    const sortedGrid = sortedSection.querySelector(".products-grid");

    if (sortedGrid) {
      sortedGrid.innerHTML = "";
      sortedProducts.forEach((product) => {
        sortedGrid.appendChild(createProductCard(product));
      });
    }

    sortedSection.hidden = visibleCount === 0;
  } else {
    shopContainer.querySelector(".sorted-products-section")?.remove();

    shopContainer.querySelectorAll(".brand-section").forEach((section) => {
      const brandSlug = section.id.replace("brand-", "");
      let visibleInSection = 0;

      section.querySelectorAll(".product-card").forEach((card) => {
        const product = findProductById(card.dataset.productId);
        const isVisible =
          product && product.brand === brandSlug
            ? matchesFilters(product)
            : false;

        card.hidden = !isVisible;
        if (isVisible) visibleInSection++;
      });

      section.hidden = visibleInSection === 0;
    });
  }

  if (productCount) {
    productCount.textContent = `Showing ${visibleCount} of ${guitarProducts.length} products`;
  }

  if (noProductsMessage) {
    noProductsMessage.hidden = visibleCount !== 0;
  }
}

let highestProductPrice = Math.max(
  ...guitarProducts.map((product) => parsePrice(product.price)),
);

function updatePriceRangeUI() {
  if (!minPriceFilter || !maxPriceFilter) return;

  const minimum = Number(minPriceFilter.value);
  const maximum = Number(maxPriceFilter.value);
  const range = highestProductPrice || 1;

  const startPercent = (minimum / range) * 100;
  const endPercent = (maximum / range) * 100;

  if (minPriceValue) minPriceValue.textContent = formatPrice(minimum);
  if (maxPriceValue) maxPriceValue.textContent = formatPrice(maximum);

  if (priceRangeProgress) {
    priceRangeProgress.style.left = `${startPercent}%`;
    priceRangeProgress.style.right = `${100 - endPercent}%`;
  }

  minPriceFilter.style.zIndex = minimum >= highestProductPrice ? "3" : "2";
  maxPriceFilter.style.zIndex = maximum <= 0 ? "3" : "2";
}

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

if (shopContainer && typeFilter && brandFilter && stockFilter) {
  renderBrandOptions();
  renderShopProducts();

  if (minPriceFilter && maxPriceFilter) {
    minPriceFilter.max = highestProductPrice;
    maxPriceFilter.max = highestProductPrice;
    minPriceFilter.value = 0;
    maxPriceFilter.value = highestProductPrice;
  }

  updatePriceRangeUI();

  const requestedType = new URLSearchParams(window.location.search).get("type");

  if (["electric", "acoustic", "bass"].includes(requestedType)) {
    typeFilter.value = requestedType;
  }

  typeFilter.addEventListener("change", filterProducts);
  brandFilter.addEventListener("change", filterProducts);
  stockFilter.addEventListener("change", filterProducts);
  sortFilter?.addEventListener("change", filterProducts);
  productSearch?.addEventListener("input", filterProducts);

  minPriceFilter?.addEventListener("input", () =>
    handlePriceRangeChange(minPriceFilter),
  );

  maxPriceFilter?.addEventListener("input", () =>
    handlePriceRangeChange(maxPriceFilter),
  );

  clearFiltersButton?.addEventListener("click", () => {
    typeFilter.value = "all";
    brandFilter.value = "all";
    stockFilter.value = "all";

    if (sortFilter) sortFilter.value = "default";
    if (productSearch) productSearch.value = "";
    if (minPriceFilter) minPriceFilter.value = 0;
    if (maxPriceFilter) maxPriceFilter.value = highestProductPrice;

    updatePriceRangeUI();
    filterProducts();
  });

  filterProducts();

  if (window.location.hash.startsWith("#brand-")) {
    requestAnimationFrame(() => {
      document
        .querySelector(window.location.hash)
        ?.scrollIntoView({ behavior: "smooth" });
    });
  }
}

// ==========================================
// 7. Product Details Page
// ==========================================

const productDetailContainer = document.querySelector(
  "#product-detail-content",
);

if (productDetailContainer) {
  const requestedId = new URLSearchParams(window.location.search).get("id");
  const product = findProductById(requestedId);

  if (!product) {
    productDetailContainer.innerHTML = `
      <div class="product-not-found">
        <h1>Product Not Found</h1>
        <p>We couldn't find this guitar. Please return to the shop.</p>
        <a class="view-details" href="shop.html">Explore the Shop</a>
      </div>
    `;
  } else {
    const stockLabel = getStockLabel(product.stock);
    const categoryName =
      product.type.charAt(0).toUpperCase() + product.type.slice(1);

    productDetailContainer.innerHTML = `
      <div class="detail-image-wrap">
        <img
          class="detail-product-image"
          src="${escapeHTML(product.image)}"
          alt="${escapeHTML(product.name)}"
        />
        <span class="detail-image-placeholder" hidden>
          ${escapeHTML(product.type.toUpperCase())} GUITAR
        </span>
      </div>

      <div class="detail-product-info">
        <p class="detail-brand">${escapeHTML(product.brandName)}</p>
        <h1>${escapeHTML(product.name)}</h1>
        <p class="detail-description">${escapeHTML(product.description)}</p>
        <p class="detail-price">${escapeHTML(product.price)}</p>

        <p class="product-stock ${product.stock}">
          <span class="stock-dot"></span>
          ${stockLabel}
          ${
            product.quantity > 0
              ? `<span class="stock-quantity">${product.quantity} available</span>`
              : ""
          }
        </p>

        <p class="detail-type">Category: ${escapeHTML(categoryName)} Guitar</p>

        <button
          type="button"
          class="add-to-cart detail-add-button"
          data-product-id="${product.id}"
          ${product.stock === "out-of-stock" ? "disabled" : ""}
        >
          Add to Cart
        </button>
      </div>
    `;

    const detailImage = productDetailContainer.querySelector(
      ".detail-product-image",
    );

    detailImage?.addEventListener(
      "error",
      () => {
        detailImage.hidden = true;

        const placeholder = productDetailContainer.querySelector(
          ".detail-image-placeholder",
        );

        if (placeholder) placeholder.hidden = false;
      },
      { once: true },
    );
  }
}

// ==========================================
// 8. Checkout Page
// ==========================================

const checkoutForm = document.querySelector("#checkout-form");
const checkoutItemsContainer = document.querySelector("#checkout-items");
const checkoutSubtotal = document.querySelector("#checkout-subtotal");
const checkoutTotal = document.querySelector("#checkout-total");

const ORDER_API_URL = "http://127.0.0.1:8000/api/orders/";

function renderCheckoutSummary() {
  if (!checkoutItemsContainer || !checkoutSubtotal || !checkoutTotal) return;

  checkoutItemsContainer.innerHTML = "";

  if (cartItems.length === 0) {
    checkoutItemsContainer.innerHTML =
      '<p class="checkout-loading-message">Your cart is empty.</p>';

    checkoutSubtotal.textContent = "$0";
    checkoutTotal.textContent = "$0";
    return;
  }

  cartItems.forEach((item) => {
    const qty = Number(item.quantity) || 1;
    const itemTotal = parsePrice(item.price) * qty;

    const row = document.createElement("div");
    row.className = "checkout-item";

    row.innerHTML = `
      <div>
        <h3>${escapeHTML(item.name)}</h3>
        <p>Qty: ${qty}</p>
      </div>
      <strong>${formatPrice(itemTotal)}</strong>
    `;

    checkoutItemsContainer.appendChild(row);
  });

  const totalFormatted = formatPrice(calculateCartTotal());

  checkoutSubtotal.textContent = totalFormatted;
  checkoutTotal.textContent = totalFormatted;
}

if (checkoutForm) {
  renderCheckoutSummary();

  checkoutForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Wait for the latest stock values before attempting checkout.
    await productStockReady;

    if (cartItems.length === 0) {
      alert("Your cart is empty. Please add a guitar before placing an order.");
      return;
    }

    const submitButton = checkoutForm.querySelector('button[type="submit"]');

    if (submitButton?.disabled) return;

    const originalButtonText = submitButton?.textContent;

    try {
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Processing...";
      }

      // Check the cart against the latest stock before sending the order.
      const unavailableItems = cartItems.filter((item) => {
        const product = findProductById(item.id);
        return (
          !product ||
          product.quantity < (Number(item.quantity) || 1) ||
          product.quantity <= 0
        );
      });

      if (unavailableItems.length > 0) {
        throw new Error(
          "Some products in your cart no longer have enough stock. Please return to your cart and adjust the quantities.",
        );
      }

      const orderPayload = {
        customer_name:
          document.querySelector("#customer-name")?.value.trim() || "",
        email: document.querySelector("#customer-email")?.value.trim() || "",
        phone: document.querySelector("#customer-phone")?.value.trim() || "",
        city: document.querySelector("#customer-city")?.value.trim() || "",
        address:
          document.querySelector("#customer-address")?.value.trim() || "",
        notes: document.querySelector("#order-notes")?.value.trim() || "",
        items: cartItems.map((item) => ({
          product_id: Number(item.id),
          quantity: Number(item.quantity),
        })),
      };

      const response = await fetch(ORDER_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderPayload),
      });

      const responseData = await response.json();

      if (!response.ok) {
        const errorMessage =
          typeof responseData === "object"
            ? Object.entries(responseData)
                .map(([field, messages]) => {
                  const message = Array.isArray(messages)
                    ? messages.join(" ")
                    : String(messages);

                  return `${field}: ${message}`;
                })
                .join("\n")
            : "Unable to place your order.";

        throw new Error(errorMessage);
      }

      const orderData = {
        orderNumber: responseData.order_number,
        name: responseData.customer_name,
        email: responseData.email,
        phone: responseData.phone,
        city: responseData.city,
        address: responseData.address,
        notes: responseData.notes,
        total: responseData.total_amount,
        items: [...cartItems],
      };

      localStorage.setItem("lastOrder", JSON.stringify(orderData));

      cartItems = [];
      saveCart();

      window.location.href = "order-confirmation.html";
    } catch (error) {
      console.error("Order submission failed:", error);

      alert(error.message || "Something went wrong. Please try again.");

      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
      }
    }
  });
}

// ==========================================
// 9. Order Confirmation Page
// ==========================================

const confirmationOrderNumber = document.querySelector(
  "#confirmation-order-number",
);

const ORDER_DETAIL_API_URL = "http://127.0.0.1:8000/api/orders/";

function setConfirmationText(selector, value) {
  const element = document.querySelector(selector);

  if (element) {
    element.textContent = value || "—";
  }
}

function renderConfirmationItems(items) {
  const confirmationItems = document.querySelector("#confirmation-items");

  if (!confirmationItems) return;

  confirmationItems.innerHTML = "";

  if (!Array.isArray(items) || items.length === 0) {
    confirmationItems.textContent = "No products found.";
    return;
  }

  items.forEach((item) => {
    const quantity = Number(item.quantity) || 1;
    const unitPrice = Number(item.unit_price) || 0;
    const itemTotal = unitPrice * quantity;

    const row = document.createElement("div");
    row.className = "confirmation-item";

    row.innerHTML = `
      <span>
        ${escapeHTML(item.product_name)} × ${quantity}
      </span>
      <strong>${formatPrice(itemTotal)}</strong>
    `;

    confirmationItems.appendChild(row);
  });
}

async function loadOrderConfirmation() {
  let lastOrder = null;

  try {
    lastOrder = JSON.parse(localStorage.getItem("lastOrder"));
  } catch (error) {
    console.error("Could not read the saved order:", error);
  }

  if (!lastOrder || !lastOrder.orderNumber) {
    setConfirmationText("#confirmation-order-number", "Order not found");
    return;
  }

  try {
    const response = await fetch(
      `${ORDER_DETAIL_API_URL}${encodeURIComponent(lastOrder.orderNumber)}/`,
    );

    if (!response.ok) {
      throw new Error("Could not retrieve your order details.");
    }

    const order = await response.json();

    setConfirmationText("#confirmation-order-number", order.order_number);
    setConfirmationText("#confirmation-name", order.customer_name);
    setConfirmationText("#confirmation-email", order.email);
    setConfirmationText("#confirmation-phone", order.phone);
    setConfirmationText("#confirmation-city", order.city);
    setConfirmationText("#confirmation-address", order.address);
    setConfirmationText(
      "#confirmation-total",
      formatPrice(Number(order.total_amount)),
    );

    renderConfirmationItems(order.items);
  } catch (error) {
    console.error("Order confirmation error:", error);

    setConfirmationText("#confirmation-order-number", "Unable to load order");

    alert("We could not load your order details. Please refresh the page.");
  }
}

if (confirmationOrderNumber) {
  loadOrderConfirmation();
}

// ==========================================
// 10. Refresh UI After Stock Synchronization
// ==========================================

productStockReady.then(() => {
  // Refresh the cart after the latest stock has been received.
  updateCartCount();
  displayCartItems();

  // Rebuild shop cards using the current stock values, then reapply filters.
  if (shopContainer) {
    renderShopProducts();
    filterProducts();
  }

  // Update the product details stock label and Add to Cart button.
  if (productDetailContainer) {
    const requestedId = new URLSearchParams(window.location.search).get("id");
    const product = findProductById(requestedId);

    const stockElement = productDetailContainer.querySelector(".product-stock");
    const addButton =
      productDetailContainer.querySelector(".detail-add-button");

    if (product && stockElement) {
      stockElement.className = `product-stock ${product.stock}`;
      stockElement.innerHTML = `
        <span class="stock-dot"></span>
        ${getStockLabel(product.stock)}
        ${
          product.quantity > 0
            ? `<span class="stock-quantity">${product.quantity} available</span>`
            : ""
        }
      `;
    }

    if (product && addButton) {
      addButton.disabled = product.quantity <= 0;
    }
  }

  // Update any static homepage product buttons as well.
  document.querySelectorAll(".add-to-cart").forEach((button) => {
    const productId =
      button.dataset.productId ||
      button.closest(".product-card")?.dataset.productId;

    const product = findProductById(productId);

    if (product) {
      button.disabled = product.quantity <= 0;
    }
  });
});
