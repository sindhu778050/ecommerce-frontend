// ===== Product Data =====
const products = [
    // Electronics
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 79.99,
        category: "Electronics",
        rating: 4.5,
        reviews: 1250,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality."
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        price: 299.99,
        category: "Electronics",
        rating: 4.7,
        reviews: 890,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        description: "Advanced fitness tracking, heart rate monitor, GPS, and smartphone notifications in a sleek design."
    },
    {
        id: 4,
        name: "4K Action Camera",
        price: 199.99,
        category: "Electronics",
        rating: 4.6,
        reviews: 678,
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop",
        description: "Waterproof 4K action camera with image stabilization, perfect for adventure sports."
    },
    {
        id: 8,
        name: "Portable Bluetooth Speaker",
        price: 59.99,
        category: "Electronics",
        rating: 4.6,
        reviews: 1123,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
        description: "Waterproof portable speaker with 360-degree sound and 20-hour battery life."
    },
    {
        id: 11,
        name: "Wireless Gaming Mouse",
        price: 69.99,
        category: "Electronics",
        rating: 4.8,
        reviews: 1567,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop",
        description: "High-precision gaming mouse with customizable RGB lighting and programmable buttons."
    },
    {
        id: 13,
        name: "Mechanical Keyboard RGB",
        price: 119.99,
        category: "Electronics",
        rating: 4.7,
        reviews: 1456,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop",
        description: "Mechanical gaming keyboard with RGB backlighting, tactile switches, and programmable keys."
    },
    {
        id: 14,
        name: "USB-C Hub Adapter",
        price: 45.99,
        category: "Electronics",
        rating: 4.4,
        reviews: 892,
        image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop",
        description: "7-in-1 USB-C hub with HDMI, USB 3.0, SD card reader, and power delivery support."
    },
    {
        id: 15,
        name: "Wireless Earbuds Pro",
        price: 149.99,
        category: "Electronics",
        rating: 4.8,
        reviews: 2340,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop",
        description: "True wireless earbuds with active noise cancellation, transparency mode, and 24-hour battery life."
    },
    {
        id: 16,
        name: "Webcam HD 1080p",
        price: 79.99,
        category: "Electronics",
        rating: 4.5,
        reviews: 1123,
        image: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=400&h=400&fit=crop",
        description: "Full HD webcam with auto-focus, built-in microphone, and wide-angle lens for video calls."
    },
    {
        id: 17,
        name: "Power Bank 20000mAh",
        price: 39.99,
        category: "Electronics",
        rating: 4.6,
        reviews: 1678,
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop",
        description: "High-capacity portable charger with fast charging, dual USB ports, and LED display."
    },
    {
        id: 18,
        name: "Smart LED Light Bulbs",
        price: 34.99,
        category: "Electronics",
        rating: 4.3,
        reviews: 945,
        image: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=400&h=400&fit=crop",
        description: "WiFi-enabled smart bulbs with 16 million colors, voice control, and scheduling features."
    },
    {
        id: 19,
        name: "Tablet 10-inch Android",
        price: 249.99,
        category: "Electronics",
        rating: 4.5,
        reviews: 1234,
        image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=400&fit=crop",
        description: "10-inch Android tablet with octa-core processor, 64GB storage, and long battery life."
    },
    {
        id: 20,
        name: "Wireless Charging Pad",
        price: 29.99,
        category: "Electronics",
        rating: 4.4,
        reviews: 1567,
        image: "https://images.unsplash.com/photo-1591290619762-c588f0e0e3f9?w=400&h=400&fit=crop",
        description: "Fast wireless charging pad compatible with all Qi-enabled devices, sleek design."
    },
    // Sports
    {
        id: 5,
        name: "Running Shoes",
        price: 129.99,
        category: "Sports",
        rating: 4.8,
        reviews: 2340,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
        description: "Lightweight running shoes with responsive cushioning and breathable mesh upper."
    },
    {
        id: 6,
        name: "Stainless Steel Water Bottle",
        price: 24.99,
        category: "Sports",
        rating: 4.4,
        reviews: 1890,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
        description: "Insulated water bottle keeps drinks cold for 24 hours or hot for 12 hours."
    },
    {
        id: 7,
        name: "Yoga Mat Premium",
        price: 49.99,
        category: "Sports",
        rating: 4.5,
        reviews: 567,
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop",
        description: "Extra thick yoga mat with non-slip surface and carrying strap included."
    },
    {
        id: 12,
        name: "Fitness Tracker Band",
        price: 39.99,
        category: "Sports",
        rating: 4.2,
        reviews: 2100,
        image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop",
        description: "Track your steps, calories, heart rate, and sleep patterns with this affordable fitness band."
    },
    {
        id: 21,
        name: "Adjustable Dumbbells Set",
        price: 199.99,
        category: "Sports",
        rating: 4.7,
        reviews: 1456,
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=400&fit=crop",
        description: "Space-saving adjustable dumbbells from 5 to 52.5 lbs, perfect for home workouts."
    },
    {
        id: 22,
        name: "Resistance Bands Set",
        price: 29.99,
        category: "Sports",
        rating: 4.6,
        reviews: 1890,
        image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400&h=400&fit=crop",
        description: "5-piece resistance band set with different resistance levels, door anchor, and carrying bag."
    },
    {
        id: 23,
        name: "Jump Rope Speed",
        price: 19.99,
        category: "Sports",
        rating: 4.5,
        reviews: 1234,
        image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400&h=400&fit=crop",
        description: "Professional speed jump rope with adjustable length, ball bearings, and comfortable handles."
    },
    {
        id: 24,
        name: "Foam Roller Massage",
        price: 34.99,
        category: "Sports",
        rating: 4.4,
        reviews: 987,
        image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=400&h=400&fit=crop",
        description: "High-density foam roller for muscle recovery, trigger point therapy, and deep tissue massage."
    },
    {
        id: 25,
        name: "Gym Bag Duffel",
        price: 44.99,
        category: "Sports",
        rating: 4.5,
        reviews: 1123,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
        description: "Spacious gym duffel bag with shoe compartment, water bottle holder, and adjustable strap."
    },
    {
        id: 26,
        name: "Cycling Gloves",
        price: 24.99,
        category: "Sports",
        rating: 4.3,
        reviews: 678,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop",
        description: "Padded cycling gloves with breathable fabric, gel padding, and touchscreen compatibility."
    },
    {
        id: 27,
        name: "Tennis Racket Pro",
        price: 159.99,
        category: "Sports",
        rating: 4.7,
        reviews: 567,
        image: "https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?w=400&h=400&fit=crop",
        description: "Professional tennis racket with graphite frame, large sweet spot, and comfortable grip."
    },
    {
        id: 28,
        name: "Swimming Goggles",
        price: 19.99,
        category: "Sports",
        rating: 4.6,
        reviews: 1456,
        image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400&h=400&fit=crop",
        description: "Anti-fog swimming goggles with UV protection, adjustable strap, and leak-proof seal."
    },
    // Accessories
    {
        id: 3,
        name: "Leather Laptop Bag",
        price: 89.99,
        category: "Accessories",
        rating: 4.3,
        reviews: 456,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
        description: "Genuine leather laptop bag with multiple compartments, fits up to 15.6 inch laptops."
    },
    {
        id: 9,
        name: "Designer Sunglasses",
        price: 149.99,
        category: "Accessories",
        rating: 4.7,
        reviews: 789,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
        description: "UV protection sunglasses with polarized lenses and premium frame design."
    },
    {
        id: 10,
        name: "Backpack Travel Pro",
        price: 79.99,
        category: "Accessories",
        rating: 4.5,
        reviews: 934,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
        description: "Durable travel backpack with laptop compartment, USB charging port, and water-resistant material."
    },
    {
        id: 29,
        name: "Leather Wallet RFID",
        price: 39.99,
        category: "Accessories",
        rating: 4.6,
        reviews: 1890,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop",
        description: "Genuine leather wallet with RFID blocking technology, multiple card slots, and coin pocket."
    },
    {
        id: 30,
        name: "Crossbody Messenger Bag",
        price: 64.99,
        category: "Accessories",
        rating: 4.5,
        reviews: 1234,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop",
        description: "Canvas crossbody bag with leather trim, adjustable strap, and multiple pockets."
    },
    {
        id: 31,
        name: "Leather Belt Classic",
        price: 34.99,
        category: "Accessories",
        rating: 4.4,
        reviews: 987,
        image: "https://images.unsplash.com/photo-1624222247344-550fb60583bb?w=400&h=400&fit=crop",
        description: "Full-grain leather belt with reversible design, silver buckle, and adjustable fit."
    },
    {
        id: 32,
        name: "Silk Scarf Designer",
        price: 54.99,
        category: "Accessories",
        rating: 4.7,
        reviews: 678,
        image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=400&fit=crop",
        description: "Luxurious silk scarf with elegant pattern, soft texture, and versatile styling options."
    },
    {
        id: 33,
        name: "Baseball Cap Premium",
        price: 29.99,
        category: "Accessories",
        rating: 4.5,
        reviews: 1456,
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop",
        description: "Premium cotton baseball cap with adjustable strap, breathable fabric, and curved brim."
    },
    {
        id: 34,
        name: "Wrist Watch Analog",
        price: 179.99,
        category: "Accessories",
        rating: 4.8,
        reviews: 1123,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&h=400&fit=crop",
        description: "Classic analog watch with stainless steel case, leather strap, and water resistance."
    },
    {
        id: 35,
        name: "Phone Case Leather",
        price: 24.99,
        category: "Accessories",
        rating: 4.4,
        reviews: 2340,
        image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop",
        description: "Premium leather phone case with card slots, magnetic closure, and shock absorption."
    },
    {
        id: 36,
        name: "Keychain Multi-Tool",
        price: 19.99,
        category: "Accessories",
        rating: 4.6,
        reviews: 1567,
        image: "https://images.unsplash.com/photo-1563299796-17596ed6b017?w=400&h=400&fit=crop",
        description: "Compact multi-tool keychain with bottle opener, screwdriver, and knife blade."
    },
    {
        id: 37,
        name: "Tote Bag Canvas",
        price: 34.99,
        category: "Accessories",
        rating: 4.5,
        reviews: 890,
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop",
        description: "Eco-friendly canvas tote bag with reinforced handles, inner pocket, and spacious design."
    }
];

