class VectorWindow {
  #values = [];
  #min = 0;
  #max = 0;
  #out;

  constructor() {
    this.#out = document.getElementById("out");
    new MessageServer((msg) => this.#OnMessage(msg));
  }

  async #OnMessage(msg) {
    switch (msg.cmd) {
      case Protocol.PING:
        return { cmd: Protocol.PONG, from: "Object2" };
      case Protocol.GENERATE: {
        const { n, min, max } = msg;
        if (!(n > 0) || min > max)
          return { cmd: Protocol.ERROR, from: "Object2", text: "bad-params" };
        this.#Generate(n, min, max);
        this.#Paint();
        const text = this.#ToText();
        const viaClipboard = await this.#CopyToClipboard(text);
        return {
          cmd: Protocol.DONE,
          of: Protocol.GENERATE,
          from: "Object2",
          n,
          clipboard: viaClipboard,
          text: viaClipboard ? undefined : text,
        };
      }
      case Protocol.QUIT:
        window.close();
        return null;
    }
    return { cmd: Protocol.ERROR, from: "Object2", text: "unknown-command" };
  }

  #Generate(n, min, max) {
    this.#min = min;
    this.#max = max;
    this.#values = Array.from(
      { length: n },
      () => min + (max - min) * Math.random()
    );
  }

  #ToText() {
    return (
      this.#values.length +
      "\n" +
      this.#values.map((v) => v.toFixed(6)).join("\n") +
      "\n"
    );
  }

  async #CopyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  #Paint() {
    const cols = 4,
      rows = Math.ceil(this.#values.length / cols);
    let html = `<div class="hdr">n = ${this.#values.length}, Min = ${
      this.#min
    }, Max = ${this.#max}</div><div class="cols">`;
    for (let c = 0; c < cols; c++) {
      html += "<div>";
      for (let r = 0; r < rows; r++) {
        const i = c * rows + r;
        if (i >= this.#values.length) break;
        html += `<div>[${String(i).padStart(2, " ")}] ${this.#values[i]
          .toFixed(3)
          .padStart(9, " ")}</div>`;
      }
      html += "</div>";
    }
    this.#out.innerHTML = html + "</div>";
  }
}

new VectorWindow();
