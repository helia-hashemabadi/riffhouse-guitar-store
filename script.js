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
