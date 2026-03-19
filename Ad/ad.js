// Glow effect on hover
const offer = document.querySelector(".offer-box");

offer.addEventListener("mouseover", () => {
  offer.style.boxShadow = "0 0 25px #ff8c00";
});

offer.addEventListener("mouseout", () => {
  offer.style.boxShadow = "0 5px 15px rgba(255, 100, 0, 0.4)";
});