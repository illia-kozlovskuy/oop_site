class CanvasWindow {
  #canvas;
  #ctx;
  #editor;
  #pending = false;

  constructor(canvas, editorGetter) {
    this.#canvas = canvas;
    this.#ctx = canvas.getContext("2d");
    this.#editor = editorGetter;
    const pos = (e) => {
      const r = canvas.getBoundingClientRect();
      return [Math.round(e.clientX - r.left), Math.round(e.clientY - r.top)];
    };
    canvas.addEventListener("mousedown", (e) => {
      if (e.button === 0) {
        this.#editor().OnLBdown(this, ...pos(e));
      }
    });
    window.addEventListener("mouseup", (e) => {
      if (e.button === 0) this.#editor().OnLBup(this, ...pos(e));
    });
    window.addEventListener("mousemove", (e) =>
      this.#editor().OnMouseMove(this, ...pos(e))
    );
    this.Invalidate();
  }

  Invalidate() {
    if (this.#pending) return;
    this.#pending = true;
    requestAnimationFrame(() => {
      this.#pending = false;
      this.#ctx.clearRect(0, 0, this.#canvas.width, this.#canvas.height);
      this.#editor().OnPaint(this, this.#ctx);
    });
  }
}