// ===== State Management =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let filteredProducts = [...products];
let currentFilters = {
    categories: [],
    minPrice: null,
    maxPrice: null,
    minRating: null,
    search: ''
};

// ===== DOM Elements =====
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const productModal = document.getElementById('productModal');
const checkoutModal = document.getElementById('checkoutModal');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const mobileSearchInput = document.getElementById('mobileSearchInput');
const mobileSearchBtn = document.getElementById('mobileSearchBtn');
const sortSelect = document.getElementById('sortSelect');
const themeToggle = document.getElementById('themeToggle');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');
const toast = document.getElementById('toast');

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    initializeFilters();
    renderProducts();
    updateCartCount();
    loadTheme();
    setupEventListeners();
});

// ===== Event Listeners =====
function setupEventListeners() {
    // Cart
    cartBtn.addEventListener('click', openCart);
    document.getElementById('closeCart').addEventListener('click', closeModal);
    document.getElementById('checkoutBtn').addEventListener('click', openCheckout);
    
    // Product Modal
    document.getElementById('closeProduct').addEventListener('click', closeModal);
    
    // Checkout
    document.getElementById('closeCheckout').addEventListener('click', closeModal);
    document.getElementById('placeOrderBtn').addEventListener('click', placeOrder);
    
    // Search
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => e.key === 'Enter' && handleSearch());
    mobileSearchBtn.addEventListener('click', handleMobileSearch);
    mobileSearchInput.addEventListener('keypress', (e) => e.key === 'Enter' && handleMobileSearch());
    
    // Sort
    sortSelect.addEventListener('change', handleSort);
    
    // Filters
    document.getElementById('applyPriceFilter').addEventListener('click', applyPriceFilter);
    document.getElementById('clearFilters').addEventListener('click', clearFilters);
    
    // Theme
    themeToggle.addEventListener('click', toggleTheme);
    
    // Mobile Menu
    hamburger.addEventListener('click', () => mobileMenu.classList.add('active'));
    closeMenu.addEventListener('click', () => mobileMenu.classList.remove('active'));
    
    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) closeModal();
    });
}

