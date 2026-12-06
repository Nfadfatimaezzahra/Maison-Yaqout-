
// =============================================
// MAISON YAQOUT — CROCHET E-COMMERCE
// =============================================

// 1. PRODUCT DATABASE

const collections = [
    {
        id: "cardigans",
        name: "Cardigans",
        description: "Cozy layers, beautiful stitches and timeless style.",
        products: [
            { id: 1, name: "The Granny Square Cardigan", price: 450, image: "https://images.unsplash.com/photo-1679847628912-4c3e7402abc7?auto=format&fit=crop&w=1200&q=85", badge: "BESTSELLER", description: "A cozy oversized cardigan made with beautiful granny-square crochet details.", colors: ["Cream", "Mocha", "Brown"], sizes: ["S", "M", "L", "XL"] },
            { id: 2, name: "The Cloud Cardigan", price: 480, image: "https://c.p02.c4a.im/images/item/18057757/793137f95ba40be79fb7e1ff366f61f5a7acde2057a9a31eca86be44afa72dea?d=583x585", badge: "NEW", description: "A soft, relaxed crochet cardigan for everyday outfits.", colors: ["Ivory", "Beige", "Dusty Rose"], sizes: ["S", "M", "L", "XL"] }
        ]
    },
    {
        id: "hats",
        name: "Hats & Beanies",
        description: "Cute hats and cozy little statement pieces.",
        products: [
            { id: 3, name: "The Flower Beanie", price: 140, image: "https://files.ekmcdn.com/speedmaster/images/crochet-cotton-sun-bucket-hat-daisy-cotton-multi-coloured-flowers-%284%29-23057-p.png?v=6B54B578-290C-4363-9A0B-419A8F9BBFEB", badge: "POPULAR", description: "A playful crochet beanie decorated with handmade flowers.", colors: ["Cream", "Pink", "Brown"], sizes: ["Standard"] },
            { id: 4, name: "The Mini Bucket Hat", price: 120, image: "https://cdn.awsli.com.br/1576/1576273/produto/152978227/chapeu-de-croche-zmzsfi.jpg", badge: "NEW", description: "A cute crochet bucket hat with a soft handmade finish.", colors: ["Ivory", "Mocha", "Black"], sizes: ["Standard"] }
        ]
    },
    {
        id: "scarves",
        name: "Scarves",
        description: "Wrap yourself in soft handmade textures.",
        products: [
            { id: 5, name: "The Cozy Scarf", price: 180, image: "https://hobbii.com/cdn/shop/files/img-20250115-143328-01--1---1.jpg?v=1765495831", badge: "FAVORITE", description: "A soft crochet scarf with beautiful textured stitches.", colors: ["Cream", "Mocha", "Grey"], sizes: ["Standard"] },
            { id: 6, name: "The Granny Square Scarf", price: 200, image: "https://rodengray.com/cdn/shop/files/SongfortheMuteCrochetScarfinBeige1_8cf56afe-7431-4814-814f-ee1bf2678c59.jpg?v=1762814453&width=1920", badge: "HANDMADE", description: "A colorful granny-square scarf with a playful vintage feel.", colors: ["Multicolor", "Brown", "Pink"], sizes: ["Standard"] }
        ]
    },
    {
        id: "tops",
        name: "Sweaters & Tops",
        description: "Crochet fashion with personality.",
        products: [
            { id: 7, name: "The Everyday Sweater", price: 420, image: "https://levis.com.au/cdn/shop/files/levis-womens-hope-long-sleeve-crochet-pullover_0059S0006_1_CM_FV_aabf30f6-8fa9-4ea1-b9ca-09b815c47e12.jpg?v=1769504539&width=1445", badge: "BESTSELLER", description: "A relaxed crochet sweater for effortless everyday styling.", colors: ["Cream", "Brown", "Sage"], sizes: ["XS", "S", "M", "L", "XL"] },
            { id: 8, name: "The Summer Crochet Top", price: 250, image: "https://i.ebayimg.com/images/g/z58AAeSwwCBpcD7I/s-l1200.webp", badge: "NEW", description: "A lightweight crochet top for sunny days.", colors: ["Ivory", "Pink", "Yellow"], sizes: ["XS", "S", "M", "L"] }
        ]
    },
    {
        id: "sets",
        name: "Pants & Matching Sets",
        description: "Comfortable crochet outfits made to match.",
        products: [
            { id: 9, name: "The Crochet Pants", price: 380, image: "https://cdn.shopify.com/s/files/1/0293/9277/files/01-29-25_S5_48_FN24126A_Sand_RA_DO_14-37-11_54620_PXF.jpg?height=627&v=1738273030&width=1200", badge: "NEW", description: "Relaxed crochet trousers with a comfortable silhouette.", colors: ["Cream", "Mocha", "Brown"], sizes: ["S", "M", "L", "XL"] },
            { id: 10, name: "The Matching Set", price: 650, image: "https://images.asos-media.com/products/pantalones-blancos-de-pernera-ancha-de-punto-calado-de-asos-design-parte-de-un-conjunto/207939153-1-white?$n_640w$=&fit=constrain&wid=513", badge: "EXCLUSIVE", description: "A matching handmade crochet outfit for a complete look.", colors: ["Ivory", "Beige", "Brown"], sizes: ["S", "M", "L", "XL"] }
        ]
    },
    {
        id: "plushies",
        name: "Plushies & Amigurumi",
        description: "Little handmade friends to fall in love with.",
        products: [
            { id: 11, name: "Little Teddy", price: 150, image: "https://images.unsplash.com/photo-1753370474846-afc7a13defc4?auto=format&fit=crop&w=1200&q=85", badge: "CUTE PICK", description: "An adorable handmade crochet teddy bear.", colors: ["Cream", "Brown", "Pink"], sizes: ["Small", "Medium", "Large"] },
            { id: 12, name: "The Little Bunny", price: 170, image: "https://i.etsystatic.com/64490813/r/il/ee20e0/7777649237/il_800x800.7777649237_kn9u.jpg", badge: "BESTSELLER", description: "A sweet crochet bunny, perfect for gifting.", colors: ["White", "Pink", "Beige"], sizes: ["Small", "Medium", "Large"] }
        ]
    },
    {
        id: "bags",
        name: "Crochet Bags",
        description: "Handmade bags to carry your everyday essentials.",
        products: [
            { id: 13, name: "The Everyday Tote", price: 280, image: "https://flower.fs-storage.jp/fs2cabinet/gd1/gd14018/gd14018-s-04-dl.jpg", badge: "BESTSELLER", description: "A stylish everyday crochet tote bag.", colors: ["Cream", "Brown", "Multicolor"], sizes: ["Standard"] },
            { id: 14, name: "The Mini Shoulder Bag", price: 220, image: "https://lirioandco.com/cdn/shop/files/Lari-beige-product.webp?v=1750119005&width=1280", badge: "NEW", description: "A small and elegant crochet shoulder bag.", colors: ["Mocha", "Ivory", "Pink"], sizes: ["Standard"] }
        ]
    },
    {
        id: "bandanas",
        name: "Bandanas",
        description: "Little crochet details for your everyday look.",
        products: [
            { id: 15, name: "The Flower Bandana", price: 100, image: "https://i.etsystatic.com/16393860/r/il/c08d71/6655539391/il_fullxfull.6655539391_ohok.jpg", badge: "POPULAR", description: "A delicate crochet bandana with flower details.", colors: ["Cream", "Pink", "Yellow"], sizes: ["Standard"] },
            { id: 16, name: "The Classic Bandana", price: 90, image: "https://www.idee-shop.com/media/fc/0e/a0/1769464695/1388741-DNM_15-5210_pp_MD_Q.jpg", badge: "HANDMADE", description: "A simple and timeless crochet bandana.", colors: ["White", "Black", "Brown"], sizes: ["Standard"] }
        ]
    },
    {
        id: "accessories",
        name: "Crochet Accessories",
        description: "Small details, endless personality.",
        products: [
            { id: 17, name: "The Flower Keychain", price: 65, image: "https://cdn01.pinkoi.com/product/ZMFjMxrT/0/800x0.jpg", badge: "CUTE PICK", description: "A tiny crochet flower to decorate your keys or bag.", colors: ["Pink", "Yellow", "Cream"], sizes: ["Standard"] },
            { id: 18, name: "The Crochet Scrunchie", price: 55, image: "https://images.unsplash.com/photo-1682953307762-a640d8dbd659?auto=format&fit=crop&w=1200&q=85", badge: "HANDMADE", description: "A soft handmade crochet scrunchie.", colors: ["Cream", "Brown", "Rose"], sizes: ["Standard"] }
        ]
    },
    {
        id: "home-decor",
        name: "Home & Lifestyle",
        description: "Bring a little handmade warmth into your space.",
        products: [
            { id: 19, name: "The Crochet Cushion", price: 190, image: "https://cdn.shopify.com/s/files/1/0218/3902/0096/files/20250619_1235_Colorful_Crochet_Decor_simple_compose_01jy3rjga7et4ry6wj3vcc97q8.jpg?v=1750325778", badge: "NEW", description: "A decorative crochet cushion for a cozy home.", colors: ["Cream", "Beige", "Brown"], sizes: ["Standard"] },
            { id: 20, name: "The Crochet Coasters", price: 75, image: "https://www.yarnspirations.com/cdn/shop/products/RHC0537-014483M.jpg?v=1687453347&width=832", badge: "HANDMADE", description: "A set of handmade crochet coasters.", colors: ["Cream", "Mocha", "Multicolor"], sizes: ["Set of 4"] }
        ]
    }
];


