/***********************
 FARM PICK - SCRIPT.JS
************************/

/* ======================
   LOGIN CHECK
====================== */
function requireLogin() {
    let user = localStorage.getItem("farmpickUser");
    if (!user) {
        window.location.href = "login.html";
    }
}

/* ======================
   SHOW USER
====================== */
document.addEventListener("DOMContentLoaded", () => {
    let user = localStorage.getItem("farmpickUser");

    let userBox = document.getElementById("userBox");
    if (userBox) {
        if (user) {
            userBox.innerHTML =
                `👋 Hi, <b>${user}</b> | <a href="#" onclick="logout()">Logout</a>`;
        } else {
            userBox.innerHTML = `<a href="login.html">Login</a>`;
        }
    }

    let ordersLink = document.getElementById("ordersLink");
    if (ordersLink && user) {
        ordersLink.style.display = "inline";
    }

    updateCartCount();
});

/* ======================
   LOGOUT
====================== */
function logout() {
    localStorage.removeItem("farmpickUser");
    localStorage.removeItem("farmpickCart");
    localStorage.removeItem("farmpickTotal");
    window.location.href = "login.html";
}

/* ======================
   LOGIN
====================== */
function login() {
    let username = document.getElementById("username")?.value.trim();
    let password = document.getElementById("password")?.value.trim();
    let errorMsg = document.getElementById("errorMsg");

    if (!username || !password) {
        if (errorMsg) {
            errorMsg.innerText = "All fields are required";
            errorMsg.style.display = "block";
        }
        return;
    }

    localStorage.setItem("farmpickUser", username);
    window.location.href = "index.html";
}

/* ======================
   CART HELPERS
====================== */
function getCart() {
    return JSON.parse(localStorage.getItem("farmpickCart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("farmpickCart", JSON.stringify(cart));
}

function updateCartCount() {
    let cart = getCart();
    let count = cart.reduce((sum, item) => sum + item.qty, 0);
    let badge = document.getElementById("cartCount");
    if (badge) badge.innerText = count;
}

/* ======================
   ADD TO CART
====================== */
function addToCart(name, price) {
    let cart = getCart();
    let item = cart.find(p => p.name === name);

    if (item) {
        item.qty += 1;
    } else {
        cart.push({ name, price, qty: 1 });
    }

    saveCart(cart);
    updateCartCount();
}

/* ======================
   LOAD CART
====================== */
function loadCart() {
    let cartItems = document.getElementById("cartItems");
    let totalEl = document.getElementById("total");
    let cart = getCart();

    if (!cartItems || !totalEl) return;

    cartItems.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty 🛒</p>";
        totalEl.innerText = "0";
        localStorage.setItem("farmpickTotal", 0);
        return;
    }

    cart.forEach((item, index) => {
        total += item.price * item.qty;

        cartItems.innerHTML += `
          <div class="cart-item">
              <div class="cart-product">
                  <span>${item.name}</span>
              </div>

              <div class="cart-qty">
                  <button onclick="changeQty(${index}, -1)">−</button>
                  <span>${item.qty}</span>
                  <button onclick="changeQty(${index}, 1)">+</button>
              </div>

              <div class="cart-price">
                  ₹${item.price * item.qty}
                  <span class="remove" onclick="removeItem(${index})">🗑</span>
              </div>
          </div>
        `;
    });

    totalEl.innerText = total;

    
    localStorage.setItem("farmpickTotal", total);
}

/* ======================
   CHANGE QTY
====================== */
function changeQty(index, value) {
    let cart = getCart();
    cart[index].qty += value;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    saveCart(cart);
    updateCartCount();
    loadCart();
}

function removeItem(index) {
    let cart = getCart();
    cart.splice(index, 1);

    saveCart(cart);
    updateCartCount();
    loadCart();
}


function loadCheckoutTotal() {
    let itemsTotal = parseInt(localStorage.getItem("farmpickTotal")) || 0;
    let deliveryFee = 20;
    let grandTotal = itemsTotal + deliveryFee;

    let itemsEl = document.getElementById("checkoutTotal");
    let grandEl = document.getElementById("grandTotal");

    if (itemsEl) itemsEl.innerText = itemsTotal;
    if (grandEl) grandEl.innerText = grandTotal;
}

/* ======================
   PLACE ORDER
====================== */
function placeOrder() {
    let cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty");
        return;
    }

   
    let itemsTotal = Number(localStorage.getItem("farmpickTotal")) || 0;
    let deliveryFee = 20;
    let grandTotal = itemsTotal + deliveryFee;

    
    let paymentMethod = document.querySelector('input[name="payment"]:checked');
    let paymentText = paymentMethod ? paymentMethod.nextElementSibling.innerText : "Cash on Delivery";

    
    localStorage.setItem("lastOrderTotal", grandTotal);
    localStorage.setItem("lastOrderPayment", paymentText);

    
    localStorage.removeItem("farmpickCart");
    localStorage.removeItem("farmpickTotal");

    window.location.href = "order-success.html";
}


/* ======================
   ORDER SUCCESS TOTAL
====================== */
function loadOrderTotal() {
    let total = localStorage.getItem("lastOrderTotal") || 0;
    let payment = localStorage.getItem("lastOrderPayment") || "Cash on Delivery";

    let totalEl = document.getElementById("orderTotal");
    let paymentEl = document.getElementById("orderPayment");

    if (totalEl) totalEl.innerText = total;
    if (paymentEl) paymentEl.innerText = payment;
}


/* ======================
   CATEGORY NAVIGATION
====================== */
function goToCategory(category) {
    window.location.href = `products.html?category=${category}`;
}

