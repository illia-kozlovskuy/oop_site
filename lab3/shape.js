class Shape {
  _x1 = 0;
  _y1 = 0;
  _x2 = 0;
  _y2 = 0;

  constructor() {
    if (new.target === Shape) throw new TypeError("Shape — абстрактний клас");
  }
  Set(x1, y1, x2, y2) {
    this._x1 = x1;
    this._y1 = y1;
    this._x2 = x2;
    this._y2 = y2;
  }
  Show(ctx) {
    throw new Error("Show() — чисто віртуальний метод");
  }
}

class PointShape extends Shape {
  Show(ctx) {
    ctx.fillStyle = "#000";
    ctx.fillRect(this._x1 - 1, this._y1 - 1, 3, 3);
  }
}

class LineShape extends Shape {
  Show(ctx) {
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 1;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(this._x1 + 0.5, this._y1 + 0.5);
    ctx.lineTo(this._x2 + 0.5, this._y2 + 0.5);
    ctx.stroke();
  }
}

class RectShape extends Shape {
  Show(ctx) {
    const x = Math.min(this._x1, this._x2),
      y = Math.min(this._y1, this._y2);
    const w = Math.abs(this._x2 - this._x1),
      h = Math.abs(this._y2 - this._y1);
    ctx.fillStyle = "#ffa500";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 1;
    ctx.setLineDash([]);
    ctx.strokeRect(x + 0.5, y + 0.5, w, h);
  }
}

class EllipseShape extends Shape {
  Show(ctx) {
    const cx = (this._x1 + this._x2) / 2,
      cy = (this._y1 + this._y2) / 2;
    const rx = Math.abs(this._x2 - this._x1) / 2,
      ry = Math.abs(this._y2 - this._y1) / 2;
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 1;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.stroke();
  }
}
