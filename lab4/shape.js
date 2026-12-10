class Shape {
  _x1 = 0;
  _y1 = 0;
  _x2 = 0;
  _y2 = 0;
  _rubber = false;

  constructor() {
    if (new.target === Shape) throw new TypeError("Shape — абстрактний клас");
  }

  Set(x1, y1, x2, y2) {
    this._x1 = x1;
    this._y1 = y1;
    this._x2 = x2;
    this._y2 = y2;
  }
  SetRubber(on) {
    this._rubber = on;
  }
  SetByInput(x1, y1, x2, y2) {
    this.Set(x1, y1, x2, y2);
  }

  Show(ctx) {
    throw new Error("Show() — абстрактний метод");
  }
  Clone() {
    throw new Error("Clone() — абстрактний метод");
  }

  _Pen(ctx, color, width = 1) {
    ctx.lineWidth = this._rubber ? 1 : width;
    ctx.strokeStyle = this._rubber ? "#000" : color;
    ctx.setLineDash(this._rubber ? [5, 4] : []);
  }
  _Fill(ctx, color) {
    if (this._rubber || !color) return false;
    ctx.fillStyle = color;
    return true;
  }
}
