const cards = document.querySelectorAll(".cards");
const cartOverlay = document.getElementById("cartOverlay");
const cartPanel = document.getElementById("cartPanel");
const cartClose = document.getElementById("cartClose");
const cartItemsContainer = document.getElementById("cartItems");
const subtotalValue = document.getElementById("subtotalValue");

const CART_KEY = "myCart";

// ---------- Helpers ----------
function formatRupiah(num) {
    return "Rp " + num.toLocaleString("id-ID");
}

function parsePrice(text) {
    return parseInt(text.replace(/[^\d]/g, ""), 10) || 0;
}

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// ---------- Cart panel open/close ----------
function openCart() {
    cartPanel.classList.add("active");
    cartOverlay.classList.add("active");
    cartPanel.setAttribute("aria-hidden", "false");
}

function closeCart() {
    cartPanel.classList.remove("active");
    cartOverlay.classList.remove("active");
    cartPanel.setAttribute("aria-hidden", "true");
}

// ---------- Rendering ----------
function renderCart() {
    const cart = getCart();
    cartItemsContainer.innerHTML = "";

    let total = 0;

    cart.forEach((product, index) => {
        total += product.price * product.qty;

        const item = document.createElement("div");
        item.className = "cart-item";
        item.dataset.index = index;

        item.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <div class="cart-item-info">
                <h4>${product.name}</h4>
                <p class="qty-line">${product.qty} &times;</p>
                <p class="price-line"><span>${formatRupiah(product.price)}</span></p>
            </div>
            <button class="remove-item" aria-label="Remove item">&times;</button>
        `;

        item.querySelector(".remove-item").addEventListener("click", () => {
            removeFromCart(index);
        });

        cartItemsContainer.appendChild(item);
    });

    subtotalValue.textContent = formatRupiah(total);
}

// ---------- Cart operations ----------
function addToCart(product) {
    const cart = getCart();
    const existing = cart.find(p => p.name === product.name);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveCart(cart);
    renderCart();
    openCart();
}

function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

// ---------- Card interactions ----------
cards.forEach(card => {
    const overlay = card.querySelector(".overlay");

    if (overlay) {
        card.addEventListener("mouseenter", () => overlay.style.opacity = "1");
        card.addEventListener("mouseleave", () => overlay.style.opacity = "0");
    }

    card.addEventListener("click", () => {
        window.location.href = "product.html";
    });

    const addToCartBtn = card.querySelector(".overlay button");

    if (addToCartBtn) {
        addToCartBtn.addEventListener("click", (e) => {
            e.stopPropagation();

            const name = card.querySelector(".content h2").textContent.trim();
            const priceText = card.querySelector(".content .price .new").textContent.trim();
            const price = parsePrice(priceText);
            const img = card.querySelector(".img-box img").getAttribute("src");

            addToCart({ name, price, img });
        });
    }
});

// ---------- Cart panel controls ----------
if (cartClose) cartClose.addEventListener("click", closeCart);
if (cartOverlay) cartOverlay.addEventListener("click", closeCart);

// ---------- Init: load cart from storage on page load ----------
renderCart();

const thumbs = document.querySelectorAll(".thumb");
const mainImg = document.getElementById("mainImg");

if (thumbs.length > 0 && mainImg) {

    thumbs.forEach((thumb) => {

        thumb.addEventListener("click", () => {

            mainImg.src = thumb.src;

            thumbs.forEach(img => img.classList.remove("active"));

            thumb.classList.add("active");

        });

    });

}




const plus = document.querySelector(".quantity button:last-child");
const minus = document.querySelector(".quantity button:first-child");
const qty = document.getElementById("qty");

if (plus && minus && qty) {

    let count = 1;

    plus.onclick = () => {

        count++;
        qty.innerText = count;

    };

    minus.onclick = () => {

        if (count > 1) {

            count--;
            qty.innerText = count;

        }

    };

}




document.addEventListener('DOMContentLoaded', () => {
  const cartToggle = document.getElementById('cartToggle');
  const cartClose  = document.getElementById('cartClose');
  const cartPanel  = document.getElementById('cartPanel');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartItems  = document.getElementById('cartItems');
  const subtotalEl = document.getElementById('subtotalValue');

  function openCart(){
    cartPanel.classList.add('active');
    cartOverlay.classList.add('active');
    cartPanel.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }

  function closeCart(){
    cartPanel.classList.remove('active');
    cartOverlay.classList.remove('active');
    cartPanel.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  cartToggle.addEventListener('click', (e) => {
    e.preventDefault();
    openCart();
  });

  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCart();
  });

  function formatPKR(num){
    return 'Rs. ' + num.toLocaleString('en-PK', {minimumFractionDigits:2, maximumFractionDigits:2});
  }

  function updateSummary(){
    const items = cartItems.querySelectorAll('.cart-item');
    let total = 0;
    items.forEach(item => total += Number(item.dataset.price));
    subtotalEl.textContent = formatPKR(total);

    if (items.length === 0) {
      cartItems.innerHTML = '<p class="empty-state">Your cart is empty.</p>';
    }
  }

  cartItems.addEventListener('click', (e) => {
    if (e.target.closest('.remove-item')) {
      e.target.closest('.cart-item').remove();
      updateSummary();
    }
  });
});



function goToShop(){
    location.href = './shop.html';
}

function goToHome(){
    location.href = './index.html';
}



