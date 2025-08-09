const products = [
    { 
        id: 1, 
        name: "Modern Sofa", 
        price: 899, 
        category: "furniture", 
        images: [
            "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1540574163026-643ea20ade25?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
        ], 
        descriptions: ["Luxury velvet fabric", "Ergonomic design", "Modular configuration"],
        isFavorite: false, 
        inCart: 0 
    },
    { 
        id: 2, 
        name: "Wooden Dining Table", 
        price: 650, 
        category: "furniture", 
        images: [
            "w1.jpg",
            "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
        ], 
        descriptions: ["Solid oak construction", "Extendable design", "Seats 6-8 people"],
        isFavorite: false, 
        inCart: 0 
    },
    { 
        id: 3, 
        name: "Ergonomic Office Chair", 
        price: 299, 
        category: "furniture", 
        images: [
            "https://images.unsplash.com/photo-1505798577917-a65157d3320a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1519947486511-46149fa0a254?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
        ], 
        descriptions: ["Adjustable lumbar support", "Breathable mesh", "360° rotation"],
        isFavorite: false, 
        inCart: 0 
    },
    { 
        id: 4, 
        name: "Minimalist Bookshelf", 
        price: 320, 
        category: "storage", 
        images: [
            "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            "b1.jpg"
        ], 
        descriptions: ["Modular design", "Adjustable shelves", "Wall-mounted option"],
        isFavorite: false, 
        inCart: 0 
    },
    { 
        id: 5, 
        name: "Decorative Floor Lamp", 
        price: 150, 
        category: "lighting", 
        images: [
            "https://images.unsplash.com/photo-1540932239986-30128078f3c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            "l1.jpg",
            "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
        ], 
        descriptions: ["Dimmable LED", "Adjustable height", "Remote controlled"],
        isFavorite: false, 
        inCart: 0 
    },
    { 
        id: 6, 
        name: "Velvet Accent Chair", 
        price: 450, 
        category: "furniture", 
        images: [
            "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1503602642458-232111445657?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            "c1.jpeg"
        ], 
        descriptions: ["Premium velvet fabric", "Gold metal legs", "Comfortable cushioning"],
        isFavorite: false, 
        inCart: 0 
    },
    { 
        id: 7, 
        name: "Geometric Wall Art", 
        price: 120, 
        category: "decor", 
        images: [
            "w1.jpeg",
            "https://images.unsplash.com/photo-1516937941344-00b4e0337589?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
        ], 
        descriptions: ["Handcrafted design", "3D texture", "Various sizes"],
        isFavorite: false, 
        inCart: 0 
    },
    { 
        id: 8, 
        name: "Industrial Coffee Table", 
        price: 380, 
        category: "furniture", 
        images: [
            "https://images.unsplash.com/photo-1551298370-9d3d53740c72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1519947486511-46149fa0a254?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
        ], 
        descriptions: ["Reclaimed wood", "Metal frame", "Hidden storage"],
        isFavorite: false, 
        inCart: 0 
    }
];

const state = {
    cart: [],
    filters: {
        search: '',
        categories: ['furniture', 'decor', 'lighting', 'storage'],
        favoritesOnly: false,
        maxPrice: 2000
    },
    isCartOpen: false
};

const productsGrid = document.getElementById('products-grid');
const cartItems = document.getElementById('cart-items');
const totalPrice = document.getElementById('total-price');
const cartBtn = document.getElementById('cart-btn');
const closeCart = document.getElementById('close-cart');
const cartModal = document.getElementById('cart-modal');
const overlay = document.getElementById('overlay');
const cartCount = document.querySelector('.cart-count');
const searchInput = document.getElementById('search-input');
const priceSlider = document.getElementById('price-slider');
const priceValue = document.getElementById('price-value');
const favoritesFilter = document.getElementById('favorites-filter');

function init() {
    loadState();
    renderProducts();
    updateCart();
    setupEventListeners();
}

function loadState() {
    const savedState = localStorage.getItem('furnitureShopState');
    if (savedState) {
        const parsed = JSON.parse(savedState);
        state.cart = parsed.cart || [];
        state.filters = parsed.filters || state.filters;
        products.forEach(product => {
            const savedProduct = parsed.products.find(p => p.id === product.id);
            if (savedProduct) {
                product.isFavorite = savedProduct.isFavorite;
                product.inCart = savedProduct.inCart;
            }
        });
        
        priceSlider.value = state.filters.maxPrice;
        priceValue.textContent = `$${state.filters.maxPrice}`;
        favoritesFilter.checked = state.filters.favoritesOnly;
        
        document.querySelectorAll('.category-filter').forEach(checkbox => {
            const category = checkbox.id;
            checkbox.checked = state.filters.categories.includes(category);
        });
    }
}

function saveState() {
    const stateToSave = {
        cart: state.cart,
        filters: state.filters,
        products: products.map(p => ({
            id: p.id,
            isFavorite: p.isFavorite,
            inCart: p.inCart
        }))
    };
    localStorage.setItem('furnitureShopState', JSON.stringify(stateToSave));
}

function setupEventListeners() {
    cartBtn.addEventListener('click', toggleCart);
    closeCart.addEventListener('click', toggleCart);
    overlay.addEventListener('click', toggleCart);
    
    searchInput.addEventListener('input', (e) => {
        state.filters.search = e.target.value.toLowerCase();
        renderProducts();
    });
    
    priceSlider.addEventListener('input', (e) => {
        state.filters.maxPrice = parseInt(e.target.value);
        priceValue.textContent = `$${state.filters.maxPrice}`;
        renderProducts();
        saveState();
    });
    
    document.querySelectorAll('.category-filter').forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const category = e.target.id;
            if (e.target.checked) {
                state.filters.categories.push(category);
            } else {
                state.filters.categories = state.filters.categories.filter(c => c !== category);
            }
            renderProducts();
            saveState();
        });
    });
    
    favoritesFilter.addEventListener('change', (e) => {
        state.filters.favoritesOnly = e.target.checked;
        renderProducts();
        saveState();
    });
}

