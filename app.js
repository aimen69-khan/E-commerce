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