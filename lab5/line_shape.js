class LineShape extends Shape {
  _lineColor = "#000";
  Show(ctx) {
    this._Pen(ctx, this._lineColor);
    ctx.beginPath();
    ctx.moveTo(this._x1 + 0.5, this._y1 + 0.5);
    ctx.lineTo(this._x2 + 0.5, this._y2 + 0.5);
    ctx.stroke();
  }
  Clone() {
    return new LineShape();
  }
  Name() {
    return "Лінія";
  }
}
