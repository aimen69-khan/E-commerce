const cards = document.querySelectorAll(".cards");

cards.forEach(card => {

    const overlay = card.querySelector(".overlay");

    if (overlay) {
        card.addEventListener("mouseenter", () => {
            overlay.style.opacity = "1";
        });

        card.addEventListener("mouseleave", () => {
            overlay.style.opacity = "0";
        });
    }

    card.addEventListener("click", () => {
        window.location.href = "product.html";
    });

    const addToCartBtn = card.querySelector(".overlay button");

    if (addToCartBtn) {
        addToCartBtn.addEventListener("click", (e) => {
            e.stopPropagation();
        });
    }

});




const slider = document.getElementById("slider");
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.getElementById("nextBtn");

if (slider && nextBtn && slides.length > 0 && dots.length > 0) {

    let currentIndex = 0;
    const slideWidth = 325;

    function updateSlider() {

        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        dots.forEach(dot => {
            dot.classList.remove("active");
        });

        slides[currentIndex].classList.add("active");
        dots[currentIndex].classList.add("active");

        slider.style.transform = `translateX(-${currentIndex * slideWidth}px)`;

    }

    nextBtn.addEventListener("click", () => {

        currentIndex++;

        if (currentIndex >= slides.length) {
            currentIndex = 0;
        }

        updateSlider();

    });

    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {

            currentIndex = index;
            updateSlider();

        });

    });

    setInterval(() => {

        currentIndex++;

        if (currentIndex >= slides.length) {
            currentIndex = 0;
        }

        updateSlider();

    }, 5000);

    updateSlider();
}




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




const minusBtn = document.querySelector(".qty-minus");
const plusBtn = document.querySelector(".qty-plus");
const qtyInput = document.querySelector(".qty-input");

const unitPrice = 250000;
                                            
const subtotalPrice = document.querySelector(".subtotal-price");
const summarySubtotal = document.getElementById("summarySubtotal");
const summaryTotal = document.getElementById("summaryTotal");

function updateCart() {

    let quantity = parseInt(qtyInput.value);

    let totalPrice = quantity * unitPrice;

    subtotalPrice.textContent = totalPrice.toLocaleString();

    summarySubtotal.textContent = `Rs. ${totalPrice.toLocaleString()}.00`;

    summaryTotal.textContent = `Rs. ${totalPrice.toLocaleString()}.00`;
}


plusBtn.addEventListener("click", () => {

    qtyInput.value = parseInt(qtyInput.value) + 1;

    updateCart();

});


minusBtn.addEventListener("click", () => {

    let quantity = parseInt(qtyInput.value);

    if (quantity > 1) {

        qtyInput.value = quantity - 1;

        updateCart();

    }

});

updateCart();