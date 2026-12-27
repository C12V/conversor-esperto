(function () {
  "use strict";

  const UNIT_ALIASES = {
    g: "g", grama: "g", gramas: "g",
    kg: "kg", quilo: "kg", quilos: "kg",
    oz: "oz", onca: "oz", oncas: "oz",
    lb: "lb", libra: "lb", libras: "lb",
    ml: "ml", mililitro: "ml", mililitros: "ml",
    l: "l", litro: "l", litros: "l",
    xicara: "xicara", xicaras: "xicara", cup: "xicara", cups: "xicara",
    "colher de sopa": "colher_sopa", colheres: "colher_sopa", cs: "colher_sopa",
    "colher de cha": "colher_cha", cc: "colher_cha",
    mm: "mm", cm: "cm", m: "m", metro: "m", metros: "m", km: "km",
    in: "in", pol: "in", ft: "ft", pe: "ft", pes: "ft", mi: "mi",
    c: "c", celsius: "c", f: "f", fahrenheit: "f", k: "k", kelvin: "k",
    "km/l": "kml", kml: "kml", "l/100km": "l100", l100: "l100", mpg: "mpg"
  };

  const TEMP_UNITS = new Set(["c", "f", "k"]);
  const FUEL_UNITS = new Set(["kml", "l100", "mpg"]);
  const LEN_UNITS = new Set(["mm", "cm", "m", "km", "in", "ft", "mi"]);

  function normalizeText(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function findIngredient(middle) {
    const norm = normalizeText(middle);
    if (!norm) return "agua";
    const found = window.UnitsLib.INGREDIENTS.find(function (ing) {
      const lbl = normalizeText(ing.label);
      return lbl.includes(norm) || norm.includes(ing.id.replace("_", " ")) || norm.includes(ing.id);
    });
    return found ? found.id : "agua";
  }

  function parseAndConvert(raw) {
    const text = normalizeText(raw).replace(",", ".");
    const m = text.match(/^(-?\d+(?:\.\d+)?)\s*([a-z/]+)(?:\s+(?:de\s+)?(.+?))?\s+(?:em|para|to)\s+([a-z/]+)$/);
    if (!m) {
      return { ok: false, message: "Use o formato: 250g farinha em xicaras ou 380F em C." };
    }
    const val = parseFloat(m[1]);
    const fromKey = UNIT_ALIASES[m[2]];
    const middle = (m[3] || "").trim();
    const toKey = UNIT_ALIASES[m[4]];

    if (!fromKey || !toKey) {
      return { ok: false, message: "Unidade nao reconhecida. Tente g, kg, ml, l, xicaras, C, F, m, ft ou km/l." };
    }

    if (TEMP_UNITS.has(fromKey) && TEMP_UNITS.has(toKey)) {
      const out = window.UnitsLib.convertTemp(val, fromKey, toKey);
      return { ok: true, result: val + " " + fromKey.toUpperCase() + " = " + out.toFixed(2) + " " + toKey.toUpperCase() };
    }

    if (FUEL_UNITS.has(fromKey) && FUEL_UNITS.has(toKey)) {
      const out = window.UnitsLib.convertFuel(val, fromKey, toKey);
      return { ok: true, result: val + " " + m[2] + " = " + out.toFixed(2) + " " + m[4] };
    }

    if (LEN_UNITS.has(fromKey) && LEN_UNITS.has(toKey)) {
      const out = window.UnitsLib.convertMeasure(val, "comprimento", fromKey, toKey);
      return { ok: true, result: val + " " + fromKey + " = " + out.toFixed(3) + " " + toKey };
    }

    const ingId = findIngredient(middle);
    const out = window.UnitsLib.convertCooking(val, ingId, fromKey, toKey);
    if (out === null) {
      return { ok: false, message: "Combinacao de unidades incompativel." };
    }
    const ingObj = window.UnitsLib.INGREDIENTS.find(function (i) { return i.id === ingId; });
    return {
      ok: true,
      result: val + " " + m[2] + " de " + ingObj.label.toLowerCase() + " = " + out.toFixed(2) + " " + m[4]
    };
  }

  window.NLParser = {
    parseAndConvert: parseAndConvert
  };
})();
