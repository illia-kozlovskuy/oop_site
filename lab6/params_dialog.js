const AskVectorParams = (() => {
  return function AskVectorParams(defaults, onOk) {
    const dlg = document.createElement("dialog");
    dlg.className = "wdlg";
    dlg.innerHTML =
      '<div class="dtitle">Параметри вектора</div><div class="dbody">' +
      `<label>Кількість елементів n:</label><input type="number" min="1" max="1000" value="${defaults.n}">` +
      `<label>Min:</label><input type="number" step="0.01" value="${defaults.min}">` +
      `<label>Max:</label><input type="number" step="0.01" value="${defaults.max}"></div>` +
      '<div class="dbtns"><button class="def">Виконати</button><button>Відміна</button></div>';
    const [n, mn, mx] = dlg.querySelectorAll("input");
    const [ok, cancel] = dlg.querySelectorAll("button");
    const close = () => {
      dlg.close();
      dlg.remove();
    };
    ok.onclick = () => {
      const p = {
        n: parseInt(n.value, 10),
        min: parseFloat(mn.value),
        max: parseFloat(mx.value),
      };
      if (!(p.n >= 1 && p.n <= 1000)) {
        alert("n має бути від 1 до 1000");
        return;
      }
      if (!(p.min <= p.max)) {
        alert("Min не може бути більшим за Max");
        return;
      }
      close();
      onOk(p);
    };
    cancel.onclick = close;
    document.body.appendChild(dlg);
    dlg.showModal();
  };
})();
