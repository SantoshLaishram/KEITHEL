/* =====================================
   KEITHEL - PRODUCT DATABASE
===================================== */

const product = [
    {
        id: 1,
        name: "Highland Roast",
        price: 695,
        oldPrice: 999,
        category: "glocery",
        stock: 12,
        rating: "4.5",
        reviews: "12k+",
        discount: "40%",
        image: "highland roast Whole bean coffe.png"
    },

    {
        id: 2,
        name: "pure wildflower honey",
        price: 999,
        oldPrice: 1999,
        category: "glocery",
        stock: 8,
        rating: "4.6",
        reviews: "8k+",
        discount: "50%",
        image: "pure wildflower honey.png"
    },

    {
        id: 3,
        name: "oragnic rolled oats",
        price: 599,
        oldPrice: 1299,
        category: "glocery",
        stock: 6,
        rating: "4.4",
        reviews: "6k+",
        discount: "45%",
        image: "oragnic rolled oats.png"
    },

    {
        id: 4,
        name: "tera nostra",
        price: 1299,
        oldPrice: 1999,
        category: "glocery",
        stock: 5,
        rating: "4.3",
        reviews: "5k+",
        discount: "35%",
        image: "tera nostra.png"
    },
     {
        id: 5,
        name: "Slim Travel Backpack ",
        price: 1499,
        oldPrice: 2399,
        category: "Fashion",
        stock: 5,
        rating: "4.3",
        reviews: "5k+",
        discount: "35%",
        image: "Slim Travel Backpack _ Travelpro x Travel + Leisure.jpg"
    },
     {
        id: 6,
        name: "Luxury Blank Hood ",
        price: 999,
        oldPrice: 1499,
        category: "Fashion",
        stock: 5,
        rating: "4.3",
        reviews: "5k+",
        discount: "35%",
        image: "Luxury Blank Hood - Navy – PRIVACY .jpg"
    }, 
    {
        id: 7,
        name: "Smartwatch",
        price: 1299,
        oldPrice: 1999,
        category: "electronic",
        stock: 5,
        rating: "4.3",
        reviews: "5k+",
        discount: "35%",
        image: "Smartwatch.jpg"
    }, 
    {
        id: 8,
        name: "Lips_tip",
        price: 1299,
        oldPrice: 1999,
        category: "beauty",
        stock: 5,
        rating: "4.3",
        reviews: "5k+",
        discount: "35%",
        image: "lips_tip.jpg"
    },
     {
        id: 9,
        name: "3 Seater Beige Fabric Sofa",
        price: 2499,
        oldPrice: 2999,
        category: "Home & Living",
        stock: 5,
        rating: "4.3",
        reviews: "5k+",
        discount: "35%",
        image: "3 Seater Beige Fabric Sofa.jpg"
    },
     {
        id: 10,
        name: "Producto_ Audífonos inalámbricos  de Tus compras _️  _ Mitienda Uruguay.jpg",
        price: 2299,
        oldPrice: 3999,
        category: "electronic",
        stock: 5,
        rating: "4.3",
        reviews: "5k+",
        discount: "35%",
        image: "Producto_ Audífonos inalámbricos  de Tus compras _️  _ Mitienda Uruguay.jpg"
    },
     {
        id: 11,
        name: "Chakhao",
        price: 129,
        oldPrice: 199,
        category: "glocery",
        stock: 5,
        rating: "4.3",
        reviews: "5k+",
        discount: "35%",
        image: "CHAKHAO.png"
    },
    

    
];


/* =====================================
   LOCAL STORAGE
===================================== */

let savedStock = JSON.parse(localStorage.getItem("keithelStock"));

if (Array.isArray(savedStock)) {
    product.forEach(item => {
        const savedItem = savedStock.find(p => p.id === item.id);

        if (savedItem && Number.isInteger(savedItem.stock) && savedItem.stock >= 0) {
            item.stock = savedItem.stock;
        }
    });
}

let cart = JSON.parse(localStorage.getItem("keithelCart")) || [];

cart = Array.isArray(cart) ? cart : [];

function saveCart() {
    localStorage.setItem("keithelCart", JSON.stringify(cart));
}

function saveStock() {
    localStorage.setItem(
        "keithelStock",
        JSON.stringify(product.map(item => ({
            id: item.id,
            stock: item.stock
        })))
    );
}


/* =====================================
   HTML ELEMENTS
===================================== */

const products = document.querySelector("#trending-product");
const searchInput = document.querySelector("#product-search");

const cartIcon = document.querySelector("#cart-icon");
const cartContainer = document.querySelector("#cart-container");
const cartOverlay = document.querySelector("#cart-overlay");
const closeCart = document.querySelector("#close-cart");

const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartTotal = document.querySelector("#cart-total");
const checkoutButton = document.querySelector("#checkout");


/* =====================================
   CURRENCY FORMAT
===================================== */

function formatPrice(amount) {
    return "₹" + amount.toLocaleString("en-IN");
}


/* =====================================
   PRODUCT CARD
===================================== */