// ===== Render Products =====
function renderProducts() {
    productsGrid.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-secondary);">No products found</p>';
        document.getElementById('resultsCount').textContent = '0 products';
        return;
    }
    
    filteredProducts.forEach(product => {
        const card = createProductCard(product);
        productsGrid.appendChild(card);
    });
    
    document.getElementById('resultsCount').textContent = `${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''}`;
}

// ===== Create Product Card =====
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <div class="product-rating">
                <span class="stars">${getStars(product.rating)}</span>
                <span class="rating-count">(${product.reviews})</span>
            </div>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <span class="product-price">$${product.price.toFixed(2)}</span>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;
    
    card.addEventListener('click', (e) => {
        if (!e.target.classList.contains('add-to-cart-btn')) {
            openProductDetails(product.id);
        }
    });
    
    return card;
}

// ===== Get Star Rating =====
function getStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;
    
    return '★'.repeat(fullStars) + (halfStar ? '½' : '') + '☆'.repeat(emptyStars);
}

// ===== Cart Functions =====
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartCount();
    showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            renderCart();
        }
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = count;
}

function openCart() {
    renderCart();
    cartModal.classList.add('active');
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart"><p>Your cart is empty</p></div>';
        totalPrice.textContent = '$0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-actions">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = `$${total.toFixed(2)}`;
}