// 2. GLOBAL VARIABLES

const allProducts = collections.flatMap(collection =>
    collection.products.map(product => ({
        ...product,
        category: collection.name
    }))
);

let cart = [];
let wishlist = [];
let selectedProduct = null;


// 3. HTML ELEMENTS

const catalogSections = document.getElementById("catalogSections");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const productModal = document.getElementById("productModal");
const productModalContent = document.getElementById("productModalContent");

const fallbackImage = "https://images.unsplash.com/photo-1682953307762-a640d8dbd659?auto=format&fit=crop&w=1200&q=85";


// 4. DISPLAY COLLECTIONS

function displayCollections() {
    if (!catalogSections) return;
    catalogSections.innerHTML = "";
    const selectedCategory = document.body.dataset.category || "";
    const visibleCollections = selectedCategory
        ? collections.filter(collection => collection.id === selectedCategory)
        : collections;

    visibleCollections.forEach(collection => {
        const section = document.createElement("section");
        section.classList.add("collection-section");
        if (selectedCategory === collection.id) section.classList.add("current-category");
        section.id = collection.id;

        const heading = document.createElement("div");
        heading.classList.add("collection-heading");

        heading.innerHTML = `
            <p class="eyebrow">MAISON YAQOUT / COLLECTION</p>
            <h2>${collection.name}</h2>
            <p>${collection.description}</p>
        `;

        const productGrid = document.createElement("div");
        productGrid.classList.add("collection-products");

        collection.products.forEach(product => {
            productGrid.appendChild(createProductCard(product, collection.name));
        });

        section.appendChild(heading);
        section.appendChild(productGrid);
        catalogSections.appendChild(section);
    });
}



