const Func_MOD1 = (() => {
  class GroupListDialog {
    #dlg;
    #list;
    #resolve;
    static #groups = [
      "ІМ-51",
      "ІМ-52",
      "ІМ-53",
      "ІМ-54",
      "ІМ-55",
      "ІП-51",
      "ІП-52",
      "ІП-53",
      "ІП-54",
      "ІП-55",
      "ІО-51",
      "ІО-52",
      "ІО-53",
      "ІО-54",
      "ІС-51",
      "ІС-52",
      "ІС-53",
      "ІТ-51",
      "ІТ-52",
      "ІК-51",
      "ІК-52",
    ];

    constructor() {
      this.#dlg = document.createElement("dialog");
      this.#dlg.className = "wdlg";
      this.#dlg.innerHTML =
        '<div class="dtitle">Робота 1 — вибір групи</div>' +
        '<div class="dbody"><label>Групи факультету ФІОТ:</label><select size="10"></select></div>' +
        '<div class="dbtns"><button class="def">Так</button><button>Відміна</button></div>';
      this.#list = this.#dlg.querySelector("select");
      this.#fillGroups();
      const [ok, cancel] = this.#dlg.querySelectorAll("button");
      ok.onclick = () => this.#onOk();
      cancel.onclick = () => this.#close(null);
      this.#list.ondblclick = () => this.#onOk();
      this.#dlg.addEventListener("cancel", (e) => {
        e.preventDefault();
        this.#close(null);
      });
    }

    #fillGroups() {
      for (const g of GroupListDialog.#groups) this.#list.add(new Option(g, g));
      this.#list.selectedIndex = 0;
    }

    #onOk() {
      if (this.#list.selectedIndex < 0) {
        alert("Спочатку виберіть рядок списку");
        return;
      }
      this.#close(this.#list.value);
    }

    #close(result) {
      this.#dlg.close();
      this.#dlg.remove();
      this.#resolve(result);
    }

    exec() {
      document.body.appendChild(this.#dlg);
      this.#dlg.showModal();
      return new Promise((r) => {
        this.#resolve = r;
      });
    }
  }

  return function Func_MOD1() {
    return new GroupListDialog().exec();
  };
})();
