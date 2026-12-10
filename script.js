
const themeButton = document.querySelector(".theme-button");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  themeButton.innerHTML =
    document.body.classList.contains("dark-mode")
      ? "☀️ Light Mode"
      : "◐ Appearance";
});

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) =>
      item.classList.remove("active")
    );

    link.classList.add("active");
  });
});