// 4A. SHOW CATEGORY IMAGE CARDS
function displayCategoryShowcase() {
    const showcase = document.getElementById("categoryShowcase");
    if (!showcase) return;

    showcase.innerHTML = "";
    collections.forEach(collection => {
        const firstProduct = collection.products[0];
        const tile = document.createElement("a");
        tile.className = "category-tile";
        tile.href = `${collection.id}.html`;
        tile.innerHTML = `
            <img src="${firstProduct.image}" alt="${collection.name}" loading="lazy"
                 onerror="this.onerror=null; this.src='${fallbackImage}'">
            <span>${collection.name} ↗</span>
        `;
        showcase.appendChild(tile);
    });
}

// 4B. SHOW A CURATED BESTSELLERS EDIT
function displayBestsellers() {
    const grid = document.getElementById("bestsellerGrid");
    if (!grid) return;

    const featuredIds = [1, 3, 7, 11, 13, 17];
    const featuredProducts = allProducts.filter(product => featuredIds.includes(product.id));
    grid.innerHTML = "";

    featuredProducts.forEach(product => {
        grid.appendChild(createProductCard(product, product.category));
    });
}

// 5. CREATE PRODUCT CARD

function createProductCard(product, category) {
    const card = document.createElement("article");
    card.classList.add("product-card");

    card.innerHTML = `
        <div class="product-image" data-action="details" data-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" loading="lazy"
                 onerror="this.onerror=null; this.src='${fallbackImage}'">

            <span class="product-badge">${product.badge}</span>

            <button class="wishlist-btn ${wishlist.includes(product.id) ? "active" : ""}"
                    data-action="wishlist" data-id="${product.id}"
                    aria-label="Add to wishlist">
                ${wishlist.includes(product.id) ? "♥" : "♡"}
            </button>
        </div>

        <div class="product-info">
            <p class="product-category">${category}</p>
            <h3 data-action="details" data-id="${product.id}">${product.name}</h3>
            <p class="product-price">${product.price} DH</p>

            <button class="product-view-btn" data-action="details"
                    data-id="${product.id}">
                VIEW DETAILS
            </button>

            <button class="add-btn" data-action="add" data-id="${product.id}">
                ADD TO BAG +
            </button>
        </div>
    `;

    return card;
}


