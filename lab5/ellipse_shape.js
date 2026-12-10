class EllipseShape extends Shape {
  _ellipsePen = "#000";
  _ellipseFill = "#fff";
  SetByInput(x1, y1, x2, y2) {
    this.Set(2 * x1 - x2, 2 * y1 - y2, x2, y2);
  }
  Show(ctx) {
    ctx.beginPath();
    ctx.ellipse(
      (this._x1 + this._x2) / 2,
      (this._y1 + this._y2) / 2,
      Math.abs(this._x2 - this._x1) / 2,
      Math.abs(this._y2 - this._y1) / 2,
      0,
      0,
      Math.PI * 2
    );
    if (this._Fill(ctx, this._ellipseFill)) ctx.fill();
    this._Pen(ctx, this._ellipsePen);
    ctx.stroke();
  }
  Clone() {
    return new EllipseShape();
  }
  Name() {
    return "Еліпс";
  }
}
