class Manager {
  #log;
  #params = null;
  #windows = {};

  constructor(log) {
    this.#log = log;
    window.addEventListener("message", (e) => this.#OnMessage(e.data));
  }

  Run(params) {
    this.#params = params;
    this.#log(
      `Початок сеансу: n = ${params.n}, Min = ${params.min}, Max = ${params.max}`
    );
    const x = window.screenX + window.outerWidth + 10,
      y = window.screenY;
    this.#Ensure(
      "Object2",
      Protocol.Object2Name,
      "object2.html",
      `left=${x},top=${y},width=560,height=300`
    );
    this.#Ensure(
      "Object3",
      Protocol.Object3Name,
      "object3.html",
      `left=${x},top=${y + 340},width=560,height=380`
    );
  }

  #Ensure(name, winName, url, features) {
    const w = window.open("", winName, features);
    if (!w) {
      this.#log(
        name +
          ": браузер заблокував вікно — дозвольте спливаючі вікна для цієї сторінки"
      );
      return;
    }
    const rec = { w, ready: false, url };
    this.#windows[name] = rec;
    w.postMessage({ cmd: Protocol.PING }, "*");
    setTimeout(() => {
      if (rec.ready) return;
      this.#log(name + ": програму запущено, очікуємо готовності...");
      w.location.href = url;
    }, 300);
  }

  #Send(name, msg) {
    this.#log(
      `Lab6 → ${name}: ${msg.cmd}${
        msg.n !== undefined ? ` ${msg.n} ${msg.min} ${msg.max}` : ""
      }`
    );
    this.#windows[name].w.postMessage(msg, "*");
  }

  #OnMessage(msg) {
    if (!msg || !msg.cmd || (!msg.from && msg.cmd !== Protocol.READY)) return;
    const name = (msg.from || "").includes("Object2")
      ? "Object2"
      : (msg.from || "").includes("Object3")
      ? "Object3"
      : null;
    if (!name || !this.#windows[name]) return;
    this.#log(
      `${name} → Lab6: ${msg.cmd}${msg.of ? " " + msg.of : ""}${
        msg.n !== undefined ? " " + msg.n : ""
      }`
    );
    const rec = this.#windows[name];
    if (msg.cmd === Protocol.PONG || msg.cmd === Protocol.READY) {
      if (msg.cmd === Protocol.PONG && !rec.ready)
        this.#log(name + ": програма вже працює");
      rec.ready = true;
      if (
        this.#windows.Object2?.ready &&
        this.#windows.Object3?.ready &&
        this.#params
      ) {
        const p = this.#params;
        this.#params = null;
        this.#Send("Object2", {
          cmd: Protocol.GENERATE,
          n: p.n,
          min: p.min,
          max: p.max,
        });
      }
    } else if (msg.cmd === Protocol.DONE && msg.of === Protocol.GENERATE) {
      if (!msg.clipboard)
        this.#log(
          "Буфер обміну недоступний у браузері — дані передаються в повідомленні"
        );
      this.#Send("Object3", {
        cmd: Protocol.PLOT,
        text: msg.clipboard ? undefined : msg.text,
      });
    } else if (msg.cmd === Protocol.DONE && msg.of === Protocol.PLOT) {
      this.#log("Сеанс завершено успішно");
    }
  }

  Shutdown() {
    for (const name of ["Object2", "Object3"]) {
      const w =
        this.#windows[name]?.w ||
        window.open(
          "",
          name === "Object2" ? Protocol.Object2Name : Protocol.Object3Name
        );
      try {
        w && w.postMessage({ cmd: Protocol.QUIT }, "*");
      } catch {}
    }
  }
}
