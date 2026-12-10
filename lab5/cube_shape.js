class CubeShape extends LineShape {
  #face = new RectShape();

  constructor() {
    super();
    this._lineColor = "#0000a0";
    this.#face._rectPen = "#0000a0";
    this.#face._rectFill = null;
  }

  Show(ctx) {
    const x1 = this._x1,
      y1 = this._y1,
      x2 = this._x2,
      y2 = this._y2;
    const d = Math.round(Math.abs(x2 - x1) / 3);
    this.#face.SetRubber(this._rubber);
    this.#face.Set(x1, y1, x2, y2);
    this.#face.Show(ctx);
    this.#face.Set(x1 + d, y1 - d, x2 + d, y2 - d);
    this.#face.Show(ctx);
    for (const [x, y] of [
      [x1, y1],
      [x2, y1],
      [x1, y2],
      [x2, y2],
    ]) {
      this.Set(x, y, x + d, y - d);
      super.Show(ctx);
    }
    this.Set(x1, y1, x2, y2);
  }
  Clone() {
    return new CubeShape();
  }
  Bounds() {
    const [x, y, w, h] = super.Bounds(),
      d = Math.round(w / 3);
    return [x, y - d, w + d, h + d];
  }
  Name() {
    return "Каркас куба";
  }
}
