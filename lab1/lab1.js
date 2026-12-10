class MainWindow {
  #client;
  #caption = "";
  #text = "";

  constructor(root) {
    this.#client = root.querySelector(".clientText");
    const menu = new MenuBar(root.querySelector(".menubar"));
    menu.addMenu("Файл", [{ text: "Вихід", action: () => this.#onExit() }]);
    menu.addMenu("Дія", [
      { text: "Робота1", action: () => this.#onWork1() },
      { text: "Робота2", action: () => this.#onWork2() },
    ]);
    menu.addMenu("Довідка", [
      {
        text: "Про програму",
        action: () => alert("Лабораторна робота №1\nКозловський Ілля, ІМ-54"),
      },
    ]);
    this.#paint();
  }

  #paint() {
    this.#client.textContent = this.#caption ? this.#caption + this.#text : "";
  }

  async #onWork1() {
    const res = await Func_MOD1();
    if (res !== null) {
      this.#caption = "Вибрана група: ";
      this.#text = res;
      this.#paint();
    }
  }

  async #onWork2() {
    const res = await Func_MOD2();
    if (res !== null) {
      this.#caption = "Введений текст: ";
      this.#text = res;
      this.#paint();
    }
  }

  #onExit() {
    this.#caption = "";
    this.#text = "";
    this.#paint();
  }
}

new MainWindow(document.getElementById("app"));
