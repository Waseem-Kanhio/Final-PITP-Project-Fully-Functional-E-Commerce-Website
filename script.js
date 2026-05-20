// script.js - Main JavaScript for all pages

// ============ PRODUCT DATA REFERENCE ============
// products array is loaded from products-data.js

// ============ CART FUNCTIONS ============

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('amazonCart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('amazonCart');
    return savedCart ? JSON.parse(savedCart) : [];
}

// Get cart item count
function getCartItemCount() {
    const cart = loadCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Update cart count display
function updateCartCount() {
    const count = getCartItemCount();
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(el => {
        if (el) el.textContent = count;
    });
}

// Add item to cart
function addToCart(productId, quantity = 1) {
    let cart = loadCart();
    const existingItem = cart.find(item => item.id === parseInt(productId));
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        const product = getProductById(productId);
        if (product) {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }
    }
    
    saveCart(cart);
    updateCartCount();
    return cart;
}

// Add to cart with notification
function addToCartAndNotify(productId) {
    const product = getProductById(productId);
    if (product) {
        addToCart(productId);
        showNotification(`${product.name} added to cart!`);
    }
}

// Remove item from cart
function removeFromCart(productId) {
    let cart = loadCart();
    cart = cart.filter(item => item.id !== parseInt(productId));
    saveCart(cart);
    updateCartCount();
    return cart;
}

// Update quantity
function updateQuantity(productId, newQuantity) {
    let cart = loadCart();
    const item = cart.find(item => item.id === parseInt(productId));
    
    if (item) {
        if (newQuantity <= 0) {
            cart = cart.filter(i => i.id !== parseInt(productId));
        } else {
            item.quantity = newQuantity;
        }
    }
    
    saveCart(cart);
    updateCartCount();
    return cart;
}

// Update quantity and refresh display
function updateQuantityAndDisplay(productId, newQuantity) {
    updateQuantity(productId, newQuantity);
    displayCartItems();
}

// Remove from cart and refresh display
function removeFromCartAndDisplay(productId) {
    removeFromCart(productId);
    displayCartItems();
    showNotification('Item removed from cart');
}

