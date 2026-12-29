(function () {
  "use strict";

  const STORAGE_KEY = "conversor_esperto_v1";

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { history: [], favorites: [] };
      const parsed = JSON.parse(raw);
      return {
        history: Array.isArray(parsed.history) ? parsed.history.slice(0, 10) : [],
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites.slice(0, 10) : []
      };
    } catch (_err) {
      return { history: [], favorites: [] };
    }
  }

  let prefs = loadPrefs();

  function savePrefs() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  }

  function fillSelect(sel, items) {
    const opts = items.map(function (it) {
      const opt = document.createElement("option");
      opt.value = it.id;
      opt.textContent = it.label;
      return opt;
    });
    sel.replaceChildren.apply(sel, opts);
  }

  function renderLists() {
    const histEl = document.getElementById("history-list");
    const favEl = document.getElementById("fav-list");

    const buildList = function (arr, targetEl) {
      if (arr.length === 0) {
        const li = document.createElement("li");
        li.textContent = "Nenhum item salvo.";
        targetEl.replaceChildren(li);
        return;
      }
      const nodes = arr.map(function (expr) {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "history-btn";
        btn.textContent = expr;
        btn.addEventListener("click", function () {
          document.getElementById("nl-input").value = expr;
          runNatural(expr, false);
        });
        li.appendChild(btn);
        return li;
      });
      targetEl.replaceChildren.apply(targetEl, nodes);
    };

    buildList(prefs.history, histEl);
    buildList(prefs.favorites, favEl);
  }

  function runNatural(expr, record) {
    const out = window.NLParser.parseAndConvert(expr);
    document.getElementById("nl-result").textContent = out.ok ? out.result : out.message;
    if (out.ok && record) {
      prefs.history = [expr].concat(prefs.history.filter(function (i) { return i !== expr; })).slice(0, 10);
      savePrefs();
      renderLists();
    }
  }

  function updateCooking() {
    const val = parseFloat(document.getElementById("cook-val").value) || 0;
    const ing = document.getElementById("cook-ing").value;
    const from = document.getElementById("cook-from").value;
    const to = document.getElementById("cook-to").value;
    const out = window.UnitsLib.convertCooking(val, ing, from, to);
    document.getElementById("cook-result").textContent = out === null ? "Conversão inválida." : val + " " + from + " = " + out.toFixed(2) + " " + to;
  }

  function populateMeasureUnits() {
    const cat = document.getElementById("meas-cat").value;
    const list = window.UnitsLib.MEASURE_GROUPS[cat];
    fillSelect(document.getElementById("meas-from"), list);
    fillSelect(document.getElementById("meas-to"), list);
    if (list.length > 1) document.getElementById("meas-to").selectedIndex = 1;
    updateMeasure();
  }

  function updateMeasure() {
    const val = parseFloat(document.getElementById("meas-val").value) || 0;
    const cat = document.getElementById("meas-cat").value;
    const from = document.getElementById("meas-from").value;
    const to = document.getElementById("meas-to").value;
    const out = window.UnitsLib.convertMeasure(val, cat, from, to);
    document.getElementById("meas-result").textContent = out === null ? "Conversão inválida." : val + " " + from + " = " + out.toFixed(4) + " " + to;
  }

  function updateTemp() {
    const val = parseFloat(document.getElementById("temp-val").value) || 0;
    const from = document.getElementById("temp-from").value;
    const to = document.getElementById("temp-to").value;
    const out = window.UnitsLib.convertTemp(val, from, to);
    document.getElementById("temp-result").textContent = val + " " + from.toUpperCase() + " = " + out.toFixed(2) + " " + to.toUpperCase();
  }

  function updateFuel() {
    const val = parseFloat(document.getElementById("fuel-val").value) || 0;
    const from = document.getElementById("fuel-from").value;
    const to = document.getElementById("fuel-to").value;
    const out = window.UnitsLib.convertFuel(val, from, to);
    document.getElementById("fuel-result").textContent = val + " " + from + " = " + out.toFixed(2) + " " + to;
  }

  function updateSizes() {
    const cat = document.getElementById("size-cat").value;
    const rows = window.SizeTables.TABLES[cat] || [];
    const tbody = document.getElementById("size-tbody");
    const trs = rows.map(function (r) {
      const tr = document.createElement("tr");
      [r.br, r.us, r.eu].forEach(function (val) {
        const td = document.createElement("td");
        td.textContent = val;
        tr.appendChild(td);
      });
      return tr;
    });
    tbody.replaceChildren.apply(tbody, trs);
  }

  function updateRule3() {
    const a = parseFloat(document.getElementById("r3-a").value) || 0;
    const b = parseFloat(document.getElementById("r3-b").value) || 0;
    const c = parseFloat(document.getElementById("r3-c").value) || 0;
    document.getElementById("r3-result").textContent = a === 0 ? "A deve ser diferente de zero." : "Resultado (X) = " + ((b * c) / a).toFixed(4);
  }

  function init() {
    fillSelect(document.getElementById("cook-ing"), window.UnitsLib.INGREDIENTS);
    fillSelect(document.getElementById("cook-from"), window.UnitsLib.COOK_UNITS);
    fillSelect(document.getElementById("cook-to"), window.UnitsLib.COOK_UNITS);
    document.getElementById("cook-from").value = "xicara";
    document.getElementById("cook-to").value = "g";

    populateMeasureUnits();
    updateCooking();
    updateTemp();
    updateFuel();
    updateSizes();
    updateRule3();
    renderLists();

    document.getElementById("form-nl").addEventListener("submit", function (e) {
      e.preventDefault();
      const expr = document.getElementById("nl-input").value.trim();
      if (expr) runNatural(expr, true);
    });

    document.getElementById("btn-fav-nl").addEventListener("click", function () {
      const expr = document.getElementById("nl-input").value.trim();
      if (!expr) return;
      prefs.favorites = [expr].concat(prefs.favorites.filter(function (i) { return i !== expr; })).slice(0, 10);
      savePrefs();
      renderLists();
    });

    document.getElementById("btn-clear-history").addEventListener("click", function () {
      prefs.history = [];
      savePrefs();
      renderLists();
    });

    document.querySelectorAll(".preset-key").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const expr = btn.getAttribute("data-expr");
        document.getElementById("nl-input").value = expr;
        runNatural(expr, true);
      });
    });

    document.querySelectorAll(".tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-tab");
        document.querySelectorAll(".tab").forEach(function (t) {
          t.classList.toggle("active", t === btn);
        });
        document.querySelectorAll(".tab-panel").forEach(function (p) {
          p.classList.toggle("active", p.id === "panel-" + target);
        });
      });
    });

    ["cook-val", "cook-ing", "cook-from", "cook-to"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", updateCooking);
      document.getElementById(id).addEventListener("change", updateCooking);
    });
    document.getElementById("meas-cat").addEventListener("change", populateMeasureUnits);
    ["meas-val", "meas-from", "meas-to"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", updateMeasure);
      document.getElementById(id).addEventListener("change", updateMeasure);
    });
    ["temp-val", "temp-from", "temp-to"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", updateTemp);
      document.getElementById(id).addEventListener("change", updateTemp);
    });
    ["fuel-val", "fuel-from", "fuel-to"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", updateFuel);
      document.getElementById(id).addEventListener("change", updateFuel);
    });
    document.getElementById("size-cat").addEventListener("change", updateSizes);
    ["r3-a", "r3-b", "r3-c"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", updateRule3);
    });
  }

  init();
})();
