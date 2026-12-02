const menuButton = document.querySelector(".menu");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

// Subtle cursor light on desktop; disabled for touch devices.
if (window.matchMedia("(pointer:fine)").matches) {
  const glow = document.querySelector(".cursor-glow");
  window.addEventListener("pointermove", e => {
    glow.style.transform = `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`;
  });
}
