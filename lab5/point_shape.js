class PointShape extends Shape {
  Show(ctx) {
    ctx.fillStyle = "#000";
    ctx.fillRect(this._x1 - 1, this._y1 - 1, 3, 3);
  }
  Clone() {
    return new PointShape();
  }
  Name() {
    return "Крапка";
  }
}
