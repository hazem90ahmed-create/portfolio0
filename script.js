// Data
const categories = [
    { id: 'electronics', name: 'إلكترونيات', icon: 'fa-laptop', color: '#00a8e1' },
    { id: 'fashion', name: 'أزياء', icon: 'fa-tshirt', color: '#e74c3c' },
    { id: 'home', name: 'منزل ومطبخ', icon: 'fa-couch', color: '#27ae60' },
    { id: 'sports', name: 'رياضة', icon: 'fa-running', color: '#f39c12' },
    { id: 'books', name: 'كتب', icon: 'fa-book', color: '#9b59b6' },
    { id: 'beauty', name: 'جمال', icon: 'fa-spa', color: '#e91e63' }
];

const products = [
    {
        id: 1,
        name: 'سماعات لاسلكية فاخرة',
        category: 'electronics',
        price: 1299,
        oldPrice: 1899,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        rating: 4.8,
        reviews: 234,
        badge: 'خصم 32%',
        description: 'سماعات بلوتوث 5.3 مع إلغاء الضوضاء النشط، بطارية تدوم 40 ساعة، صوت عالي الدقة.',
        features: ['بلوتوث 5.3', 'إلغاء ضوضاء', '40 ساعة بطارية', 'صوت ستيريو']
    },
    {
        id: 2,
        name: 'ساعة ذكية رياضية',
        category: 'electronics',
        price: 899,
        oldPrice: 1299,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
        rating: 4.6,
        reviews: 189,
        badge: 'الأكثر مبيعاً',
        description: 'تتبع اللياقة البدنية، مقاومة للماء حتى 50 متر، شاشة AMOLED، بطارية 7 أيام.',
        features: ['تتبع نبضات القلب', 'مقاومة ماء IP68', 'GPS مدمج', '100+ وضع رياضي']
    },
    {
        id: 3,
        name: 'حقيبة يد جلد طبيعي',
        category: 'fashion',
        price: 599,
        oldPrice: 899,
        image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400',
        rating: 4.9,
        reviews: 456,
        badge: 'جديد',
        description: 'جلد إيطالي فاخر، تصميم كلاسيكي أنيق، مساحة واسعة للتخزين.',
        features: ['جلد طبيعي', 'تصميم إيطالي', 'ضمان سنة', 'ألوان متعددة']
    },
    {
        id: 4,
        name: 'ماكينة قهوة احترافية',
        category: 'home',
        price: 2499,
        oldPrice: 3499,
        image: 'shopping.webp',
        rating: 4.7,
        reviews: 123,
        badge: 'خصم 29%',
        description: 'ماكينة espresso أوتوماتيكية مع مطحنة مدمجة، ضغط 15 بار، خزان ماء 1.8 لتر.',
        features: ['مطحنة مدمجة', '15 بار ضغط', 'حليب كابتشينو', 'تنظيف ذاتي']
    },
    {
        id: 5,
        name: 'حذاء رياضي فاخر',
        category: 'sports',
        price: 799,
        oldPrice: 1199,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
        rating: 4.5,
        reviews: 678,
        badge: 'الأكثر مبيعاً',
        description: 'تقنية امتصاص الصدمات، شبكة تهوية متقدمة، خفيف الوزن جداً.',
        features: ['تقنية Air Cushion', 'خفيف الوزن', 'مقاوم للانزلاق', 'تصميم أنيق']
    },
    {
        id: 6,
        name: 'كتاب: فن اللا مبالاة',
        category: 'books',
        price: 89,
        oldPrice: 129,
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
        rating: 4.8,
        reviews: 2341,
        badge: 'الأكثر مبيعاً',
        description: 'دليل عملي للعيش بحياة هادئة ومركزة، من أفضل الكتب مبيعاً عالمياً.',
        features: ['أكثر من 10 مليون نسخة', 'ترجمة عربية', 'غلاف فني', 'طبعة محسنة']
    },
    {
        id: 7,
        name: 'طقم عناية بالبشرة',
        category: 'beauty',
        price: 349,
        oldPrice: 499,
        image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400',
        rating: 4.7,
        reviews: 345,
        badge: 'عرض خاص',
        description: 'طقم كامل للعناية بالبشرة يشمل 5 منتجات طبيعية 100%.',
        features: ['طبيعي 100%', 'خالي من البارابين', 'مناسب لجميع البشرات', 'هدية مجانية']
    },
    {
        id: 8,
        name: 'لابتوب ألعاب احترافي',
        category: 'electronics',
        price: 18999,
        oldPrice: 22999,
        image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400',
        rating: 4.9,
        reviews: 89,
        badge: 'جديد',
        description: 'معالج i9، كرت شاشة RTX 4080، شاشة 240Hz، 32GB رام.',
        features: ['Core i9', 'RTX 4080', '32GB RAM', 'شاشة 240Hz']
    },
    {
        id: 9,
        name: 'نظارة شمسية فاخرة',
        category: 'fashion',
        price: 459,
        oldPrice: 699,
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400',
        rating: 4.6,
        reviews: 234,
        badge: 'خصم 34%',
        description: 'نظارة شمسية بولارايزد مع حماية UV400، إطار تيتانيوم خفيف.',
        features: ['عدسات بولارايزد', 'حماية UV400', 'إطار تيتانيوم', 'جراب فاخر']
    },
    {
        id: 10,
        name: 'مقلاة هوائية ذكية',
        category: 'home',
        price: 799,
        oldPrice: 1199,
        image: 'https://images.unsplash.com/photo-1584269600519-112d071b35e6?w=400',
        rating: 4.8,
        reviews: 567,
        badge: 'الأكثر مبيعاً',
        description: 'مقلاة هوائية 5.5 لتر مع 8 برامج طبخ، شاشة ديجيتال، سلة غير لاصقة.',
        features: ['5.5 لتر', '8 برامج', 'غسالة صحون آمن', '1500 واط']
    },
    {
        id: 11,
        name: 'مجموعة أوزان رياضية',
        category: 'sports',
        price: 299,
        oldPrice: 449,
        image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400',
        rating: 4.5,
        reviews: 123,
        badge: 'خصم 33%',
        description: 'مجموعة دمبل قابلة للتعديل من 2 إلى 20 كجم، مقبض مريح.',
        features: ['قابل للتعديل', '2-20 كجم', 'مقبض مطاطي', 'سهل التخزين']
    },
    {
        id: 12,
        name: 'عطر فاخر 100ml',
        category: 'beauty',
        price: 1299,
        oldPrice: 1899,
        image: 'download.avif',
        rating: 4.9,
        reviews: 890,
        badge: 'فاخر',
        description: 'عطر شرقي فاخر بتركيبة فريدة تدوم 12 ساعة، هدية مثالية.',
        features: ['12 ساعة ثبات', 'تركيبة شرقية', 'هدية فاخرة', 'أصلي 100%']
    }
];

