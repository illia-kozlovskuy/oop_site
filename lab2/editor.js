class Editor {
  constructor() {
    if (new.target === Editor) throw new TypeError("Editor — абстрактний клас");
  }
  OnLBdown(wnd, x, y) {
    throw new Error("абстрактний метод");
  }
  OnLBup(wnd, x, y) {
    throw new Error("абстрактний метод");
  }
  OnMouseMove(wnd, x, y) {
    throw new Error("абстрактний метод");
  }
  OnPaint(wnd, ctx) {
    throw new Error("абстрактний метод");
  }
}
