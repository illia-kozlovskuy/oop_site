const MAX_SHAPES = 116;

class ShapeEditor extends Editor {
  _store;
  _drawing = false;
  _sx = 0;
  _sy = 0;
  _cx = 0;
  _cy = 0;

  constructor(store) {
    super();
    if (new.target === ShapeEditor)
      throw new TypeError("ShapeEditor — абстрактний клас");
    this._store = store;
  }

  _AddShape(s) {
    if (this._store.count < MAX_SHAPES)
      this._store.pcshape[this._store.count++] = s;
  }

  OnLBdown(wnd, x, y) {
    this._drawing = true;
    this._sx = this._cx = x;
    this._sy = this._cy = y;
  }
  OnMouseMove(wnd, x, y) {
    if (!this._drawing) return;
    this._cx = x;
    this._cy = y;
    wnd.Invalidate();
  }

  OnPaint(wnd, ctx) {
    for (let i = 0; i < this._store.count; i++)
      this._store.pcshape[i].Show(ctx);
    if (this._drawing) {
      ctx.strokeStyle = "#000";
      ctx.lineWidth = 1;
      ctx.setLineDash([]);
      this._ShowRubber(ctx);
      ctx.setLineDash([]);
    }
  }
  _ShowRubber(ctx) {}
}

class PointEditor extends ShapeEditor {
  OnLBup(wnd, x, y) {
    if (!this._drawing) return;
    this._drawing = false;
    const s = new PointShape();
    s.Set(x, y, x, y);
    this._AddShape(s);
    wnd.Invalidate();
  }
}

class LineEditor extends ShapeEditor {
  _ShowRubber(ctx) {
    ctx.beginPath();
    ctx.moveTo(this._sx + 0.5, this._sy + 0.5);
    ctx.lineTo(this._cx + 0.5, this._cy + 0.5);
    ctx.stroke();
  }
  OnLBup(wnd, x, y) {
    if (!this._drawing) return;
    this._drawing = false;
    const s = new LineShape();
    s.Set(this._sx, this._sy, x, y);
    this._AddShape(s);
    wnd.Invalidate();
  }
}

class RectEditor extends ShapeEditor {
  _ShowRubber(ctx) {
    ctx.strokeRect(
      Math.min(this._sx, this._cx) + 0.5,
      Math.min(this._sy, this._cy) + 0.5,
      Math.abs(this._cx - this._sx),
      Math.abs(this._cy - this._sy)
    );
  }
  OnLBup(wnd, x, y) {
    if (!this._drawing) return;
    this._drawing = false;
    const s = new RectShape();
    s.Set(this._sx, this._sy, x, y);
    this._AddShape(s);
    wnd.Invalidate();
  }
}

class EllipseEditor extends ShapeEditor {
  _ShowRubber(ctx) {
    ctx.beginPath();
    ctx.ellipse(
      this._sx,
      this._sy,
      Math.abs(this._cx - this._sx),
      Math.abs(this._cy - this._sy),
      0,
      0,
      Math.PI * 2
    );
    ctx.stroke();
  }
  OnLBup(wnd, x, y) {
    if (!this._drawing) return;
    this._drawing = false;
    const s = new EllipseShape();
    s.Set(2 * this._sx - x, 2 * this._sy - y, x, y);
    this._AddShape(s);
    wnd.Invalidate();
  }
}

class ShapeObjectsEditor {
  #store = { pcshape: new Array(MAX_SHAPES).fill(null), count: 0 };
  #pse = null;

  StartPointEditor() {
    this.#pse = new PointEditor(this.#store);
  }
  StartLineEditor() {
    this.#pse = new LineEditor(this.#store);
  }
  StartRectEditor() {
    this.#pse = new RectEditor(this.#store);
  }
  StartEllipseEditor() {
    this.#pse = new EllipseEditor(this.#store);
  }

  OnLBdown(wnd, x, y) {
    this.#pse && this.#pse.OnLBdown(wnd, x, y);
  }
  OnLBup(wnd, x, y) {
    this.#pse && this.#pse.OnLBup(wnd, x, y);
  }
  OnMouseMove(wnd, x, y) {
    this.#pse && this.#pse.OnMouseMove(wnd, x, y);
  }
  OnPaint(wnd, ctx) {
    if (this.#pse) this.#pse.OnPaint(wnd, ctx);
    else
      for (let i = 0; i < this.#store.count; i++)
        this.#store.pcshape[i].Show(ctx);
  }
}
