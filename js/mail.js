// The email address is not in the page: it is put together only when someone clicks.
(() => {
  const b = document.querySelector(".mail");
  if (!b) return;
  b.onclick = () => {
    const address = atob(b.dataset.m).split("|").join(String.fromCharCode(64)), a = document.createElement("a");
    a.href = "mail" + "to:" + address;
    a.textContent = address;
    b.replaceWith(a);
    a.focus();
  };
  b.hidden = false;
})();
