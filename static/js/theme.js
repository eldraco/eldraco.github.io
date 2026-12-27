// Dark by default; the button switches to white and the browser remembers it.
(() => {
  const root = document.documentElement, b = document.querySelector(".theme");
  if (!b) return;
  const show = light => {
    if (light) root.dataset.theme = "light"; else delete root.dataset.theme;
    b.textContent = light ? "Dark" : "Light";
    b.setAttribute("aria-label", b.textContent + " background");
  };
  const saved = () => { try { show(localStorage.theme === "light"); } catch (e) { show(root.dataset.theme === "light"); } };
  b.onclick = () => {
    const light = root.dataset.theme !== "light";
    show(light);
    try { localStorage.theme = light ? "light" : "dark"; } catch (e) {}
  };
  // Pages reached with Back, and other open tabs, follow the last choice too.
  addEventListener("pageshow", e => { if (e.persisted) saved(); });
  addEventListener("storage", saved);
  saved();
  b.hidden = false;
})();
