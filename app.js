const cards = document.querySelectorAll(".cards");

cards.forEach(card => {

    const overlay = card.querySelector(".overlay");

    card.addEventListener("mouseenter", () => {
        overlay.style.opacity = "1";
    });

    card.addEventListener("mouseleave", () => {
        overlay.style.opacity = "0";
    });

});




const slider = document.getElementById("slider");
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.getElementById("nextBtn");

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

    if(currentIndex >= slides.length){
        currentIndex = 0;
    }

    updateSlider();

});


dots.forEach((dot,index)=>{

    dot.addEventListener("click",()=>{

        currentIndex = index;

        updateSlider();

    });

});


setInterval(()=>{

    currentIndex++;

    if(currentIndex >= slides.length){
        currentIndex = 0;
    }

    updateSlider();

},5000);


updateSlider();