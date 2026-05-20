// products-data.js - All your product data
const products = [
    // Electronics
    { id: 1, name: "Gaming Console", price: 499, category: "electronics", image: "game.jpg", description: "Next-gen gaming console with 4K graphics" },
    { id: 2, name: "Wireless Headphones", price: 99, category: "electronics", image: "img1.jpg", description: "Noise-cancelling Bluetooth headphones" },
    { id: 3, name: "Smart Watch", price: 249, category: "electronics", image: "Women.jpg", description: "Fitness tracker with heart rate monitor" },
    { id: 4, name: "Coffee Maker", price: 89, category: "electronics", image: "Cofee.jpg", description: "Programmable coffee maker" },
    { id: 5, name: "Electric Kettle", price: 35, category: "electronics", image: "Kettles.jpg", description: "Stainless steel electric kettle" },
    
    // Fashion
    { id: 6, name: "Men's Jeans", price: 49, category: "fashion", image: "jeansUnder.jpg", description: "Comfortable stretch denim jeans" },
    { id: 7, name: "Women's Dress", price: 29, category: "fashion", image: "DressUnder.jpg", description: "Floral summer dress" },
    { id: 8, name: "Running Shoes", price: 89, category: "fashion", image: "Shoes.jpg", description: "Lightweight athletic shoes" },
    { id: 9, name: "Leather Jacket", price: 129, category: "fashion", image: "Jackets.jpg", description: "Classic biker jacket" },
    { id: 10, name: "Fashion Jewelry", price: 25, category: "fashion", image: "Jwelry.jpg", description: "Trendy necklace and earrings set" },
    
    // Home & Kitchen
    { id: 11, name: "Cooker", price: 79, category: "home", image: "Cooker.jpg", description: "Pressure cooker with accessories" },
    { id: 12, name: "Home Decor Set", price: 45, category: "home", image: "Home_Decor_essential(3).jpg", description: "Decorative pieces for living room" },
    { id: 13, name: "Bedding Set", price: 59, category: "home", image: "Bedding_and_bath.jpg", description: "Cotton bedsheet with pillowcases" },
    { id: 14, name: "Cleaning Tools", price: 29, category: "home", image: "Cleaningtools_essential(1).jpg", description: "Complete home cleaning kit" },
    { id: 15, name: "Kitchen Utensils", price: 39, category: "home", image: "Kitching_and_dinning.jpg", description: "Non-stick cookware set" },
    
    // Beauty
    { id: 16, name: "Makeup Kit", price: 55, category: "beauty", image: "Makeup.jpg", description: "Complete makeup set" },
    { id: 17, name: "Beauty Brushes", price: 19, category: "beauty", image: "Brushes.jpg", description: "Professional makeup brush set" },
    
    // Sports
    { id: 18, name: "Cycling Gear", price: 199, category: "sports", image: "Cycling.jpg", description: "Bike and safety equipment" },
    { id: 19, name: "Golf Set", price: 299, category: "sports", image: "Golf.jpg", description: "Complete golf club set" },
    
    // Books
    { id: 20, name: "Best Seller Books", price: 24, category: "books", image: "Books.jpg", description: "Top rated fiction books" }
];

// Categories for filtering
const categories = ["all", "electronics", "fashion", "home", "beauty", "sports", "books"];

// Function to get product by ID
function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

// Function to get products by category
function getProductsByCategory(category) {
    if (category === "all") return products;
    return products.filter(product => product.category === category);
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('amazonCart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('amazonCart');
    return savedCart ? JSON.parse(savedCart) : [];
}

// Add item to cart
function addToCart(productId, quantity = 1) {
    let cart = loadCart();
    const existingItem = cart.find(item => item.id === parseInt(productId));
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        const product = getProductById(productId);
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    saveCart(cart);
    updateCartCount();
    return cart;
}

// Remove item from cart
function removeFromCart(productId) {
    let cart = loadCart();
    cart = cart.filter(item => item.id !== parseInt(productId));
    saveCart(cart);
    updateCartCount();
    return cart;
}

// Update quantity of an item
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

// Get cart total
function getCartTotal(cart) {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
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