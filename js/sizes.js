(function () {
  "use strict";

  const TABLES = {
    calcado_br: [
      { br: "34", us: "5 (F) / 3.5 (M)", eu: "36" },
      { br: "35", us: "6 (F) / 4.5 (M)", eu: "37" },
      { br: "36", us: "6.5 (F) / 5 (M)", eu: "38" },
      { br: "37", us: "7.5 (F) / 6 (M)", eu: "39" },
      { br: "38", us: "8 (F) / 7 (M)", eu: "40" },
      { br: "39", us: "9 (F) / 7.5 (M)", eu: "41" },
      { br: "40", us: "9.5 (F) / 8.5 (M)", eu: "42" },
      { br: "41", us: "10.5 (F) / 9.5 (M)", eu: "43" },
      { br: "42", us: "11 (F) / 10 (M)", eu: "44" },
      { br: "43", us: "12 (F) / 11 (M)", eu: "45" }
    ],
    roupa_sup: [
      { br: "PP", us: "XS", eu: "44" },
      { br: "P", us: "S", eu: "46" },
      { br: "M", us: "M", eu: "48-50" },
      { br: "G", us: "L", eu: "52-54" },
      { br: "GG", us: "XL", eu: "56" },
      { br: "XGG", us: "XXL", eu: "58-60" }
    ],
    calca_num: [
      { br: "36", us: "28", eu: "44" },
      { br: "38", us: "30", eu: "46" },
      { br: "40", us: "31", eu: "48" },
      { br: "42", us: "33", eu: "50" },
      { br: "44", us: "34", eu: "52" },
      { br: "46", us: "36", eu: "54" },
      { br: "48", us: "38", eu: "56" }
    ]
  };

  window.SizeTables = {
    TABLES: TABLES
  };
})();
