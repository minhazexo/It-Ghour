// Select all slides
const slides = document.querySelectorAll(".slide");
let index = 0;

function changeSlide() {
  // remove current active
  slides[index].classList.remove("active");

  // move to next slide
  index = (index + 1) % slides.length;

  // add active class
  slides[index].classList.add("active");
}

// Auto change every 5s
setInterval(changeSlide, 5000);