function toggleCart() {
    state.isCartOpen = !state.isCartOpen;
    cartModal.classList.toggle('active', state.isCartOpen);
    overlay.classList.toggle('active', state.isCartOpen);
}

function renderProducts() {
    productsGrid.innerHTML = '';
    
    const filteredProducts = products.filter(product => {
        if (state.filters.search && 
            !product.name.toLowerCase().includes(state.filters.search)) {
            return false;
        }
        
        if (!state.filters.categories.includes(product.category)) {
            return false;
        }
        
        if (state.filters.favoritesOnly && !product.isFavorite) {
            return false;
        }
        
        if (product.price > state.filters.maxPrice) {
            return false;
        }
        
        return true;
    });
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search term</p>
            </div>
        `;
        return;
    }
    
    filteredProducts.forEach(product => {
        const productEl = document.createElement('div');
        productEl.className = 'product-card';
        productEl.innerHTML = `
            <div class="product-image">
                <div class="slider-container">
                    <div class="slider" id="slider-${product.id}">
                        ${product.images.map((img, index) => `
                            <div class="slide" style="background-image: url('${img}')">
                                <div class="slide-content">
                                    <h4>${product.descriptions[index]}</h4>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="slider-arrows">
                        <button class="slider-arrow prev" data-id="${product.id}">
                            <i class="fas fa-chevron-left"></i>
                        </button>
                        <button class="slider-arrow next" data-id="${product.id}">
                            <i class="fas fa-chevron-right"></i>
                        </button>
                    </div>
                    <div class="slider-nav" id="slider-nav-${product.id}">
                        ${product.images.map((_, index) => `
                            <div class="slider-dot ${index === 0 ? 'active' : ''}" data-id="${product.id}" data-index="${index}"></div>
                        `).join('')}
                    </div>
                </div>
                <button class="favorite-btn ${product.isFavorite ? 'active' : ''}" data-id="${product.id}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="add-to-cart" data-id="${product.id}">
                        <i class="fas fa-cart-plus"></i>
                        ${product.inCart > 0 ? `Added (${product.inCart})` : 'Add to Cart'}
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productEl);
    });
    
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            toggleFavorite(id);
        });
    });
    
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            addToCart(id);
        });
    });
    
    document.querySelectorAll('.slider-arrow').forEach(arrow => {
        arrow.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            const isNext = e.currentTarget.classList.contains('next');
            navigateSlider(id, isNext);
        });
    });
    
    document.querySelectorAll('.slider-dot').forEach(dot => {
        dot.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            const index = parseInt(e.currentTarget.dataset.index);
            goToSlide(id, index);
        });
    });
}

function navigateSlider(productId, next) {
    const slider = document.getElementById(`slider-${productId}`);
    const slides = slider.querySelectorAll('.slide');
    const dots = document.querySelectorAll(`#slider-nav-${productId} .slider-dot`);
    const currentIndex = parseInt(slider.dataset.currentIndex || 0);
    
    let newIndex = next ? currentIndex + 1 : currentIndex - 1;
    
    if (newIndex < 0) newIndex = slides.length - 1;
    if (newIndex >= slides.length) newIndex = 0;
    
    slider.style.transform = `translateX(-${newIndex * 100}%)`;
    slider.dataset.currentIndex = newIndex;
    
    dots.forEach((dot, index) => {
        if (index === newIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function goToSlide(productId, index) {
    const slider = document.getElementById(`slider-${productId}`);
    const dots = document.querySelectorAll(`#slider-nav-${productId} .slider-dot`);
    
    slider.style.transform = `translateX(-${index * 100}%)`;
    slider.dataset.currentIndex = index;
    
    dots.forEach((dot, dotIndex) => {
        if (dotIndex === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function toggleFavorite(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        product.isFavorite = !product.isFavorite;
        renderProducts();
        saveState();
    }
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        product.inCart += 1;
        
        const existingItem = state.cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            state.cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.images[0],
                quantity: 1
            });
        }
        
        updateCart();
        renderProducts();
        saveState();
    }
}

function updateCart() {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    cartItems.innerHTML = '';
    
    if (state.cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some items to get started</p>
            </div>
        `;
        totalPrice.textContent = '$0.00';
        return;
    }
    
    let total = 0;
    
    state.cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn increase" data-id="${item.id}">+</button>
                </div>
            </div>
        `;
        cartItems.appendChild(itemEl);
    });
    
    document.querySelectorAll('.decrease').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            updateQuantity(id, -1);
        });
    });
    
    document.querySelectorAll('.increase').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            updateQuantity(id, 1);
        });
    });
    
    totalPrice.textContent = `$${total.toFixed(2)}`;
}

function updateQuantity(id, change) {
    const cartItem = state.cart.find(item => item.id === id);
    const product = products.find(p => p.id === id);
    
    if (cartItem && product) {
        const newQuantity = cartItem.quantity + change;
        
        if (newQuantity < 1) {
            state.cart = state.cart.filter(item => item.id !== id);
            product.inCart = 0;
        } else {
            cartItem.quantity = newQuantity;
            product.inCart = newQuantity;
        }
        
        updateCart();
        renderProducts();
        saveState();
    }
}

init();