const IDM = { POINT: 1, LINE: 2, RECT: 3, ELLIPSE: 4, LINEOO: 5, CUBE: 6 };
const ED = new MyEditor();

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
    const tools = [
      [IDM.POINT, "point", "Крапка"],
      [IDM.LINE, "line", "Лінія"],
      [IDM.RECT, "rect", "Прямокутник"],
      [IDM.ELLIPSE, "ellipse", "Еліпс"],
      [IDM.LINEOO, "lineoo", "Лінія з кружечками"],
      [IDM.CUBE, "cube", "Каркас куба"],
    ];
    this.#objects = menu.addMenu(
      "Об'єкти",
      tools.map(([id, , name]) => ({
        id,
        text: name,
        action: () => this.#OnCommand(id),
      })),
      () => this.#OnInitMenuPopup()
    );
    menu.addMenu("Довідка", [
      {
        text: "Про програму",
        action: () =>
          alert("Лабораторна робота №4\nКозловський Ілля, ІМ-54, варіант 15"),
      },
    ]);
    this.#toolbar = new MyToolbar(root.querySelector(".toolbar"), (id) =>
      this.#OnCommand(id)
    );
    for (const [id, icon, name] of tools)
      this.#toolbar.AddButton(id, ICONS[icon], name);
  }

  #OnCommand(id) {
    switch (id) {
      case IDM.POINT:
        ED.Start(new PointShape());
        break;
      case IDM.LINE:
        ED.Start(new LineShape());
        break;
      case IDM.RECT:
        ED.Start(new RectShape());
        break;
      case IDM.ELLIPSE:
        ED.Start(new EllipseShape());
        break;
      case IDM.LINEOO:
        ED.Start(new LineOOShape());
        break;
      case IDM.CUBE:
        ED.Start(new CubeShape());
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
