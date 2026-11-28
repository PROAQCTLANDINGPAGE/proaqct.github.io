const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.getElementById("site-navigation");

if (menuToggle && siteNav) {
  document.documentElement.classList.add("js");

  const setMenuOpen = (open) => {
    menuToggle.setAttribute("aria-expanded", String(open));
    siteNav.classList.toggle("is-open", open);
  };

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  document.querySelector(".site-header").addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
}

const imageDialog = document.querySelector(".image-dialog");

if (imageDialog && typeof imageDialog.showModal === "function") {
  const preview = imageDialog.querySelector(".image-preview");

  for (const link of document.querySelectorAll("[data-preview]")) {
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      event.preventDefault();
      const image = new Image();
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      preview.replaceChildren(image);
      imageDialog.showModal();
    });
  }

  imageDialog.addEventListener("close", () => {
    preview.replaceChildren();
  });
}