// 6. PRODUCT DETAILS

function openProductDetails(id) {
    selectedProduct = allProducts.find(product => product.id === id);
    if (!selectedProduct) return;

    productModalContent.innerHTML = `
        <div class="modal-product-layout">
            <div class="modal-product-image">
                <img src="${selectedProduct.image}" alt="${selectedProduct.name}"
                     onerror="this.onerror=null; this.src='${fallbackImage}'">
            </div>

            <div class="modal-product-info">
                <p class="eyebrow">${selectedProduct.category}</p>
                <h2>${selectedProduct.name}</h2>
                <p class="modal-price">${selectedProduct.price} DH</p>
                <p>${selectedProduct.description}</p>

                <label class="option-label" for="productColor">CHOOSE YOUR COLOR</label>
                <select id="productColor" class="option-select">
                    ${selectedProduct.colors.map(color =>
                        `<option value="${color}">${color}</option>`
                    ).join("")}
                </select>

                <label class="option-label" for="productSize">CHOOSE YOUR SIZE</label>
                <select id="productSize" class="option-select">
                    ${selectedProduct.sizes.map(size =>
                        `<option value="${size}">${size}</option>`
                    ).join("")}
                </select>

                <button class="primary-btn" id="modalAddBtn">
                    ADD TO BAG — ${selectedProduct.price} DH
                </button>
            </div>
        </div>
    `;

    productModal.classList.add("open");
    document.body.classList.add("no-scroll");
}

function closeProductDetails() {
    productModal.classList.remove("open");
    document.body.classList.remove("no-scroll");
}

document.getElementById("closeProductModal")
    .addEventListener("click", closeProductDetails);

productModal.addEventListener("click", event => {
    if (event.target === productModal) closeProductDetails();
});

productModalContent.addEventListener("click", event => {
    if (event.target.id === "modalAddBtn") {
        const color = document.getElementById("productColor").value;
        const size = document.getElementById("productSize").value;

        addToCart(selectedProduct, color, size);
        closeProductDetails();
        openCart();
    }
});


// 7. ADD PRODUCTS TO CART

function addToCart(product, color = product.colors[0], size = product.sizes[0]) {
    const existingItem = cart.find(item =>
        item.id === product.id &&
        item.color === color &&
        item.size === size
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            color,
            size,
            quantity: 1
        });
    }

    updateCart();
}

if (catalogSections) catalogSections.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;
    const product = allProducts.find(item => item.id === id);
    if (!product) return;

    if (action === "add") {
        addToCart(product);
        openCart();
    }

    if (action === "details") openProductDetails(id);
    if (action === "wishlist") toggleWishlist(id);
});


// 8. UPDATE CART

