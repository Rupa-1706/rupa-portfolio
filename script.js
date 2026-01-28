
// Scroll animations
const fadeSections = document.querySelectorAll(".fade-section");
const eduCards = document.querySelectorAll(".edu-card");

const animateOnScroll = () => {
  fadeSections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      section.classList.add("show");
    }
  });

  eduCards.forEach((card, index) => {
    const top = card.getBoundingClientRect().top;
    if (top < window.innerHeight - 120) {
      setTimeout(() => {
        card.classList.add("show");
      }, index * 200);
    }
  });
};

window.addEventListener("scroll", animateOnScroll);
window.addEventListener("load", animateOnScroll);
