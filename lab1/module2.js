const Func_MOD2 = (() => {
  class TextInputDialog {
    #dlg;
    #edit;
    #resolve;

    constructor() {
      this.#dlg = document.createElement("dialog");
      this.#dlg.className = "wdlg";
      this.#dlg.innerHTML =
        '<div class="dtitle">Робота 2 — введення тексту</div>' +
        '<div class="dbody"><label>Введіть рядок тексту:</label><input type="text" style="min-width:320px"></div>' +
        '<div class="dbtns"><button class="def">Так</button><button>Відміна</button></div>';
      this.#edit = this.#dlg.querySelector("input");
      const [ok, cancel] = this.#dlg.querySelectorAll("button");
      ok.onclick = () => this.#close(this.#edit.value);
      cancel.onclick = () => this.#close(null);
      this.#edit.onkeydown = (e) => {
        if (e.key === "Enter") this.#close(this.#edit.value);
      };
      this.#dlg.addEventListener("cancel", (e) => {
        e.preventDefault();
        this.#close(null);
      });
    }

    #close(result) {
      this.#dlg.close();
      this.#dlg.remove();
      this.#resolve(result);
    }

    exec() {
      document.body.appendChild(this.#dlg);
      this.#dlg.showModal();
      this.#edit.focus();
      return new Promise((r) => {
        this.#resolve = r;
      });
    }
  }

  return function Func_MOD2() {
    return new TextInputDialog().exec();
  };
})();