function createCard(item) {

    let stockClass = "stock-in";
    let stockText = `${item.stock} In Stock`;

    if (item.stock === 0) {
        stockClass = "stock-out";
        stockText = "Out of Stock";
    } else if (item.stock <= 5) {
        stockClass = "stock-low";
        stockText = `Only ${item.stock} left`;
    }

    return `
        <div class="product-card">

            <div class="product-image">

                <span class="discount">
                    ${item.discount} OFF
                </span>

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    onerror="this.style.display='none'"
                >

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${item.category}
                </span>

                <h3>${item.name}</h3>

                <div class="rating">
                    ★ ${item.rating}
                    <span>(${item.reviews})</span>
                </div>

                <div class="price">
                    <span class="current-price">
                        ${formatPrice(item.price)}
                    </span>

                    <span class="old-price">
                        ${formatPrice(item.oldPrice)}
                    </span>
                </div>

                <div class="stock-info ${stockClass}">
                    ${stockText}
                </div>

                <button
                    class="add-cart-button"
                    data-id="${item.id}"
                    ${item.stock === 0 ? "disabled" : ""}
                >
                    ${item.stock === 0 ? "Out of Stock" : "Add to Cart"}
                </button>

            </div>

        </div>
    `;
}


/* =====================================
   DISPLAY PRODUCTS
===================================== */

function renderProduct(list) {

    if (list.length === 0) {
        products.innerHTML = `
            <div class="no-products">
                No products found.
            </div>
        `;
        return;
    }

    products.innerHTML = list.map(createCard).join("");
}

renderProduct(product);


/* =====================================
   PRODUCT SEARCH
===================================== */

searchInput.addEventListener("input", function () {

    const searchValue = this.value.toLowerCase().trim();

    const filteredProducts = product.filter(item => {

        return (
            item.name.toLowerCase().includes(searchValue) ||
            item.category.toLowerCase().includes(searchValue)
        );

    });

    renderProduct(filteredProducts);

});


/* =====================================
   ADD TO CART
===================================== */

products.addEventListener("click", function (event) {

    const button = event.target.closest(".add-cart-button");

    if (!button) return;

    const productId = Number(button.dataset.id);

    const selectedProduct = product.find(
        item => item.id === productId
    );

    if (!selectedProduct || selectedProduct.stock <= 0) {
        alert("This product is out of stock.");
        return;
    }

    const existingItem = cart.find(
        item => item.id === productId
    );

    const currentQuantity = existingItem ? existingItem.quantity : 0;

    if (currentQuantity >= selectedProduct.stock) {
        alert("You cannot add more than the available stock.");
        return;
    }

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    saveCart();
    renderCart();

});






function renderCart() {

    let totalQuantity = 0;
    let totalPrice = 0;

    cart = cart.filter(cartItem => {
        const item = product.find(p => p.id === cartItem.id);

        return (
            item &&
            Number.isInteger(cartItem.quantity) &&
            cartItem.quantity > 0
        );
    });

    cart.forEach(cartItem => {

        const item = product.find(
            p => p.id === cartItem.id
        );

        if (!item) return;

        totalQuantity += cartItem.quantity;

        totalPrice += item.price * cartItem.quantity;

    });

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = formatPrice(totalPrice);

    checkoutButton.disabled = cart.length === 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h2>🛒</h2>
                <p>Your cart is empty.</p>
                <p>Start adding your favourite products!</p>
            </div>
        `;

        saveCart();
        return;
    }

    cartItems.innerHTML = cart.map(cartItem => {

        const item = product.find(
            p => p.id === cartItem.id
        );

        if (!item) return "";

        

    }).join("");

    saveCart();
}




function renderInventory() {

    const totalProducts = product.length;

    const totalStock = product.reduce(
        (sum, item) => sum + item.stock,
        0
    );

    const inStock = product.filter(
        item => item.stock > 5
    ).length;

    const lowStock = product.filter(
        item => item.stock > 0 && item.stock <= 5
    ).length;

    const outStock = product.filter(
        item => item.stock === 0
    ).length;

    const inventoryValue = product.reduce(
        (sum, item) => sum + (item.price * item.stock),
        0
    );

    document.querySelector("#total-products").textContent =
        totalProducts;

    document.querySelector("#total-stock").textContent =
        totalStock;

    document.querySelector("#in-stock").textContent =
        inStock;

    document.querySelector("#low-stock").textContent =
        lowStock;

    document.querySelector("#out-stock").textContent =
        outStock;

    document.querySelector("#inventory-value").textContent =
        formatPrice(inventoryValue);


    const inventoryList = document.querySelector("#inventory-list");

    inventoryList.innerHTML = product.map(item => {

        let status = "";

        if (item.stock === 0) {

            status = `<span class="stock-out">Out of Stock</span>`;

        } else if (item.stock <= 5) {

            status = `<span class="stock-low">Low Stock</span>`;

        } else {

            status = `<span class="stock-in">In Stock</span>`;

        }

        const stockValue = item.price * item.stock;

        return `
            <tr>
                <td>${item.name}</td>

                <td>${formatPrice(item.price)}</td>

                <td>${item.stock} units</td>

                <td>${formatPrice(stockValue)}</td>

                <td>${status}</td>
            </tr>
        `;

    }).join("");

}





renderInventory();






