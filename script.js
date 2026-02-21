// Main JavaScript File for Flower Shop Website

// DOM Elements
const menuBars = document.getElementById('menu-bars');
const navbar = document.querySelector('.navbar');
const cartIcon = document.getElementById('cart-icon');
const cartModal = document.getElementById('cartModal');
const closeCart = document.querySelector('.close-cart');
const wishlistIcon = document.getElementById('wishlist-icon');
const toast = document.getElementById('toast');
const productContainer = document.getElementById('product-container');
const reviewContainer = document.getElementById('review-container');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');

// State Management
let cart = [];
let wishlist = [];
let products = [];
let reviews = [];

// Toggle Mobile Menu
menuBars.addEventListener('click', () => {
    navbar.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
    });
});

// Cart Modal Toggle
cartIcon.addEventListener('click', (e) => {
    e.preventDefault();
    cartModal.classList.add('active');
    updateCartDisplay();
});

closeCart.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

// Close cart when clicking outside
cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('active');
    }
});

// Toast Notification
function showToast(message, type = 'success') {
    const toastIcon = toast.querySelector('i');
    const toastMessage = toast.querySelector('span');
    
    toastMessage.textContent = message;
    
    if (type === 'success') {
        toastIcon.className = 'fas fa-check-circle';
        toastIcon.style.color = '#4caf50';
    } else if (type === 'error') {
        toastIcon.className = 'fas fa-exclamation-circle';
        toastIcon.style.color = '#f44336';
    } else if (type === 'heart') {
        toastIcon.className = 'fas fa-heart';
        toastIcon.style.color = '#e84393';
    }
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Load Products Data
function loadProducts() {
    products = [
        {
            id: 1,
            name: 'Pink Rose Bouquet',
            price: 29.99,
            oldPrice: 39.99,
            image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=400&auto=format&fit=crop&q=80',
            category: 'roses',
            rating: 5,
            badge: 'Sale'
        },
        {
            id: 2,
            name: 'Sunny Tulips',
            price: 24.99,
            oldPrice: 29.99,
            image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400',
            category: 'tulips',
            rating: 4,
            badge: 'New'
        },
        {
            id: 3,
            name: 'White Lilies',
            price: 34.99,
            oldPrice: 44.99,
            image: 'https://images.unsplash.com/photo-1501973931234-5ac2964cd94a?w=400&auto=format&fit=crop&q=80',
            category: 'lilies',
            rating: 5,
            badge: 'Sale'
        },
        {
            id: 4,
            name: 'Mixed Summer Bouquet',
            price: 39.99,
            oldPrice: 49.99,
            image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=400',
            category: 'bouquets',
            rating: 5,
            badge: 'Popular'
        },
        {
            id: 5,
            name: 'Red Roses Love',
            price: 49.99,
            oldPrice: 59.99,
            image: 'https://images.unsplash.com/photo-1678540184907-a5fe66786589?w=400&auto=format&fit=crop&q=80',
            category: 'roses',
            rating: 5,
            badge: 'Best Seller'
        },
        {
            id: 6,
            name: 'Spring Tulips Mix',
            price: 27.99,
            oldPrice: 34.99,
            image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=400',
            category: 'tulips',
            rating: 4,
            badge: 'Sale'
        },
        {
            id: 7,
            name: 'Elegant Sunflower Arrangement',
            price: 44.99,
            oldPrice: 54.99,
            image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=400',
            category: 'lilies',
            rating: 5,
            badge: 'New'
        },
        {
            id: 8,
            name: 'Wedding Bouquet',
            price: 59.99,
            oldPrice: 79.99,
            image: 'https://images.unsplash.com/photo-1678540184907-a5fe66786589?w=400&auto=format&fit=crop&q=80',
            category: 'bouquets',
            rating: 5,
            badge: 'Premium'
        }
    ];
    
    displayProducts(products);
}

// Display Products
function displayProducts(productsToShow) {
    if (!productContainer) return;
    
    productContainer.innerHTML = '';
    
    productsToShow.forEach(product => {
        const stars = '★'.repeat(product.rating) + '☆'.repeat(5 - product.rating);
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-category', product.category);
        
        productCard.innerHTML = `
            <div class="product-badge">${product.badge}</div>
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-actions">
                    <a href="#" class="add-to-wishlist" data-id="${product.id}"><i class="fas fa-heart"></i></a>
                    <a href="#" class="quick-view" data-id="${product.id}"><i class="fas fa-eye"></i></a>
                </div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">
                    $${product.price.toFixed(2)}
                    <span>$${product.oldPrice.toFixed(2)}</span>
                </div>
                <div class="product-stars">${stars}</div>
                <button class="add-to-cart" data-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        `;
        
        productContainer.appendChild(productCard);
    });
    
    // Add event listeners to product buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productId = parseInt(btn.dataset.id);
            addToCart(productId);
        });
    });
    
    document.querySelectorAll('.add-to-wishlist').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productId = parseInt(btn.dataset.id);
            addToWishlist(productId);
        });
    });
}

