class MyEditor {
  static #MAX_SHAPES = 116;
  #pshape = null;
  #count = 0;
  #prototype = null;
  #drawing = false;
  #sx = 0;
  #sy = 0;
  #cx = 0;
  #cy = 0;

  Start(shape) {
    this.#prototype = shape;
    this.#drawing = false;
  }

  OnLBdown(wnd, x, y) {
    if (!this.#prototype) return;
    this.#drawing = true;
    this.#sx = this.#cx = x;
    this.#sy = this.#cy = y;
  }
  OnMouseMove(wnd, x, y) {
    if (!this.#drawing) return;
    this.#cx = x;
    this.#cy = y;
    wnd.Invalidate();
  }
  OnLBup(wnd, x, y) {
    if (!this.#drawing) return;
    this.#drawing = false;
    if (!this.#pshape) this.#pshape = new Array(MyEditor.#MAX_SHAPES);
    if (this.#count < MyEditor.#MAX_SHAPES) {
      const s = this.#prototype.Clone();
      s.SetByInput(this.#sx, this.#sy, x, y);
      this.#pshape[this.#count++] = s;
    }
    wnd.Invalidate();
  }
  OnPaint(wnd, ctx) {
    for (let i = 0; i < this.#count; i++) this.#pshape[i].Show(ctx);
    if (this.#drawing && this.#prototype) {
      this.#prototype.SetByInput(this.#sx, this.#sy, this.#cx, this.#cy);
      this.#prototype.SetRubber(true);
      this.#prototype.Show(ctx);
      this.#prototype.SetRubber(false);
    }
  }
}
