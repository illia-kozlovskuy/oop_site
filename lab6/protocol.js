const Protocol = Object.freeze({
  Object2Name: "KozlovskyiLab6_Object2",
  Object3Name: "KozlovskyiLab6_Object3",
  PING: "PING",
  PONG: "PONG",
  READY: "READY",
  GENERATE: "GENERATE",
  PLOT: "PLOT",
  QUIT: "QUIT",
  DONE: "DONE",
  ERROR: "ERROR",
});

class MessageServer {
  #handler;
  constructor(handler) {
    this.#handler = handler;
    window.addEventListener("message", async (e) => {
      const msg = e.data;
      if (!msg || !msg.cmd) return;
      const reply = await this.#handler(msg);
      if (reply && e.source) e.source.postMessage(reply, "*");
    });
    if (window.opener)
      window.opener.postMessage(
        { cmd: Protocol.READY, from: document.title },
        "*"
      );
  }
}
