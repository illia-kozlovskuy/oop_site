class RectShape extends Shape {
  _rectPen = "#000";
  _rectFill = "#ffa500";
  Show(ctx) {
    const x = Math.min(this._x1, this._x2),
      y = Math.min(this._y1, this._y2);
    const w = Math.abs(this._x2 - this._x1),
      h = Math.abs(this._y2 - this._y1);
    if (this._Fill(ctx, this._rectFill)) ctx.fillRect(x, y, w, h);
    this._Pen(ctx, this._rectPen);
    ctx.strokeRect(x + 0.5, y + 0.5, w, h);
  }
  Clone() {
    return new RectShape();
  }
  Name() {
    return "Прямокутник";
  }
}