// Product Filters
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.dataset.filter;
        
        if (filter === 'all') {
            displayProducts(products);
        } else {
            const filtered = products.filter(p => p.category === filter);
            displayProducts(filtered);
        }
    });
});

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartBadge();
    showToast(`${product.name} added to cart!`);
    updateCartDisplay();
}

function updateCartBadge() {
    const badge = cartIcon.querySelector('.badge');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalItems;
}

function updateCartDisplay() {
    const cartBody = document.getElementById('cartItems');
    const totalAmount = document.querySelector('.total-amount');
    
    if (!cartBody || !totalAmount) return;
    
    if (cart.length === 0) {
        cartBody.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        totalAmount.textContent = '$0.00';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        html += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <div class="price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                </div>
            </div>
        `;
    });
    
    cartBody.innerHTML = html;
    totalAmount.textContent = `$${total.toFixed(2)}`;
}

// Update quantity function (make it global)
window.updateQuantity = function(productId, newQuantity) {
    if (newQuantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
        showToast('Item removed from cart');
    } else {
        const item = cart.find(i => i.id === productId);
        if (item) {
            item.quantity = newQuantity;
        }
    }
    
    updateCartBadge();
    updateCartDisplay();
};

// Wishlist Functions
function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        showToast(`${product.name} added to wishlist!`, 'heart');
        updateWishlistBadge();
    } else {
        showToast('Already in wishlist!', 'heart');
    }
}

function updateWishlistBadge() {
    const badge = wishlistIcon.querySelector('.badge');
    badge.textContent = wishlist.length;
}

// Load Reviews
function loadReviews() {
    reviews = [
        {
            id: 1,
            name: 'Aima Khan',
            location: 'New York',
            image: 'https://randomuser.me/api/portraits/women/44.jpg',
            rating: 5,
            text: 'Absolutely beautiful flowers! The bouquet arrived fresh and lasted for two weeks. Will definitely order again!'
        },
        {
            id: 2,
            name: 'Faiq Khan',
            location: 'Los Angeles',
            image: 'https://randomuser.me/api/portraits/men/32.jpg',
            rating: 5,
            text: 'Amazing service and stunning arrangements. Sent these to my wife for our anniversary and she loved them!'
        },
        {
            id: 3,
            name: 'Emaan Lodhi',
            location: 'Miami',
            image: 'https://randomuser.me/api/portraits/women/68.jpg',
            rating: 4,
            text: 'The flowers were gorgeous and delivery was on time. Customer service was very helpful with my special request.'
        },
        {
            id: 4,
            name: 'Haris Khan',
            location: 'Chicago',
            image: 'https://randomuser.me/api/portraits/men/75.jpg',
            rating: 5,
            text: 'Best flower shop in town! The quality is always top-notch and the prices are reasonable.'
        }
    ];
    
    displayReviews();
}

function displayReviews() {
    if (!reviewContainer) return;
    
    reviewContainer.innerHTML = '';
    
    reviews.forEach(review => {
        const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
        
        const reviewCard = document.createElement('div');
        reviewCard.className = 'review-card';
        
        reviewCard.innerHTML = `
            <div class="reviewer">
                <img src="${review.image}" alt="${review.name}">
                <div class="reviewer-info">
                    <h3>${review.name}</h3>
                    <p>${review.location}</p>
                </div>
            </div>
            <div class="review-stars">${stars}</div>
            <p class="review-text">"${review.text}"</p>
        `;
        
        reviewContainer.appendChild(reviewCard);
    });
}

// Handle Contact Form
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Message sent successfully! We\'ll reply soon.');
        contactForm.reset();
    });
}

// Handle Newsletter Form
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Thanks for subscribing! Check your email for 10% off.');
        newsletterForm.reset();
    });
}

// Quick View Modal (Bonus Feature)
function setupQuickView() {
    // This would be implemented with a modal showing product details
    // For now, just show a toast
    document.addEventListener('click', (e) => {
        if (e.target.closest('.quick-view')) {
            e.preventDefault();
            showToast('Quick view feature coming soon!', 'info');
        }
    });
}

// Initialize the website
function init() {
    loadProducts();
    loadReviews();
    updateCartBadge();
    updateWishlistBadge();
    setupQuickView();
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Start everything when DOM is loaded
document.addEventListener('DOMContentLoaded', init);