// ===== Product Details =====
function openProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    const productDetails = document.getElementById('productDetails');
    
    productDetails.innerHTML = `
        <div class="product-details-content">
            <img src="${product.image}" alt="${product.name}" class="product-details-image">
            <div class="product-details-info">
                <h2>${product.name}</h2>
                <div class="product-details-rating">
                    <span class="stars">${getStars(product.rating)}</span>
                    <span>${product.rating}</span>
                    <span class="rating-count">(${product.reviews} reviews)</span>
                </div>
                <div class="product-details-price">$${product.price.toFixed(2)}</div>
                <p class="product-details-description">${product.description}</p>
                <div class="product-details-actions">
                    <button class="add-to-cart-large" onclick="addToCart(${product.id}); closeModal();">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
    
    productModal.classList.add('active');
}

// ===== Checkout =====
function openCheckout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }
    
    const checkoutSummary = document.getElementById('checkoutSummary');
    const checkoutTotal = document.getElementById('checkoutTotal');
    
    checkoutSummary.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    checkoutTotal.textContent = `$${total.toFixed(2)}`;
    
    closeModal();
    checkoutModal.classList.add('active');
}

function placeOrder() {
    showToast('Order placed successfully! Thank you for shopping with us.');
    cart = [];
    saveCart();
    updateCartCount();
    closeModal();
}

// ===== Search =====
function handleSearch() {
    currentFilters.search = searchInput.value.toLowerCase();
    applyFilters();
}

function handleMobileSearch() {
    currentFilters.search = mobileSearchInput.value.toLowerCase();
    searchInput.value = mobileSearchInput.value;
    applyFilters();
    mobileMenu.classList.remove('active');
}

// ===== Filters =====
function initializeFilters() {
    const categories = [...new Set(products.map(p => p.category))];
    const categoryFilters = document.getElementById('categoryFilters');
    const mobileCategoryFilters = document.getElementById('mobileCategoryFilters');
    
    categories.forEach(category => {
        const filterHTML = `
            <div class="filter-option">
                <input type="checkbox" id="cat-${category}" value="${category}" onchange="handleCategoryFilter()">
                <label for="cat-${category}">${category}</label>
            </div>
        `;
        categoryFilters.innerHTML += filterHTML;
        mobileCategoryFilters.innerHTML += filterHTML.replace(`cat-${category}`, `mobile-cat-${category}`);
    });
    
    const ratingFilters = document.getElementById('ratingFilters');
    [4, 3, 2, 1].forEach(rating => {
        ratingFilters.innerHTML += `
            <div class="filter-option">
                <input type="radio" name="rating" id="rating-${rating}" value="${rating}" onchange="handleRatingFilter(${rating})">
                <label for="rating-${rating}">${getStars(rating)} & up</label>
            </div>
        `;
    });
}

function handleCategoryFilter() {
    const checkboxes = document.querySelectorAll('#categoryFilters input[type="checkbox"]:checked, #mobileCategoryFilters input[type="checkbox"]:checked');
    currentFilters.categories = Array.from(checkboxes).map(cb => cb.value);
    applyFilters();
}

function handleRatingFilter(rating) {
    currentFilters.minRating = rating;
    applyFilters();
}

function applyPriceFilter() {
    currentFilters.minPrice = parseFloat(document.getElementById('minPrice').value) || null;
    currentFilters.maxPrice = parseFloat(document.getElementById('maxPrice').value) || null;
    applyFilters();
}

function clearFilters() {
    currentFilters = { categories: [], minPrice: null, maxPrice: null, minRating: null, search: '' };
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.querySelectorAll('input[type="radio"]').forEach(rb => rb.checked = false);
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    searchInput.value = '';
    mobileSearchInput.value = '';
    sortSelect.value = 'default';
    applyFilters();
}

function applyFilters() {
    filteredProducts = products.filter(product => {
        const matchCategory = currentFilters.categories.length === 0 || currentFilters.categories.includes(product.category);
        const matchPrice = (!currentFilters.minPrice || product.price >= currentFilters.minPrice) &&
                          (!currentFilters.maxPrice || product.price <= currentFilters.maxPrice);
        const matchRating = !currentFilters.minRating || product.rating >= currentFilters.minRating;
        const matchSearch = !currentFilters.search || 
                           product.name.toLowerCase().includes(currentFilters.search) ||
                           product.category.toLowerCase().includes(currentFilters.search);
        
        return matchCategory && matchPrice && matchRating && matchSearch;
    });
    
    handleSort();
}

// ===== Sort =====
function handleSort() {
    const sortValue = sortSelect.value;
    
    switch(sortValue) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            filteredProducts = [...products].filter(product => {
                const matchCategory = currentFilters.categories.length === 0 || currentFilters.categories.includes(product.category);
                const matchPrice = (!currentFilters.minPrice || product.price >= currentFilters.minPrice) &&
                                  (!currentFilters.maxPrice || product.price <= currentFilters.maxPrice);
                const matchRating = !currentFilters.minRating || product.rating >= currentFilters.minRating;
                const matchSearch = !currentFilters.search || 
                                   product.name.toLowerCase().includes(currentFilters.search) ||
                                   product.category.toLowerCase().includes(currentFilters.search);
                
                return matchCategory && matchPrice && matchRating && matchSearch;
            });
    }
    
    renderProducts();
}

// ===== Theme Toggle =====
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
}

// ===== Modal Controls =====
function closeModal() {
    cartModal.classList.remove('active');
    productModal.classList.remove('active');
    checkoutModal.classList.remove('active');
}

// ===== Toast Notification =====
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}
