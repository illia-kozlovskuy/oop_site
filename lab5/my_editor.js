class MyEditor {
  static #key = Symbol("MyEditor");

  static getInstance = (() => {
    let instance = null;
    return () => (instance ??= new MyEditor(MyEditor.#key));
  })();

  static #MAX_SHAPES = 116;
  #pshape = null;
  #count = 0;
  #selected = -1;
  #prototype = null;
  #drawing = false;
  #sx = 0;
  #sy = 0;
  #cx = 0;
  #cy = 0;
  #view = null;
  #onChanged = null;

  constructor(key) {
    if (key !== MyEditor.#key)
      throw new Error("Використовуйте MyEditor.getInstance()");
  }

  Start(shape) {
    this.#prototype = shape;
    this.#drawing = false;
  }

  OnLBdown(wnd, x, y) {
    this.#view = wnd;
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
    const s = this.#prototype.Clone();
    s.SetByInput(this.#sx, this.#sy, x, y);
    if (this.#Add(s)) this.#Changed();
    wnd.Invalidate();
  }
  OnPaint(wnd, ctx) {
    this.#view = wnd;
    for (let i = 0; i < this.#count; i++) this.#pshape[i].Show(ctx);
    if (this.#selected >= 0) {
      const [x, y, w, h] = this.#pshape[this.#selected].Bounds();
      ctx.strokeStyle = "#e00000";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(x - 6, y - 6, w + 12, h + 12);
      ctx.setLineDash([]);
    }
    if (this.#drawing && this.#prototype) {
      this.#prototype.SetByInput(this.#sx, this.#sy, this.#cx, this.#cy);
      this.#prototype.SetRubber(true);
      this.#prototype.Show(ctx);
      this.#prototype.SetRubber(false);
    }
  }

  get Count() {
    return this.#count;
  }
  Get(i) {
    return i >= 0 && i < this.#count ? this.#pshape[i] : null;
  }
  Select(i) {
    this.#selected = i >= 0 && i < this.#count ? i : -1;
    this.#view && this.#view.Invalidate();
  }
  Remove(i) {
    if (i < 0 || i >= this.#count) return;
    this.#pshape.splice(i, 1);
    this.#pshape.push(undefined);
    this.#count--;
    this.#selected = -1;
    this.#Changed();
  }
  Clear() {
    this.#count = 0;
    this.#selected = -1;
    if (this.#pshape) this.#pshape.fill(undefined);
  }
  SetOnChanged(f) {
    this.#onChanged = f;
  }

  #Add(s) {
    if (!this.#pshape) this.#pshape = new Array(MyEditor.#MAX_SHAPES);
    if (this.#count >= MyEditor.#MAX_SHAPES) return false;
    this.#pshape[this.#count++] = s;
    return true;
  }
  #Changed() {
    this.#view && this.#view.Invalidate();
    this.#onChanged && this.#onChanged();
  }

  ToCSV() {
    let out = "";
    for (let i = 0; i < this.#count; i++) {
      const s = this.#pshape[i];
      out += [s.Name(), s.X1, s.Y1, s.X2, s.Y2].join(",") + "\n";
    }
    return out;
  }
  FromCSV(text) {
    this.Clear();
    for (const line of text.split(/\r?\n/)) {
      const p = line.split(",");
      if (p.length !== 5) continue;
      const s = ShapeFactory.Create(p[0].trim());
      if (!s) continue;
      s.Set(+p[1], +p[2], +p[3], +p[4]);
      this.#Add(s);
    }
    this.#Changed();
  }
}
