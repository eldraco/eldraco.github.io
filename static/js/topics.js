// Pages with `layout: works`: turns the `tags` written in the Markdown into topic filters.
(() => {
  const list = document.querySelector(".works");
  if (!list) return;
  const items = [...list.querySelectorAll("li")].map(li => {
    const codes = [...li.querySelectorAll("code")];
    return { li, codes, tags: codes.map(c => c.textContent) };
  });
  const count = new Map();
  for (const { tags } of items) for (const t of tags) count.set(t, (count.get(t) || 0) + 1);
  if (!count.size) return;
  const bar = document.createElement("div");
  bar.className = "topics";
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "Filter by topic");
  const buttons = [["all", items.length], ...[...count].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))]
    .map(([name, n]) => {
      const b = document.createElement("button"), small = document.createElement("small");
      b.type = "button"; b.dataset.t = name; b.textContent = name + " "; small.textContent = n; b.append(small);
      b.onclick = () => pick(name === current ? "all" : name);
      bar.append(b);
      return b;
    });
  let current = "all";
  function pick(name) {
    if (!buttons.some(b => b.dataset.t === name)) name = "all";
    current = name;
    for (const b of buttons) b.setAttribute("aria-pressed", b.dataset.t === name);
    for (const { li, tags } of items) li.hidden = name !== "all" && !tags.includes(name);
    for (const ul of list.querySelectorAll("ul")) {
      const empty = ![...ul.children].some(li => !li.hidden);
      ul.hidden = empty; ul.previousElementSibling.hidden = empty;
    }
    history.replaceState(null, "", name === "all" ? location.pathname : "#" + name);
  }
  list.before(bar);
  pick(decodeURIComponent(location.hash.slice(1)) || "all");
})();
