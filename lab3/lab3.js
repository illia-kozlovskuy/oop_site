const IDM = { POINT: 1, LINE: 2, RECT: 3, ELLIPSE: 4 };
const ED = new ShapeObjectsEditor();

class MainWindow {
  #objects;
  #toolbar;
  #currentType = 0;

  constructor(root) {
    new CanvasWindow(root.querySelector("canvas"), () => ED);
    const menu = new MenuBar(root.querySelector(".menubar"));
    menu.addMenu("Файл", [
      { text: "Вихід", action: () => (location.href = "../index.html") },
    ]);
    this.#objects = menu.addMenu(
      "Об'єкти",
      [
        {
          id: IDM.POINT,
          text: "Крапка",
          action: () => this.#OnCommand(IDM.POINT),
        },
        {
          id: IDM.LINE,
          text: "Лінія",
          action: () => this.#OnCommand(IDM.LINE),
        },
        {
          id: IDM.RECT,
          text: "Прямокутник",
          action: () => this.#OnCommand(IDM.RECT),
        },
        {
          id: IDM.ELLIPSE,
          text: "Еліпс",
          action: () => this.#OnCommand(IDM.ELLIPSE),
        },
      ],
      () => this.#OnInitMenuPopup()
    );
    menu.addMenu("Довідка", [
      {
        text: "Про програму",
        action: () =>
          alert("Лабораторна робота №3\nКозловський Ілля, ІМ-54, Ж = 16"),
      },
    ]);

    this.#toolbar = new MyToolbar(root.querySelector(".toolbar"), (id) =>
      this.#OnCommand(id)
    );
    this.#toolbar.AddButton(IDM.POINT, ICONS.point, "Крапка");
    this.#toolbar.AddButton(IDM.LINE, ICONS.line, "Лінія");
    this.#toolbar.AddButton(IDM.RECT, ICONS.rect, "Прямокутник");
    this.#toolbar.AddButton(IDM.ELLIPSE, ICONS.ellipse, "Еліпс");
  }

  #OnCommand(id) {
    switch (id) {
      case IDM.POINT:
        ED.StartPointEditor();
        break;
      case IDM.LINE:
        ED.StartLineEditor();
        break;
      case IDM.RECT:
        ED.StartRectEditor();
        break;
      case IDM.ELLIPSE:
        ED.StartEllipseEditor();
        break;
      default:
        return;
    }
    this.#currentType = id;
    this.#toolbar.OnSelect(id);
  }

  #OnInitMenuPopup() {
    for (const id of Object.values(IDM))
      this.#objects.setChecked(id, id === this.#currentType);
  }
}

new MainWindow(document.getElementById("app"));