// Get cart total
function getCartTotal(cart) {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Get product by ID
function getProductById(id) {
    if (typeof products !== 'undefined') {
        return products.find(product => product.id === parseInt(id));
    }
    return null;
}

// Show notification
function showNotification(message) {
    let notification = document.getElementById('notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'notification';
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background-color: #4CAF50;
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
        `;
        document.body.appendChild(notification);
    }
    
    notification.textContent = message;
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// ============ SEARCH FUNCTIONALITY ============

// Perform search across products
function performSearch(searchTerm) {
    if (!searchTerm || searchTerm.trim() === '') {
        showNotification('Please enter a search term');
        return false;
    }
    
    const term = searchTerm.toLowerCase();
    const matchingProducts = products.filter(product => 
        product.name.toLowerCase().includes(term) || 
        product.category.toLowerCase().includes(term)
    );
    
    if (matchingProducts.length > 0) {
        sessionStorage.setItem('searchResults', JSON.stringify(matchingProducts));
        sessionStorage.setItem('searchTerm', searchTerm);
        window.location.href = 'products.html?search=' + encodeURIComponent(searchTerm);
        return true;
    } else {
        showNotification(`No products found for "${searchTerm}"`);
        return false;
    }
}

// ============ NAVBAR FUNCTIONALITY ============

// Setup all navbar buttons
function setupNavbarButtons() {
    
    // 1. AMAZON LOGO - Go to Homepage
    const logo = document.querySelector('.nav_logo');
    if (logo) {
        logo.style.cursor = 'pointer';
        logo.addEventListener('click', function() {
            window.location.href = 'index.html';
        });
    }
    
    // 2. SIGN IN button - Show cart summary or go to cart
    const signInBtn = document.querySelector('.signin');
    if (signInBtn) {
        signInBtn.style.cursor = 'pointer';
        signInBtn.addEventListener('click', function() {
            const cart = loadCart();
            if (cart.length > 0) {
                if (confirm('You have items in your cart! Go to checkout?')) {
                    window.location.href = 'cart.html';
                }
            } else {
                showNotification('Sign in to track your orders. Add items to cart first!');
            }
        });
    }
    
    // 3. RETURNS & ORDERS - Show cart items or go to cart
    const returnsBtn = document.querySelector('.return-order');
    if (returnsBtn) {
        returnsBtn.style.cursor = 'pointer';
        returnsBtn.addEventListener('click', function() {
            const cart = loadCart();
            if (cart.length > 0) {
                window.location.href = 'cart.html';
            } else {
                showNotification('No orders yet. Start shopping!');
            }
        });
    }
    
    // 4. CART - Already has link, but ensure it works
    const cartDiv = document.querySelector('.cart');
    if (cartDiv && !cartDiv.closest('a')) {
        cartDiv.style.cursor = 'pointer';
        cartDiv.addEventListener('click', function() {
            window.location.href = 'cart.html';
        });
    }
    
    // 5. TODAY'S DEALS - Go to products page
    const dealsBtn = document.querySelector('.deals');
    if (dealsBtn) {
        dealsBtn.style.cursor = 'pointer';
        dealsBtn.addEventListener('click', function() {
            window.location.href = 'products.html';
        });
    }
    
    // 6. ALL button (hamburger menu) - Scroll to products
    const allBtn = document.querySelector('.iconall');
    if (allBtn) {
        allBtn.style.cursor = 'pointer';
        allBtn.addEventListener('click', function() {
            if (window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname === '') {
                document.querySelector('.shop')?.scrollIntoView({ behavior: 'smooth' });
            } else {
                window.location.href = 'index.html';
            }
        });
    }
    
    // 7. DELIVER TO - Show location message
    const deliverBtn = document.querySelector('.nav-addres');
    if (deliverBtn) {
        deliverBtn.style.cursor = 'pointer';
        deliverBtn.addEventListener('click', function() {
            showNotification('Delivery location: Pakistan. Change address feature coming soon!');
        });
    }
    
    // 8. LANGUAGE SELECTOR
    const languageSelect = document.querySelector('.selectlanguage');
    if (languageSelect) {
        languageSelect.addEventListener('change', function() {
            showNotification('Language set to ' + this.value);
        });
    }
    
    // 9. PANEL OPTIONS (Gift Cards, Sell, Registry, Prime Video, Customer Service)
    const panelOptions = document.querySelectorAll('.options p');
    panelOptions.forEach(option => {
        option.style.cursor = 'pointer';
        option.addEventListener('click', function() {
            const text = this.innerText.trim();
            
            switch(text) {
                case 'Home':
                    window.location.href = 'index.html';
                    break;
                case 'Products':
                    window.location.href = 'products.html';
                    break;
                case 'Cart':
                    window.location.href = 'cart.html';
                    break;
                case "Today's Deals":
                    window.location.href = 'products.html';
                    break;
                case 'Gift Cards':
                    showNotification('Gift Cards available! Check our products page.');
                    break;
                case 'Sell':
                    showNotification('Sell on Amazon - Contact our support team.');
                    break;
                case 'Registry':
                    showNotification('Wedding & Gift Registry coming soon!');
                    break;
                case 'Prime Video':
                    window.open('https://www.primevideo.com', '_blank');
                    break;
                case 'Customer Service':
                    showNotification('Contact us at: support@amazonclone.com');
                    break;
                default:
                    showNotification(`${text} section coming soon!`);
            }
        });
    });
    
    // 10. SEARCH FUNCTIONALITY
    const searchIcon = document.querySelector('.searchicon');
    const searchInput = document.querySelector('.navsearch .search-input');
    
    if (searchIcon && searchInput) {
        searchIcon.style.cursor = 'pointer';
        searchIcon.addEventListener('click', function() {
            if (searchInput.value.trim()) {
                performSearch(searchInput.value);
            } else {
                showNotification('Please enter something to search');
            }
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && this.value.trim()) {
                performSearch(this.value);
            }
        });
    }
}

// ============ HOMEPAGE FUNCTIONS ============

function initHomePage() {
    // Homepage already has buttons, just ensure cart count updates
    updateCartCount();
}

// ============ PRODUCTS PAGE FUNCTIONS ============

function initProductsPage() {
    displayProducts(products);
    setupFilters();
    checkSearchQuery();
    updateCartCount();
}

function displayProducts(productsToShow) {
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return;
    
    if (productsToShow.length === 0) {
        productGrid.innerHTML = '<div class="no-products">No products found. Try a different category.</div>';
        return;
    }
    
    productGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image" 
                 onerror="this.src='game.jpg'">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-price">$${product.price}</p>
            <p class="product-category">${product.category}</p>
            <button class="add-to-cart-btn" onclick="addToCartAndNotify(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join('');
}

function setupFilters() {
    const categoryFilter = document.getElementById('category-filter');
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }
    
    if (priceRange && priceValue) {
        priceRange.addEventListener('input', function() {
            priceValue.textContent = this.value;
            applyFilters();
        });
    }
}

function applyFilters() {
    const category = document.getElementById('category-filter')?.value || 'all';
    const maxPrice = parseInt(document.getElementById('price-range')?.value || 500);
    
    let filtered = [...products];
    
    if (category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
    }
    
    filtered = filtered.filter(p => p.price <= maxPrice);
    
    displayProducts(filtered);
}

function checkSearchQuery() {
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    
    if (searchQuery) {
        const searchInput = document.getElementById('search-products');
        if (searchInput) {
            searchInput.value = searchQuery;
        }
        
        const filtered = products.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
            p.category.toLowerCase().includes(searchQuery.toLowerCase())
        );
        
        if (filtered.length > 0) {
            displayProducts(filtered);
            showNotification(`Found ${filtered.length} product(s) for "${searchQuery}"`);
        }
    }
}

// ============ CART PAGE FUNCTIONS ============

function initCartPage() {
    displayCartItems();
    setupCheckoutForm();
    updateCartCount();
}

function displayCartItems() {
    const cartContainer = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    const checkoutSection = document.getElementById('checkout-section');
    
    if (!cartContainer) return;
    
    const cart = loadCart();
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty</h2>
                <p>Add some products to your cart!</p>
                <a href="products.html" class="shop-now-btn">Shop Now</a>
            </div>
        `;
        if (cartSummary) cartSummary.style.display = 'none';
        if (checkoutSection) checkoutSection.style.display = 'none';
        return;
    }
    
    if (cartSummary) cartSummary.style.display = 'block';
    if (checkoutSection) checkoutSection.style.display = 'block';
    
    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='game.jpg'">
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p class="cart-item-price">$${item.price}</p>
                <div class="cart-item-quantity">
                    <button onclick="updateQuantityAndDisplay(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantityAndDisplay(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCartAndDisplay(${item.id})">Remove</button>
            </div>
            <div class="cart-item-total">
                $${(item.price * item.quantity).toFixed(2)}
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

function updateCartSummary() {
    const cart = loadCart();
    const subtotal = getCartTotal(cart);
    const shipping = subtotal > 0 ? 5.99 : 0;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;
    
    const summaryElement = document.getElementById('cart-summary');
    if (summaryElement) {
        summaryElement.innerHTML = `
            <h3>Order Summary</h3>
            <div class="summary-row">
                <span>Subtotal:</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Shipping:</span>
                <span>$${shipping.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Estimated Tax (10%):</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="summary-row total">
                <span>Total:</span>
                <span>$${total.toFixed(2)}</span>
            </div>
        `;
    }
}

function setupCheckoutForm() {
    const form = document.getElementById('checkout-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateCheckoutForm()) {
            processOrder();
        }
    });
    
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
    });
}