function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;
    let quantity = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        quantity += item.quantity;

        const div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}"
                 onerror="this.onerror=null; this.src='${fallbackImage}'">

            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.price} DH</p>
                <p>${item.color} · ${item.size}</p>

                <div class="quantity-controls">
                    <button data-action="decrease" data-id="${item.id}"
                            data-color="${item.color}" data-size="${item.size}">−</button>
                    <span>${item.quantity}</span>
                    <button data-action="increase" data-id="${item.id}"
                            data-color="${item.color}" data-size="${item.size}">+</button>
                </div>
            </div>

            <button class="remove-btn" data-action="remove"
                    data-id="${item.id}" data-color="${item.color}"
                    data-size="${item.size}">REMOVE</button>
        `;

        cartItems.appendChild(div);
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your bag is waiting for something lovely ♡</p>";
    }

    cartCount.textContent = quantity;
    cartTotal.textContent = total + " DH";
}


// 9. CART QUANTITY AND REMOVE

cartItems.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const id = Number(button.dataset.id);
    const color = button.dataset.color;
    const size = button.dataset.size;

    const item = cart.find(product =>
        product.id === id &&
        product.color === color &&
        product.size === size
    );

    if (!item) return;

    if (button.dataset.action === "increase") item.quantity++;

    if (button.dataset.action === "decrease") {
        item.quantity--;
        if (item.quantity <= 0) {
            cart = cart.filter(product => product !== item);
        }
    }

    if (button.dataset.action === "remove") {
        cart = cart.filter(product => product !== item);
    }

    updateCart();
});


// 10. OPEN / CLOSE CART

function openCart() {
    cartOverlay.classList.add("open");
    document.body.classList.add("no-scroll");
}

function closeCartPanel() {
    cartOverlay.classList.remove("open");
    document.body.classList.remove("no-scroll");
}

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCartPanel);

cartOverlay.addEventListener("click", event => {
    if (event.target === cartOverlay) closeCartPanel();
});


// 11. WISHLIST

function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
    } else {
        wishlist.push(id);
    }

    updateWishlist();
    displayCollections();

    if (document.getElementById("wishlistOverlay").classList.contains("open")) {
        displayWishlist();
    }
}

function updateWishlist() {
    document.getElementById("wishlistCount").textContent = wishlist.length;
}

function displayWishlist() {
    const wishlistItems = document.getElementById("wishlistItems");
    wishlistItems.innerHTML = "";

    const savedProducts = allProducts.filter(product =>
        wishlist.includes(product.id)
    );

    if (savedProducts.length === 0) {
        wishlistItems.innerHTML = "<p>Your wishlist is waiting for some love ♡</p>";
        return;
    }

    savedProducts.forEach(product => {
        const div = document.createElement("div");
        div.classList.add("wishlist-item");

        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}"
                 onerror="this.onerror=null; this.src='${fallbackImage}'">

            <div class="wishlist-item-info">
                <h4>${product.name}</h4>
                <p>${product.price} DH</p>
                <button class="wishlist-remove" data-id="${product.id}">REMOVE</button>
            </div>
        `;

        wishlistItems.appendChild(div);
    });
}

document.getElementById("wishlistBtn").addEventListener("click", () => {
    displayWishlist();
    document.getElementById("wishlistOverlay").classList.add("open");
    document.body.classList.add("no-scroll");
});

document.getElementById("closeWishlist").addEventListener("click", () => {
    document.getElementById("wishlistOverlay").classList.remove("open");
    document.body.classList.remove("no-scroll");
});

document.getElementById("wishlistItems").addEventListener("click", event => {
    const button = event.target.closest(".wishlist-remove");
    if (!button) return;

    const id = Number(button.dataset.id);
    wishlist = wishlist.filter(item => item !== id);

    updateWishlist();
    displayWishlist();
    displayCollections();
});


// 12. SEARCH PRODUCTS

document.getElementById("searchBtn").addEventListener("click", () => {
    const searchTerm = prompt("What crochet piece are you looking for?");
    if (searchTerm === null) return;

    const term = searchTerm.trim().toLowerCase();
    if (!term) return;

    const results = document.getElementById("searchResults");
    const searchGrid = document.getElementById("searchGrid");

    const matchingProducts = allProducts.filter(product =>
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term)
    );

    searchGrid.innerHTML = "";

    if (matchingProducts.length === 0) {
        searchGrid.innerHTML = "<p>No crochet pieces found. Try another search ♡</p>";
    } else {
        matchingProducts.forEach(product => {
            searchGrid.appendChild(createProductCard(product, product.category));
        });
    }

    results.hidden = false;
    results.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("clearSearch").addEventListener("click", () => {
    document.getElementById("searchResults").hidden = true;
    document.getElementById("searchGrid").innerHTML = "";
});

document.getElementById("searchGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const id = Number(button.dataset.id);
    const product = allProducts.find(item => item.id === id);
    if (!product) return;

    if (button.dataset.action === "add") {
        addToCart(product);
        openCart();
    }

    if (button.dataset.action === "details") openProductDetails(id);
    if (button.dataset.action === "wishlist") toggleWishlist(id);
});