let cart = [];
let currentFilter = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderCategories();
    renderProducts(products);
    updateCartUI();
});

// Render Categories
function renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    grid.innerHTML = categories.map(cat => `
        <div class="category-card" onclick="filterByCategory('${cat.id}')">
            <i class="fas ${cat.icon}" style="color: ${cat.color}"></i>
            <h3>${cat.name}</h3>
        </div>
    `).join('');
}

// Render Products
function renderProducts(productsToRender) {
    const grid = document.getElementById('productsGrid');
    
    if (productsToRender.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;"><i class="fas fa-search" style="font-size: 48px; margin-bottom: 20px;"></i><p>لا توجد منتجات مطابقة للبحث</p></div>';
        return;
    }

    grid.innerHTML = productsToRender.map(product => `
        <div class="product-card">
            ${product.badge ? `<span class="product-badge ${product.badge.includes('خصم') ? 'sale' : ''}">${product.badge}</span>` : ''}
            <img src="${product.image}" alt="${product.name}" class="product-image" onclick="showProductDetails(${product.id})">
            <div class="product-info">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <h3 class="product-title" onclick="showProductDetails(${product.id})">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${getStars(product.rating)}</span>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">${product.price} ج.م</span>
                    ${product.oldPrice ? `<span class="old-price">${product.oldPrice} ج.م</span>` : ''}
                    ${product.oldPrice ? `<span class="discount">-${Math.round((1 - product.price/product.oldPrice)*100)}%</span>` : ''}
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})" id="btn-${product.id}">
                    <i class="fas fa-shopping-cart"></i> أضف للسلة
                </button>
            </div>
        </div>
    `).join('');
}

// Get Category Name
function getCategoryName(id) {
    const cat = categories.find(c => c.id === id);
    return cat ? cat.name : id;
}

