class MyTable {
  #win;
  #tbody;
  #selRow = -1;
  #onSelect = null;
  #onDelete = null;
  #onClose = null;

  constructor() {
    this.#win = document.createElement("div");
    this.#win.className = "floatwin";
    this.#win.style.display = "none";
    this.#win.innerHTML =
      '<div class="titlebar"><span>Таблиця графічних об\'єктів</span><span class="x">✕</span></div>' +
      '<div class="body"><div class="tblwrap"><table><thead><tr><th>Назва</th><th>x1</th><th>y1</th><th>x2</th><th>y2</th></tr></thead>' +
      '<tbody></tbody></table></div><div class="btns"><button class="del">Вилучити об\'єкт</button><button class="cl">Закрити</button></div></div>';
    document.body.appendChild(this.#win);
    this.#tbody = this.#win.querySelector("tbody");
    this.#win.querySelector(".x").onclick = () => this.Hide();
    this.#win.querySelector(".cl").onclick = () => this.Hide();
    this.#win.querySelector(".del").onclick = () => this.#OnDeleteRow();
    this.#win.tabIndex = 0;
    this.#win.addEventListener("keydown", (e) => {
      if (e.key === "Delete") this.#OnDeleteRow();
    });
    this.#MakeDraggable(this.#win.querySelector(".titlebar"));
  }

  Show() {
    if (!this.#win.style.left) {
      this.#win.style.left = Math.max(20, window.innerWidth - 480) + "px";
      this.#win.style.top = "120px";
    }
    this.#win.style.display = "block";
  }
  Hide() {
    if (this.#win.style.display === "none") return;
    this.#win.style.display = "none";
    this.#onClose && this.#onClose();
  }
  IsVisible() {
    return this.#win.style.display !== "none";
  }

  Clear() {
    this.#tbody.innerHTML = "";
    this.#selRow = -1;
  }
  Add(name, x1, y1, x2, y2) {
    const tr = document.createElement("tr");
    for (const v of [name, x1, y1, x2, y2]) {
      const td = document.createElement("td");
      td.textContent = v;
      tr.appendChild(td);
    }
    const row = this.#tbody.children.length;
    tr.addEventListener("click", () => this.#OnSelectRow(row));
    this.#tbody.appendChild(tr);
  }

  SetOnSelect(f) {
    this.#onSelect = f;
  }
  SetOnDelete(f) {
    this.#onDelete = f;
  }
  SetOnClose(f) {
    this.#onClose = f;
  }

  #OnSelectRow(row) {
    this.#selRow = row;
    [...this.#tbody.children].forEach((tr, i) =>
      tr.classList.toggle("sel", i === row)
    );
    this.#win.focus();
    this.#onSelect && this.#onSelect(row);
  }
  #OnDeleteRow() {
    if (this.#selRow >= 0 && this.#onDelete) this.#onDelete(this.#selRow);
  }

  #MakeDraggable(handle) {
    handle.addEventListener("mousedown", (e) => {
      const r = this.#win.getBoundingClientRect(),
        dx = e.clientX - r.left,
        dy = e.clientY - r.top;
      const move = (ev) => {
        this.#win.style.left = ev.clientX - dx + "px";
        this.#win.style.top = ev.clientY - dy + "px";
      };
      const up = () => {
        window.removeEventListener("mousemove", move);
        window.removeEventListener("mouseup", up);
      };
      window.addEventListener("mousemove", move);
      window.addEventListener("mouseup", up);
    });
  }
}
