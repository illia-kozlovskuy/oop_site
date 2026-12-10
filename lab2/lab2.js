const ED = new ShapeObjectsEditor();

class MainWindow {
  #title;
  constructor(root) {
    this.#title = root.querySelector(".titlebar .t");
    new CanvasWindow(root.querySelector("canvas"), () => ED);
    const menu = new MenuBar(root.querySelector(".menubar"));
    menu.addMenu("Файл", [
      { text: "Вихід", action: () => (location.href = "../index.html") },
    ]);
    menu.addMenu("Об'єкти", [
      {
        text: "Крапка",
        action: () => {
          ED.StartPointEditor();
          this.#SetTitle("Крапка");
        },
      },
      {
        text: "Лінія",
        action: () => {
          ED.StartLineEditor();
          this.#SetTitle("Лінія");
        },
      },
      {
        text: "Прямокутник",
        action: () => {
          ED.StartRectEditor();
          this.#SetTitle("Прямокутник");
        },
      },
      {
        text: "Еліпс",
        action: () => {
          ED.StartEllipseEditor();
          this.#SetTitle("Еліпс");
        },
      },
    ]);
    menu.addMenu("Довідка", [
      {
        text: "Про програму",
        action: () =>
          alert(
            "Лабораторна робота №2\nГрафічний редактор об'єктів\nКозловський Ілля, ІМ-54, варіант 15"
          ),
      },
    ]);
  }
  #SetTitle(type) {
    this.#title.textContent = "Lab2 — режим: " + type;
  }
}

new MainWindow(document.getElementById("app"));
