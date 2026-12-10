const IDM = {
  POINT: 1,
  LINE: 2,
  RECT: 3,
  ELLIPSE: 4,
  LINEOO: 5,
  CUBE: 6,
  TABLE: 10,
};

class MainWindow {
  #objects;
  #view;
  #toolbar;
  #table;
  #currentType = 0;

  constructor(root) {
    const ed = MyEditor.getInstance();
    new CanvasWindow(root.querySelector("canvas"), () =>
      MyEditor.getInstance()
    );
    const menu = new MenuBar(root.querySelector(".menubar"));
    menu.addMenu("Файл", [
      { text: "Відкрити...", action: () => this.#OnOpen() },
      { text: "Зберегти як...", action: () => this.#OnSave() },
      "-",
      {
        text: "Вихід",
        action: () => {
          this.#table.Hide();
          location.href = "../index.html";
        },
      },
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
    this.#view = menu.addMenu(
      "Таблиця",
      [
        {
          id: IDM.TABLE,
          text: "Показати таблицю",
          action: () => this.#OnTable(),
        },
      ],
      () => this.#view.setChecked(IDM.TABLE, this.#table.IsVisible())
    );
    menu.addMenu("Довідка", [
      {
        text: "Про програму",
        action: () =>
          alert("Лабораторна робота №5\nКозловський Ілля, ІМ-54, варіант 15"),
      },
    ]);

    this.#toolbar = new MyToolbar(root.querySelector(".toolbar"), (id) =>
      this.#OnCommand(id)
    );
    for (const [id, icon, name] of tools)
      this.#toolbar.AddButton(id, ICONS[icon], name);

    for (const p of [
      new PointShape(),
      new LineShape(),
      new RectShape(),
      new EllipseShape(),
      new LineOOShape(),
      new CubeShape(),
    ])
      ShapeFactory.Register(p);

    this.#table = new MyTable();
    this.#table.SetOnSelect((row) => MyEditor.getInstance().Select(row));
    this.#table.SetOnDelete((row) => MyEditor.getInstance().Remove(row));
    this.#table.SetOnClose(() => MyEditor.getInstance().Select(-1));
    ed.SetOnChanged(() => this.#FillTable());
    window.addEventListener("pagehide", () => this.#table.Hide());
  }

  #OnCommand(id) {
    const ed = MyEditor.getInstance();
    switch (id) {
      case IDM.POINT:
        ed.Start(new PointShape());
        break;
      case IDM.LINE:
        ed.Start(new LineShape());
        break;
      case IDM.RECT:
        ed.Start(new RectShape());
        break;
      case IDM.ELLIPSE:
        ed.Start(new EllipseShape());
        break;
      case IDM.LINEOO:
        ed.Start(new LineOOShape());
        break;
      case IDM.CUBE:
        ed.Start(new CubeShape());
        break;
      default:
        return;
    }
    this.#currentType = id;
    this.#toolbar.OnSelect(id);
  }

  #OnInitMenuPopup() {
    for (const id of [1, 2, 3, 4, 5, 6])
      this.#objects.setChecked(id, id === this.#currentType);
  }

  #OnTable() {
    if (this.#table.IsVisible()) this.#table.Hide();
    else {
      this.#FillTable();
      this.#table.Show();
    }
  }

  #FillTable() {
    const ed = MyEditor.getInstance();
    this.#table.Clear();
    for (let i = 0; i < ed.Count; i++) {
      const s = ed.Get(i);
      this.#table.Add(s.Name(), s.X1, s.Y1, s.X2, s.Y2);
    }
  }

  #OnSave() {
    const blob = new Blob([MyEditor.getInstance().ToCSV()], {
      type: "text/csv;charset=utf-8",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "objects.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  #OnOpen() {
    const inp = document.createElement("input");
    inp.type = "file";
    inp.accept = ".csv,text/csv";
    inp.onchange = async () => {
      if (inp.files[0])
        MyEditor.getInstance().FromCSV(await inp.files[0].text());
    };
    inp.click();
  }
}

new MainWindow(document.getElementById("app"));
