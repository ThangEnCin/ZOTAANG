
/* =====================================
   ZOTAANG - MAIN JAVASCRIPT
   ===================================== */


/* =====================================
   MOBILE NAVIGATION
   ===================================== */

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#mainNav");

if (menuToggle && mainNav) {

  menuToggle.addEventListener("click", () => {

    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close menu" : "Open menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

  });

}


/* =====================================
   AUTOMATIC COPYRIGHT YEAR
   ===================================== */

const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}


/* =====================================
   DISCOURAGE CASUAL RIGHT-CLICK COPYING
   ===================================== */

document.addEventListener("contextmenu", (event) => {

  // Allow right-click on form fields
  if (
    event.target.closest(
      "input, textarea, select, [contenteditable='true']"
    )
  ) {
    return;
  }

  event.preventDefault();

});