function validateCheckoutForm() {
    let isValid = true;
    const fields = ['fullname', 'email', 'address', 'city', 'zip', 'card-number', 'expiry', 'cvv'];
    
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field && !validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    switch(field.id) {
        case 'fullname':
            isValid = value.length >= 3;
            errorMessage = 'Please enter your full name (min 3 characters)';
            break;
        case 'email':
            isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            errorMessage = 'Please enter a valid email address';
            break;
        case 'address':
            isValid = value.length >= 10;
            errorMessage = 'Please enter your complete address';
            break;
        case 'city':
            isValid = value.length >= 2;
            errorMessage = 'Please enter your city';
            break;
        case 'zip':
            isValid = /^\d{5,6}$/.test(value);
            errorMessage = 'Please enter a valid ZIP code';
            break;
        case 'card-number':
            isValid = /^\d{16}$/.test(value.replace(/\s/g, ''));
            errorMessage = 'Please enter a valid 16-digit card number';
            break;
        case 'expiry':
            isValid = /^(0[1-9]|1[0-2])\/\d{2}$/.test(value);
            errorMessage = 'Please enter valid expiry date (MM/YY)';
            break;
        case 'cvv':
            isValid = /^\d{3,4}$/.test(value);
            errorMessage = 'Please enter a valid CVV';
            break;
    }
    
    const errorSpan = document.getElementById(`${field.id}-error`);
    if (errorSpan) {
        errorSpan.textContent = isValid ? '' : errorMessage;
        errorSpan.style.color = 'red';
        errorSpan.style.fontSize = '12px';
    }
    
    field.style.borderColor = isValid ? '#ccc' : 'red';
    
    return isValid;
}

function processOrder() {
    const cart = loadCart();
    const subtotal = getCartTotal(cart);
    const total = subtotal + 5.99 + (subtotal * 0.1);
    
    saveCart([]);
    updateCartCount();
    
    alert(`✅ ORDER PLACED SUCCESSFULLY!\n\nTotal: $${total.toFixed(2)}\n\nThank you for shopping with us!\nYour order will be delivered within 3-5 business days.`);
    
    window.location.href = 'index.html';
}

// ============ PAGE INITIALIZATION ============

document.addEventListener('DOMContentLoaded', function() {
    // Setup navbar buttons FIRST
    setupNavbarButtons();
    
    // Update cart count on all pages
    updateCartCount();
    
    // Check which page we're on
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'products.html' || currentPage === 'products') {
        initProductsPage();
    } else if (currentPage === 'cart.html' || currentPage === 'cart') {
        initCartPage();
    } else {
        initHomePage();
    }
});

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);