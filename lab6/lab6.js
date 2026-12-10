class MainWindow {
  #list;
  #manager;
  #params = { n: 20, min: -10, max: 50 };

  constructor(root) {
    this.#list = root.querySelector(".log");
    const menu = new MenuBar(root.querySelector(".menubar"));
    menu.addMenu("Файл", [
      {
        text: "Вихід",
        action: () => {
          this.#manager.Shutdown();
          location.href = "../index.html";
        },
      },
    ]);
    menu.addMenu("Робота", [
      { text: "Виконати...", action: () => this.#OnRun() },
    ]);
    menu.addMenu("Довідка", [
      {
        text: "Про програму",
        action: () =>
          alert("Лабораторна робота №6\nКозловський Ілля, ІМ-54, варіант 15"),
      },
    ]);
    this.#manager = new Manager((s) => this.#Log(s));
    window.addEventListener("pagehide", () => this.#manager.Shutdown());
  }

  #Log(s) {
    const li = document.createElement("div");
    li.textContent = new Date().toLocaleTimeString("uk-UA") + "  " + s;
    this.#list.appendChild(li);
    this.#list.scrollTop = this.#list.scrollHeight;
  }

  #OnRun() {
    AskVectorParams(this.#params, (p) => {
      this.#params = p;
      this.#manager.Run(p);
    });
  }
}

new MainWindow(document.getElementById("app"));
