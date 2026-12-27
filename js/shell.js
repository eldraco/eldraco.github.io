// The command line on the home page. The links work without it.
(() => {
  const form = document.querySelector(".shell");
  if (!form) return;
  form.hidden = false;
  const input = form.querySelector("input"), out = form.querySelector("output");
  const dirs = [...document.querySelectorAll(".dirs a")];
  const clean = s => s.trim().toLowerCase().replace(/^(cd|cat|open|less)\s+/, "").replace(/^~?\/|\/$/g, "");
  const match = s => s ? dirs.filter(a => a.dataset.name.startsWith(s)) : [];
  const mark = list => dirs.forEach(a => a.classList.toggle("hit", list.includes(a)));

  input.addEventListener("input", () => { out.textContent = ""; mark(match(clean(input.value))); });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const cmd = clean(input.value), found = match(cmd);
    if (!cmd) return;
    if (found.length === 1) { location.href = found[0].href; return; }
    out.textContent =
      cmd === "ls" ? dirs.map(a => a.dataset.name).join("  ") :
      cmd === "help" ? "ls, whoami, or the start of any name above" :
      cmd === "whoami" ? "a visitor. No cookies, no trackers, so that is all I know" :
      found.length ? "which one? " + found.map(a => a.dataset.name).join(", ") :
      "command not found: " + cmd;
    input.value = ""; mark([]);
  });
  // Start typing anywhere.
  addEventListener("keydown", e => {
    if (e.key.length === 1 && e.key !== " " && !e.metaKey && !e.ctrlKey && !e.altKey) input.focus();
  });
})();