// 13. MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("show");
    menuBtn.textContent = navbar.classList.contains("show") ? "✕" : "☰";
});

navbar.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("show");
        menuBtn.textContent = "☰";
    });
});


// 14. CUSTOM ORDER FORM — WHATSAPP

const MAISON_YAQOUT_WHATSAPP = "212634536733";

document.getElementById("customForm").addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const category = document.getElementById("customCategory").value;
    const description = document.getElementById("customDescription").value.trim();
    const message = document.getElementById("customMessage");

    const orderMessage = [
        "Hello Maison Yaqout! ♡",
        "",
        "I'd like to request a custom crochet piece.",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Product: ${category}`,
        `Description: ${description}`,
        "",
        "Please let me know the price and estimated delivery time. Thank you!"
    ].join("\n");

    const whatsappUrl =
        `https://wa.me/${MAISON_YAQOUT_WHATSAPP}?text=${encodeURIComponent(orderMessage)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    message.textContent =
        "Your request is ready in WhatsApp ♡ Please press Send there to submit it.";
    event.target.reset();
});

// 15. NEWSLETTER

document.getElementById("newsletterForm").addEventListener("submit", event => {
    event.preventDefault();

    document.getElementById("newsletterMessage").textContent =
        "Thank you for joining the Maison Yaqout family ♡";

    event.target.reset();
});


// 16. CHECKOUT — WHATSAPP ORDER

document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your shopping bag is empty!");
        return;
    }

    const orderSummary = cart.map((item, index) =>
        `${index + 1}. ${item.name}\n   Color: ${item.color}\n   Size: ${item.size}\n   Quantity: ${item.quantity}\n   Price: ${item.price * item.quantity} DH`
    ).join("\n\n");

    const total = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0
    );

    const orderMessage = [
        "Hello Maison Yaqout! ♡",
        "",
        "I'd like to place an order:",
        "",
        orderSummary,
        "",
        `TOTAL: ${total} DH`,
        "",
        "Delivery fees to be confirmed.",
        "Please contact me to confirm availability and delivery details.",
        "",
        "Thank you!"
    ].join("\n");

    const whatsappUrl =
        `https://wa.me/${MAISON_YAQOUT_WHATSAPP}?text=${encodeURIComponent(orderMessage)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

// 17. INITIALIZE

displayCategoryShowcase();
displayBestsellers();
displayCollections();
if (document.body.dataset.category) {
    const activeCollection = collections.find(item => item.id === document.body.dataset.category);
    if (activeCollection) document.title = `${activeCollection.name} | Maison Yaqout`;
}
updateCart();
updateWishlist();

console.log("Maison Yaqout is ready ♡");


// =====================================================
// MAISON YAQOUT — FALLING LEAVES (HERO ONLY)
// Product, cart, wishlist and search logic above is unchanged.
// =====================================================

(() => {
    const leafLayer = document.getElementById("leafLayer");

    if (!leafLayer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const leafColors = [
        "#B98E83",
        "#C3A68B",
        "#A69A78",
        "#DCC7B4",
        "#98745D"
    ];

    const numberOfLeaves = window.innerWidth < 768 ? 4 : 11;

    for (let i = 0; i < numberOfLeaves; i++) {
        const leaf = document.createElement("span");
        leaf.className = "falling-leaf";

        leaf.style.setProperty("--left", `${Math.random() * 100}%`);
        leaf.style.setProperty("--size", `${9 + Math.random() * 8}px`);
        leaf.style.setProperty("--duration", `${14 + Math.random() * 10}s`);
        leaf.style.setProperty("--delay", `${Math.random() * -24}s`);
        leaf.style.setProperty("--drift", `${-65 + Math.random() * 130}px`);
        leaf.style.setProperty(
            "--leaf-color",
            leafColors[Math.floor(Math.random() * leafColors.length)]
        );

        leafLayer.appendChild(leaf);
    }
})();
