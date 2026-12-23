const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

document.getElementById("helloButton").addEventListener("click", () => {
  document.getElementById("helloMessage").textContent =
    "Thanks for visiting my portfolio. Have a great day!";
});
