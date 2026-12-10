class MenuBar {
  #el;
  #menus = [];
  constructor(el) {
    this.#el = el;
    document.addEventListener("mousedown", (e) => {
      if (!el.contains(e.target)) this.closeAll();
    });
  }
  addMenu(title, items, onBeforeOpen) {
    const t = document.createElement("div");
    t.className = "mtitle";
    t.textContent = title;
    const dd = document.createElement("div");
    dd.className = "dropdown";
    const map = {};
    for (const it of items) {
      if (it === "-") {
        const s = document.createElement("div");
        s.className = "msep";
        dd.appendChild(s);
        continue;
      }
      const m = document.createElement("div");
      m.className = "mitem";
      m.textContent = it.text;
      m.addEventListener("mousedown", (e) => {
        e.stopPropagation();
        this.closeAll();
        it.action && it.action();
      });
      dd.appendChild(m);
      if (it.id !== undefined) map[it.id] = m;
    }
    t.appendChild(dd);
    t.addEventListener("mousedown", (e) => {
      if (e.target !== t) return;
      const open = t.classList.contains("open");
      this.closeAll();
      if (!open) {
        onBeforeOpen && onBeforeOpen();
        t.classList.add("open");
      }
    });
    this.#el.appendChild(t);
    const menu = {
      setChecked: (id, on) =>
        map[id] && map[id].classList.toggle("checked", on),
      ids: Object.keys(map),
    };
    this.#menus.push(t);
    return menu;
  }
  closeAll() {
    this.#menus.forEach((m) => m.classList.remove("open"));
  }
}

const Tooltip = (() => {
  let tip = null;
  return {
    attach(el, text) {
      if (!tip) {
        tip = document.createElement("div");
        tip.className = "tooltip";
        document.body.appendChild(tip);
      }
      let timer = null;
      el.addEventListener("mouseenter", (e) => {
        timer = setTimeout(() => {
          tip.textContent = text;
          tip.style.left = e.clientX + 12 + "px";
          tip.style.top = e.clientY + 18 + "px";
          tip.style.display = "block";
        }, 500);
      });
      el.addEventListener("mouseleave", () => {
        clearTimeout(timer);
        tip.style.display = "none";
      });
    },
  };
})();

function initTabs() {
  const btns = document.querySelectorAll(".tabs button");
  btns.forEach((b) =>
    b.addEventListener("click", () => {
      btns.forEach((x) => x.classList.toggle("active", x === b));
      document
        .querySelectorAll(".tab")
        .forEach((t) => t.classList.toggle("active", t.id === b.dataset.tab));
    })
  );
}
document.addEventListener("DOMContentLoaded", initTabs);
