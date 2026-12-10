class GraphWindow {
  #y = [];
  #canvas;

  constructor() {
    this.#canvas = document.getElementById("graph");
    new MessageServer((msg) => this.#OnMessage(msg));
    window.addEventListener("resize", () => this.#Paint());
    this.#Paint();
  }

  async #OnMessage(msg) {
    switch (msg.cmd) {
      case Protocol.PING:
        return { cmd: Protocol.PONG, from: "Object3" };
      case Protocol.PLOT: {
        const text = msg.text ?? (await this.#ReadClipboard());
        if (!this.#Parse(text))
          return { cmd: Protocol.ERROR, from: "Object3", text: "no-data" };
        this.#Paint();
        return {
          cmd: Protocol.DONE,
          of: Protocol.PLOT,
          from: "Object3",
          n: this.#y.length,
        };
      }
      case Protocol.QUIT:
        window.close();
        return null;
    }
    return { cmd: Protocol.ERROR, from: "Object3", text: "unknown-command" };
  }

  async #ReadClipboard() {
    try {
      return await navigator.clipboard.readText();
    } catch {
      return "";
    }
  }

  #Parse(text) {
    const lines = (text || "").split(/\r?\n/).filter((l) => l.trim());
    const n = parseInt(lines.shift(), 10);
    if (!(n > 0) || lines.length < n) return false;
    const data = lines.slice(0, n).map(Number);
    if (data.some(Number.isNaN)) return false;
    this.#y = data;
    return true;
  }

  static #NiceStep(range, maxTicks) {
    if (range <= 0) return 1;
    const raw = range / maxTicks,
      mag = 10 ** Math.floor(Math.log10(raw)),
      norm = raw / mag;
    return (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10) * mag;
  }

  #Paint() {
    const c = this.#canvas,
      ctx = c.getContext("2d");
    c.width = c.clientWidth;
    c.height = c.clientHeight;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
    if (!this.#y.length) {
      ctx.fillStyle = "#555";
      ctx.font = "14px sans-serif";
      ctx.fillText("Очікування даних від Lab6...", 20, 30);
      return;
    }

    const L = 60,
      R = 24,
      T = 22,
      B = 40,
      W = c.width - L - R,
      H = c.height - T - B;
    let ymin = Math.min(...this.#y, 0),
      ymax = Math.max(...this.#y, 0);
    if (ymax - ymin < 1e-9) {
      ymax += 1;
      ymin -= 1;
    }
    const ystep = GraphWindow.#NiceStep(ymax - ymin, 8);
    ymin = Math.floor(ymin / ystep) * ystep;
    ymax = Math.ceil(ymax / ystep) * ystep;
    const xmax = Math.max(1, this.#y.length - 1),
      xstep = Math.max(1, GraphWindow.#NiceStep(xmax, 10));
    const X = (v) => L + (v / xmax) * W,
      Y = (v) => T + H - ((v - ymin) / (ymax - ymin)) * H;

    ctx.font = "11px sans-serif";
    ctx.lineWidth = 1;
    for (let v = ymin; v <= ymax + ystep / 2; v += ystep) {
      ctx.strokeStyle = "#e4e4e4";
      ctx.beginPath();
      ctx.moveTo(L, Y(v));
      ctx.lineTo(L + W, Y(v));
      ctx.stroke();
      ctx.fillStyle = "#000";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(+v.toPrecision(4), L - 6, Y(v));
    }
    for (let v = 0; v <= xmax + 1e-9; v += xstep) {
      ctx.strokeStyle = "#e4e4e4";
      ctx.beginPath();
      ctx.moveTo(X(v), T);
      ctx.lineTo(X(v), T + H);
      ctx.stroke();
      ctx.fillStyle = "#000";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(v, X(v), T + H + 5);
    }
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(L, T + H);
    ctx.lineTo(L, T - 8);
    ctx.moveTo(L, Y(0));
    ctx.lineTo(L + W + 10, Y(0));
    ctx.stroke();
    ctx.textAlign = "left";
    ctx.fillText("y", L + 6, T - 10);
    ctx.fillText("x", L + W + 4, Y(0) - 16);

    ctx.strokeStyle = "#c81e1e";
    ctx.fillStyle = "#c81e1e";
    ctx.lineWidth = 2;
    ctx.beginPath();
    this.#y.forEach((v, i) =>
      i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v))
    );
    ctx.stroke();
    this.#y.forEach((v, i) => {
      ctx.beginPath();
      ctx.arc(X(i), Y(v), 2.5, 0, Math.PI * 2);
      ctx.fill();
    });
  }
}

new GraphWindow();
