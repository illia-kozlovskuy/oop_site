class LineOOShape extends LineShape {
  static #R = 7;
  #circle = new EllipseShape();

  constructor() {
    super();
    this._lineColor = "#006400";
    this.#circle._ellipsePen = "#006400";
    this.#circle._ellipseFill = "#90ee90";
  }

  Show(ctx) {
    const R = LineOOShape.#R;
    super.Show(ctx);
    this.#circle.SetRubber(this._rubber);
    this.#circle.Set(this._x1 - R, this._y1 - R, this._x1 + R, this._y1 + R);
    this.#circle.Show(ctx);
    this.#circle.Set(this._x2 - R, this._y2 - R, this._x2 + R, this._y2 + R);
    this.#circle.Show(ctx);
  }
  Clone() {
    return new LineOOShape();
  }
  Bounds() {
    const R = LineOOShape.#R,
      [x, y, w, h] = super.Bounds();
    return [x - R, y - R, w + 2 * R, h + 2 * R];
  }
  Name() {
    return "Лінія з кружечками";
  }
}
