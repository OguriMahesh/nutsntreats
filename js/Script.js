// ============================================
// NUTSNTREAT - COMPLETE JAVASCRIPT
// ============================================

// ============================================
// 1. DYNAMIC TITLE COMPONENT
// ============================================
const titles = [
    "NutsNTreat:Snack Strong, Live Long!",
    "NutsNTreat:Go Nuts. Stay Fit.",
    "NutsNTreat:Smart Snacks for Smart Kids",
    "NutsNTreat:Healthy Starts with a Handful."
];
let titleIndex = 0;

setInterval(() => {
    document.title = titles[titleIndex];
    titleIndex = (titleIndex + 1) % titles.length;
}, 2000);

// ============================================
// 2. PRELOADER
// ============================================
const preloader = document.querySelector(".preloader");
window.addEventListener("load", () => {
    setTimeout(() => {
        preloader.classList.add("remove");
    }, 3000);
});

// ============================================
// 3. SIDEBAR TOGGLE
// ============================================
const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".close-btn");
const sidebar = document.querySelector(".sidebar");

// Show sidebar
if (menuBtn) {
    menuBtn.addEventListener("click", (e) => {
        e.preventDefault();
        sidebar.style.display = "flex";
        sidebar.classList.add('active');
    });
}

// Hide sidebar
if (closeBtn) {
    closeBtn.addEventListener("click", (e) => {
        e.preventDefault();
        sidebar.style.display = "none";
        sidebar.classList.remove('active');
    });
}

// Close sidebar when clicking outside
document.addEventListener('click', (e) => {
    if (sidebar && sidebar.style.display === "flex") {
        if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
            sidebar.style.display = "none";
            sidebar.classList.remove('active');
        }
    }
});

// ============================================
// 4. CART FUNCTIONALITY
// ============================================

// Product data
const products = [
    { id: 1, name: "Cashew Nuts", price: 599, weight: "250g", image: "assets/img/cashewnuts.png" },
    { id: 2, name: "Premium Almonds", price: 499, weight: "250g", image: "https://images.unsplash.com/photo-1602948750761-97ea79ee42ec?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8RHJ5JTIwZnJ1aXRzfGVufDB8fDB8fHww" },
    { id: 3, name: "Golden Raisins", price: 299, weight: "250g", image: "assets/img/raisins.png" },
    { id: 4, name: "Pistachios", price: 699, weight: "250g", image: "assets/img/pistachios.png" },
    { id: 5, name: "Walnuts", price: 549, weight: "250g", image: "assets/img/walnuts.png" },
    { id: 6, name: "Mixed Dry Fruits", price: 799, weight: "500g", image: "assets/img/mixed.png" }
];

// Get cart from localStorage
function getCart() {
    const cart = localStorage.getItem('nutsNTreatCart');
    return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('nutsNTreatCart', JSON.stringify(cart));
    updateCartBadge();
}

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            weight: product.weight,
            image: product.image,
            quantity: 1
        });
    }

    saveCart(cart);
    showToast(`${product.name} added to cart! 🎉`);
}

// Update cart badge in navbar
function updateCartBadge() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Update all cart links
    const cartLinks = document.querySelectorAll('a[href="cart.html"]');
    cartLinks.forEach(link => {
        if (totalItems > 0) {
            link.innerHTML = `🛒 Cart <span class="cart-badge">${totalItems}</span>`;
        } else {
            link.innerHTML = '🛒 Cart';
        }
    });
}

// Show toast notification
function showToast(message) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) {
        existingToast.remove();
    }

    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
        <span class="toast-icon">✓</span>
        <span class="toast-message">${message}</span>
    `;
    
    document.body.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 100);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============================================
// 5. INITIALIZE ON PAGE LOAD
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Update cart badge on load
    updateCartBadge();

    // Add click handlers to all "Add to Cart" buttons
    const addToCartButtons = document.querySelectorAll('.product-card .btn');
    addToCartButtons.forEach((button, index) => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            addToCart(index + 1); // Product IDs start from 1
        });
    });

    // Special combo "Add to Cart" button
    const comboButton = document.querySelector('.btn-combo');
    if (comboButton) {
        comboButton.addEventListener('click', function(e) {
            e.preventDefault();
            // Add all combo items
            [1, 2, 3, 4].forEach(id => addToCart(id));
            showToast('Family Health Combo Pack added to cart! 🎉');
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== "#") {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    // Close sidebar if open
                    if (sidebar && sidebar.style.display === "flex") {
                        sidebar.style.display = "none";
                        sidebar.classList.remove('active');
                    }
                }
            }
        });
    });
});

// ============================================
// 6. SEARCH FUNCTIONALITY (OPTIONAL)
// ============================================
const searchBox = document.querySelector('.search-box');
if (searchBox) {
    searchBox.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const productCards = document.querySelectorAll('.product-card');
        
        productCards.forEach(card => {
            const productName = card.querySelector('h3').textContent.toLowerCase();
            if (productName.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}