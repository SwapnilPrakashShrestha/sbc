const menu = document.querySelector(".editorial-menu");
const openButton = document.querySelector(".menu-button");
const closeButton = document.querySelector(".menu-close");
const menuLinks = document.querySelectorAll(".editorial-menu a");

function setMenu(open) {
  menu.classList.toggle("is-open", open);
  menu.setAttribute("aria-hidden", String(!open));
  openButton.setAttribute("aria-expanded", String(open));
  openButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.style.overflow = open ? "hidden" : "";

  if (open) {
    closeButton.focus();
  } else {
    openButton.focus();
  }
}

openButton.addEventListener("click", () => {
  setMenu(!menu.classList.contains("is-open"));
});

closeButton.addEventListener("click", () => setMenu(false));
menuLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    setMenu(false);
  }
});
