(function () {
  "use strict";

  const INGREDIENTS = [
    { id: "agua", label: "Água", gPerMl: 1.00 },
    { id: "leite", label: "Leite integral", gPerMl: 1.03 },
    { id: "farinha", label: "Farinha de trigo", gPerMl: 0.50 },
    { id: "acucar", label: "Açúcar refinado", gPerMl: 0.85 },
    { id: "acucar_mascavo", label: "Açúcar mascavo", gPerMl: 0.80 },
    { id: "acucar_confeiteiro", label: "Açúcar de confeiteiro", gPerMl: 0.56 },
    { id: "manteiga", label: "Manteiga", gPerMl: 0.91 },
    { id: "oleo", label: "Óleo vegetal", gPerMl: 0.92 },
    { id: "azeite", label: "Azeite de oliva", gPerMl: 0.91 },
    { id: "mel", label: "Mel", gPerMl: 1.42 },
    { id: "arroz", label: "Arroz cru", gPerMl: 0.85 },
    { id: "feijao", label: "Feijão cru", gPerMl: 0.80 },
    { id: "aveia", label: "Aveia em flocos", gPerMl: 0.40 },
    { id: "cacau", label: "Cacau em pó", gPerMl: 0.42 },
    { id: "amido", label: "Amido de milho", gPerMl: 0.55 },
    { id: "sal", label: "Sal refinado", gPerMl: 1.20 },
    { id: "cafe", label: "Café moído", gPerMl: 0.36 },
    { id: "iogurte", label: "Iogurte natural", gPerMl: 1.04 },
    { id: "creme_leite", label: "Creme de leite", gPerMl: 1.01 },
    { id: "queijo_ralado", label: "Queijo ralado", gPerMl: 0.42 }
  ];

  const COOK_UNITS = [
    { id: "g", label: "Gramas (g)", type: "mass", toBase: 1 },
    { id: "kg", label: "Quilos (kg)", type: "mass", toBase: 1000 },
    { id: "oz", label: "Onças (oz)", type: "mass", toBase: 28.3495 },
    { id: "ml", label: "Mililitros (ml)", type: "vol", toBase: 1 },
    { id: "l", label: "Litros (l)", type: "vol", toBase: 1000 },
    { id: "xicara", label: "Xícara (240 ml)", type: "vol", toBase: 240 },
    { id: "colher_sopa", label: "Colher de sopa (15 ml)", type: "vol", toBase: 15 },
    { id: "colher_cha", label: "Colher de chá (5 ml)", type: "vol", toBase: 5 }
  ];

  const MEASURE_GROUPS = {
    comprimento: [
      { id: "mm", label: "Milímetro (mm)", toBase: 0.001 },
      { id: "cm", label: "Centímetro (cm)", toBase: 0.01 },
      { id: "m", label: "Metro (m)", toBase: 1 },
      { id: "km", label: "Quilômetro (km)", toBase: 1000 },
      { id: "in", label: "Polegada (in)", toBase: 0.0254 },
      { id: "ft", label: "Pé (ft)", toBase: 0.3048 },
      { id: "mi", label: "Milha (mi)", toBase: 1609.344 }
    ],
    peso: [
      { id: "mg", label: "Miligrama (mg)", toBase: 0.001 },
      { id: "g", label: "Grama (g)", toBase: 1 },
      { id: "kg", label: "Quilo (kg)", toBase: 1000 },
      { id: "oz", label: "Onça (oz)", toBase: 28.3495 },
      { id: "lb", label: "Libra (lb)", toBase: 453.592 }
    ],
    volume: [
      { id: "ml", label: "Mililitro (ml)", toBase: 1 },
      { id: "l", label: "Litro (l)", toBase: 1000 },
      { id: "cup", label: "Xícara (240 ml)", toBase: 240 },
      { id: "gal", label: "Galão US (gal)", toBase: 3785.41 }
    ]
  };

  function convertCooking(val, ingId, fromId, toId) {
    const ing = INGREDIENTS.find(function (i) { return i.id === ingId; }) || INGREDIENTS[0];
    const from = COOK_UNITS.find(function (u) { return u.id === fromId; });
    const to = COOK_UNITS.find(function (u) { return u.id === toId; });
    if (!from || !to) return null;

    const grams = from.type === "mass" ? val * from.toBase : val * from.toBase * ing.gPerMl;
    return to.type === "mass" ? grams / to.toBase : (grams / ing.gPerMl) / to.toBase;
  }

  function convertMeasure(val, group, fromId, toId) {
    const list = MEASURE_GROUPS[group] || [];
    const from = list.find(function (u) { return u.id === fromId; });
    const to = list.find(function (u) { return u.id === toId; });
    if (!from || !to) return null;
    return (val * from.toBase) / to.toBase;
  }

  function convertTemp(val, from, to) {
    let c = val;
    if (from === "f") c = (val - 32) * (5 / 9);
    else if (from === "k") c = val - 273.15;

    if (to === "f") return c * (9 / 5) + 32;
    if (to === "k") return c + 273.15;
    return c;
  }

  function convertFuel(val, from, to) {
    if (val <= 0) return 0;
    let kml = val;
    if (from === "l100") kml = 100 / val;
    else if (from === "mpg") kml = val * 0.425144;

    if (to === "l100") return 100 / kml;
    if (to === "mpg") return kml / 0.425144;
    return kml;
  }

  window.UnitsLib = {
    INGREDIENTS: INGREDIENTS,
    COOK_UNITS: COOK_UNITS,
    MEASURE_GROUPS: MEASURE_GROUPS,
    convertCooking: convertCooking,
    convertMeasure: convertMeasure,
    convertTemp: convertTemp,
    convertFuel: convertFuel
  };
})();