// Get Stars HTML
function getStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Filter by Category
function filterByCategory(category) {
    currentFilter = category;
    
    // Update active states
    document.querySelectorAll('.nav-categories a').forEach(a => a.classList.remove('active'));
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    
    if (category === 'all') {
        renderProducts(products);
        document.querySelector('.nav-categories a:first-child').classList.add('active');
        document.querySelector('.filter-btn:first-child').classList.add('active');
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
        
        // Update nav
        const navLink = document.querySelector(`.nav-categories a[onclick="filterByCategory('${category}')"]`);
        if (navLink) navLink.classList.add('active');
        
        // Update filter buttons
        const filterBtn = document.querySelector(`.filter-btn[onclick="filterByCategory('${category}')"]`);
        if (filterBtn) filterBtn.classList.add('active');
    }
}

// Sort by Price
function sortByPrice(order) {
    let sorted = [...products];
    if (currentFilter !== 'all') {
        sorted = sorted.filter(p => p.category === currentFilter);
    }
    
    sorted.sort((a, b) => order === 'low' ? a.price - b.price : b.price - a.price);
    renderProducts(sorted);
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
}

// Search Products
function searchProducts() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query) || 
        getCategoryName(p.category).toLowerCase().includes(query)
    );
    renderProducts(filtered);
    
    // Scroll to products
    document.getElementById('productsSection').scrollIntoView({ behavior: 'smooth' });
}

// Show Product Details
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <div>
            <img src="${product.image}" alt="${product.name}" class="modal-image">
        </div>
        <div class="modal-details">
            <div class="product-category">${getCategoryName(product.category)}</div>
            <h2>${product.name}</h2>
            <div class="product-rating" style="margin: 15px 0;">
                <span class="stars">${getStars(product.rating)}</span>
                <span class="rating-count">(${product.reviews} تقييم)</span>
            </div>
            <div class="price">
                ${product.price} ج.م
                ${product.oldPrice ? `<span style="font-size: 18px; color: #999; text-decoration: line-through; margin-right: 10px;">${product.oldPrice} ج.م</span>` : ''}
            </div>
            <p class="description">${product.description}</p>
            <ul class="features-list">
                ${product.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}
            </ul>
            <button class="btn-primary" onclick="addToCart(${product.id}); closeModal();" style="width: 100%; justify-content: center;">
                <i class="fas fa-shopping-cart"></i> أضف للسلة
            </button>
        </div>
    `;
    
    document.getElementById('modalOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    showToast('تمت إضافة المنتج للسلة!');
    
    // Animate button
    const btn = document.getElementById(`btn-${productId}`);
    if (btn) {
        btn.classList.add('added');
        btn.innerHTML = '<i class="fas fa-check"></i> تمت الإضافة';
        setTimeout(() => {
            btn.classList.remove('added');
            btn.innerHTML = '<i class="fas fa-shopping-cart"></i> أضف للسلة';
        }, 2000);
    }
}

// Update Cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-basket"></i>
                <h3>السلة فارغة</h3>
                <p>ابدأ التسوق واكتشف منتجات رائعة!</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${item.price} ج.م</div>
                    <div class="quantity-control">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)"><i class="fas fa-minus"></i></button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)"><i class="fas fa-plus"></i></button>
                    </div>
                </div>
                <i class="fas fa-trash remove-item" onclick="removeFromCart(${item.id})"></i>
            </div>
        `).join('');
    }
    
    cartTotal.textContent = totalPrice.toLocaleString() + ' ج.م';
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    showToast('تمت إزالة المنتج من السلة');
}

// Toggle Cart
function toggleCart() {
    const overlay = document.getElementById('cartOverlay');
    const sidebar = document.getElementById('cartSidebar');
    
    overlay.classList.toggle('active');
    sidebar.classList.toggle('active');
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showToast('السلة فارغة!', 'error');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`شكراً لطلبك! 🎉\n\nإجمالي الطلب: ${total.toLocaleString()} ج.م\n\n(في الموقع الحقيقي هنا هيتم توجيهك لبوابة الدفع)`);
    cart = [];
    updateCartUI();
    toggleCart();
    showToast('تم تأكيد الطلب بنجاح!');
}

// Show Toast
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.className = 'toast show ' + type;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Scroll to Products
function scrollToProducts() {
    document.getElementById('productsSection').scrollIntoView({ behavior: 'smooth' });
}

// Show Home
function showHome() {
    document.getElementById('heroSection').scrollIntoView({ behavior: 'smooth' });
}

// Show Login (Mock)
function showLogin() {
    alert('في الموقع الحقيقي هنا هيتم فتح نموذج تسجيل الدخول');
}

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
        if (document.getElementById('cartSidebar').classList.contains('active')) {
            toggleCart();
        }
    }
});