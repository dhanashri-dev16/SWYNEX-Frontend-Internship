// ===================================
// 1. MOBILE NAVIGATION
// ===================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {

navLinks.classList.toggle("active");

});

document.querySelectorAll(".nav-links a").forEach(function(link) {

link.addEventListener("click", function() {

    navLinks.classList.remove("active");

});

});

// ===================================
// 2. TOAST NOTIFICATION
// ===================================

const toast = document.getElementById("toast");

let toastTimer;

function showToast(message) {

toast.textContent = message;

toast.classList.add("show");

clearTimeout(toastTimer);

toastTimer = setTimeout(function() {

    toast.classList.remove("show");

}, 2500);

}

// ===================================
// 3. SHOPPING BAG
// ===================================

let cartCount = 0;

const cartDisplay = document.getElementById("cartCount");

document.querySelectorAll(".add-btn").forEach(function(button) {

button.addEventListener("click", function() {

    cartCount++;

    cartDisplay.textContent = cartCount;

    showToast("✓ Product added to your shopping bag!");

});

});

// ===================================
// 4. WISHLIST
// ===================================

document.querySelectorAll(".wishlist").forEach(function(button) {

button.addEventListener("click", function() {

    button.classList.toggle("liked");

    if (button.classList.contains("liked")) {

        button.textContent = "♥";

        showToast("Added to your wishlist!");

    } else {

        button.textContent = "♡";

        showToast("Removed from your wishlist.");

    }

});

});

// ===================================
// 5. CATEGORY FILTER
// ===================================

const filterButtons = document.querySelectorAll(".filter-btn");

const products = document.querySelectorAll(".product-card");

const searchInput = document.getElementById("searchInput");

const noResults = document.getElementById("noResults");

let selectedCategory = "all";

filterButtons.forEach(function(button) {

button.addEventListener("click", function() {

    selectedCategory = button.dataset.filter;

    filterButtons.forEach(function(btn) {

        btn.classList.remove("active");

    });

    button.classList.add("active");

    filterProducts();

});

});

// Category cards

document.querySelectorAll(".category-card").forEach(function(button) {

button.addEventListener("click", function() {

    selectedCategory = button.dataset.filter;

    filterButtons.forEach(function(btn) {

        btn.classList.toggle(
            "active",
            btn.dataset.filter === selectedCategory
        );

    });

    filterProducts();

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

});

});

// ===================================
// 6. PRODUCT SEARCH
// ===================================

searchInput.addEventListener("input", filterProducts);

function filterProducts() {

const searchText = searchInput.value.toLowerCase().trim();

let visibleProducts = 0;

products.forEach(function(product) {

    const name = product.querySelector("h3").textContent.toLowerCase();

    const category = product.dataset.category;

    const matchesSearch = name.includes(searchText);

    const matchesCategory =
        selectedCategory === "all" ||
        category === selectedCategory;

    if (matchesSearch && matchesCategory) {

        product.classList.remove("hide");

        visibleProducts++;

    } else {

        product.classList.add("hide");

    }

});

noResults.style.display =
    visibleProducts === 0 ? "block" : "none";

}

// ===================================
// 7. NEWSLETTER SUBSCRIPTION
// ===================================

const newsletterForm = document.getElementById("newsletterForm");

const emailInput = document.getElementById("emailInput");

const newsletterMessage = document.getElementById("newsletterMessage");

newsletterForm.addEventListener("submit", function(event) {

event.preventDefault();

if (!emailInput.checkValidity()) {

    emailInput.reportValidity();

    return;

}

newsletterMessage.textContent =
    "Thank you! Your subscription demo was successful.";

newsletterMessage.style.color = "#287a42";

newsletterForm.reset();

});

// ===================================
// 8. WELCOME MESSAGE
// ===================================

console.log("Welcome to StyleHub Fashion Store!");

console.log("Explore fashion. Express yourself.");