/* ======================
   PRODUCT DATA
====================== */
const allProducts = [
    { name: "Apple", price: 120, category: "fruits", img:"images/apple.jpg"},
    { name: "Banana", price: 50, category: "fruits", img: "images/banana.jpg" },
    { name: "Orange", price: 90, category: "fruits", img: "images/orange.jpg" },
    { name: "grapes", price: 100, category: "fruits", img: "images/grapes.jpg" },
    { name: "papaya", price: 70, category: "fruits", img: "images/papaya.jpg" },

    { name: "Tomato", price: 120, category: "vegetables", img: "images/tomato.jpg" },
    { name: "onion", price: 140, category: "vegetables", img: "images/onion.jpg" },
    { name: "Potato", price: 60, category: "vegetables", img: "images/potato.jpg" },
    { name: "carrot", price: 30, category: "vegetables", img: "images/carrot.jpg" },
    { name: "Beetroot", price: 40, category: "vegetables", img: "images/beetroot.jpg" },

    { name: "Milk", price: 30, category: "dairy", img: "images/milk.jpg" },
    { name: "curd", price: 10, category: "dairy", img: "images/curd.jpg" },
    { name: "butter", price: 50, category: "dairy", img: "images/butter.jpg" },
    { name: "paneer", price: 80, category: "dairy", img: "images/paneer.jpg" },
    { name: "Cheese", price: 150, category: "dairy", img: "images/cheese.jpg" },

    { name: "Rice", price: 65, category: "groceries", img: "images/rice.jpg" },
    { name: "salt", price: 15, category: "groceries", img: "images/salt.jpg" },
    { name: "sugar", price: 35, category: "groceries", img: "images/sugar.jpg" },
    { name: "Cooking Oil(sunflower)", price: 125, category: "groceries", img: "images/cookingoil.jpg" },
    { name: "Wheat Flour (Atta)", price: 45, category: "groceries", img: "images/wheat.jpg" },

    { name: "Chips", price: 20, category: "snacks", img: "images/chips.jpg" },
    { name: "Chocolates", price: 35, category: "snacks", img: "images/chokcolate.jpg" },
    { name: "Soft Drinks", price: 40, category: "snacks", img: "images/softdrinks.jpg" },
    { name: "Biscuits", price: 50, category: "snacks", img: "images/biscuit.jpg" },

    { name: "Bread", price: 50, category: "bakery", img: "images/bread.jpg" },
    { name: "rusk", price:40, category: "bakery", img: "images/rusk.jpg" },
    { name: "Cornflakes", price: 80, category: "bakery", img: "images/cornflake.jpg" },
    { name: "Oats", price: 90, category: "bakery", img: "images/oats.jpg" },
];

/* ======================
   FILTER PRODUCTS
====================== */
function filterProducts(category, btn = null) {
    const list = document.getElementById("productsList");
    if (!list) return;

    list.innerHTML = "";

    document.querySelectorAll(".category-filter button")
        .forEach(b => b.classList.remove("active"));

    if (btn) btn.classList.add("active");

    const filtered =
        category === "all"
            ? allProducts
            : allProducts.filter(p => p.category === category);

    filtered.forEach(p => {
        list.innerHTML += `
            <div class="product-card">
                <img src="${p.img}">
                <h4>${p.name}</h4>
                <p>₹${p.price}</p>
                <div class="price">
                    <span>₹${p.price}</span>
                    <button onclick="addToCart('${p.name}', ${p.price})">Add</button>
                </div>
            </div>
        `;
    });
}

document.addEventListener("DOMContentLoaded", () => {
    filterProducts("all");
    loadCheckoutTotal();
    loadOrderTotal();
});

function toggleChat() {
    const box = document.getElementById("chatBox");
    box.style.display = box.style.display === "flex" ? "none" : "flex";
}

function sendMessage() {
    const input = document.getElementById("chatInput");
    const body = document.getElementById("chatBody");
    const msg = input.value.trim();

    if (!msg) return;

    body.innerHTML += `<div class="msg user">${msg}</div>`;
    input.value = "";
    body.scrollTop = body.scrollHeight;

    const text = msg.toLowerCase();

    let reply = "";

    /* =========================
       GROCERY RELATED KEYWORDS
    ========================= */

    if (
        text.includes("delivery") ||
        text.includes("time") ||
        text.includes("when")
    ) {
        reply = "🛵 Delivery usually takes 30–45 minutes.";
    }
    else if (
        text.includes("order") ||
        text.includes("status")
    ) {
        reply = "📦 You can check your order status in the *My Orders* page.";
    }
    else if (
        text.includes("price") ||
        text.includes("cost")
    ) {
        reply = "💰 All product prices are shown on the products page.";
    }
    else if (
        text.includes("payment") ||
        text.includes("upi") ||
        text.includes("cod")
    ) {
        reply = "💳 We support Cash on Delivery and UPI payments.";
    }
    else if (
        text.includes("cancel") ||
        text.includes("return")
    ) {
        reply = "❌ Orders can be cancelled before dispatch from *My Orders*.";
    }
    else if (
        text.includes("vegetables") ||
        text.includes("fruits") ||
        text.includes("grocery") ||
        text.includes("products")
    ) {
        reply = "🥦 Fresh groceries are available in the Products section.";
    }
    else {
        reply = "ℹ️ I can help only with grocery orders, delivery, and payments.";
    }

    setTimeout(() => {
        body.innerHTML += `<div class="msg bot">${reply}</div>`;
        body.scrollTop = body.scrollHeight;
    }, 700);
}
