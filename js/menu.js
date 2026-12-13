// sluit het submenu met de Esc-toets
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    document.activeElement.blur();
  }
});
