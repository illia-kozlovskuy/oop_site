class MyToolbar {
  #bar;
  #buttons = new Map();
  #onCommand;

  constructor(el, onCommand) {
    this.#bar = el;
    this.#onCommand = onCommand;
  }

  AddButton(id, iconSvg, tooltip) {
    const b = document.createElement("button");
    b.innerHTML = iconSvg;
    Tooltip.attach(b, tooltip);
    b.addEventListener("click", () => this.#OnToolClick(id));
    this.#bar.appendChild(b);
    this.#buttons.set(id, b);
  }

  #OnToolClick(id) {
    this.#onCommand(id);
  }

  OnSelect(id) {
    for (const [k, b] of this.#buttons) b.classList.toggle("pressed", k === id);
  }
}
