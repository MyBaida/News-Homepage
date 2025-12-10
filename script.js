const mobileMenu = document.getElementById("mobileMenu");
const overlay = document.getElementById("overlay");

function toOpenMenu () {
    mobileMenu.classList.add("active");
    overlay.classList.add("active");
}

function toCloseMenu () {
    mobileMenu.classList.remove("active");
    overlay.classList.remove("active");
}