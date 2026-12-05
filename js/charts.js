/* SPDX-License-Identifier: GPL-3.0-or-later
   Copyright 2026 miculpionier (https://miculpionier.ro) */
/* Charts drawn with the vendored Chart.js from the figures in js/data.js.
   Every chart on the site has a data table beside it in the page itself. */
(function () {
  "use strict";

  var D = window.LM_DATA;
  if (!D || !window.Chart) {
    return;
  }

  var charts = [];

  function css(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function palette() {
    var out = [];
    for (var i = 1; i <= 8; i += 1) {
      out.push(css("--series-" + i));
    }
    return out;
  }

  function eur(lk) {
    return lk / D.eur_rate;
  }

  function fmt(n, digits) {
    return n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  }

  /* the currency setting: "both", "lk" or "eur". In euro mode the money
     charts are drawn in euro, so their values are already converted. */
  function mode() {
    return document.documentElement.getAttribute("data-currency") || "both";
  }
  function bnLabel(v) {
    if (mode() === "eur") {
      return "€" + fmt(v, 1) + " billion";
    }
    if (mode() === "lk") {
      return "LK " + fmt(v, 1) + " billion";
    }
    return "LK " + fmt(v, 1) + " billion (€" + fmt(eur(v), 1) + " billion)";
  }
  function perMonthLabel(v) {
    if (mode() === "eur") {
      return "€" + fmt(v, 0) + " per resident per month";
    }
    if (mode() === "lk") {
      return "LK " + fmt(v, 0) + " per resident per month";
    }
    return "LK " + fmt(v, 0) + " (€" + fmt(eur(v), 0) + ") per resident per month";
  }
  /* euro mode: convert the values of a chart whose axis is in LK */
  function toEuro(cfg) {
    var scales = cfg.options.scales;
    var titled = ["x", "y"].filter(function (k) {
      return scales[k] && scales[k].title && /\bLK\b/.test(scales[k].title.text || "");
    });
    if (!titled.length) {
      return cfg;
    }
    titled.forEach(function (k) {
      scales[k].title.text = scales[k].title.text.replace(/\bLK\b/, "€");
    });
    cfg.data.datasets.forEach(function (d) {
      d.data = d.data.map(function (v) {
        return typeof v === "number" ? Math.round((v / D.eur_rate) * 10) / 10 : v;
      });
    });
    return cfg;
  }

  function baseOptions(yTitle) {
    var text = css("--text");
    var text2 = css("--text-2");
    var grid = css("--border");
    Chart.defaults.font.family = css("--font");
    Chart.defaults.font.size = 13;
    Chart.defaults.color = text2;
    return {
      responsive: true,
      maintainAspectRatio: false,
      animation: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? false : { duration: 300 },
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "bottom",
          align: "start",
          labels: { color: text, boxWidth: 12, boxHeight: 12, padding: 14, usePointStyle: false },
        },
        tooltip: {
          backgroundColor: css("--bg"),
          titleColor: text,
          bodyColor: text,
          borderColor: css("--border-strong"),
          borderWidth: 1,
          padding: 10,
          boxPadding: 4,
          usePointStyle: true,
        },
      },
      scales: {
        x: {
          grid: { display: false },
          border: { color: css("--border-strong") },
          ticks: { color: text2 },
        },
        y: {
          grid: { color: grid, drawTicks: false },
          border: { display: false },
          ticks: { color: text2, padding: 8 },
          title: { display: !!yTitle, text: yTitle, color: text2 },
        },
      },
    };
  }

  function sum(arr) {
    return arr.reduce(function (a, b) {
      return a + b;
    }, 0);
  }

  var REV_GROUPS = [
    ["Top-income surtax", ["surtax"]],
    ["Capital income tax", ["capital"]],
    ["Net wealth tax", ["wealth"]],
    ["Land value tax", ["land"]],
    ["Other taxes and levies", ["inherit", "corp", "ftt", "ctc", "transition"]],
    ["Needs contributions", ["pcontrib", "econtrib"]],
    ["Cooperative surpluses", ["coop"]],
    ["Second-round effects", ["growth", "downstream", "admin"]],
  ];

  var builders = {
    costByCategory: function () {
      var colors = palette();
      var o = baseOptions("LK billion, 2026 prices");
      o.scales.x.stacked = true;
      o.scales.y.stacked = true;
      o.plugins.tooltip.callbacks = {
        label: function (c) {
          return c.dataset.label + ": " + bnLabel(c.parsed.y);
        },
        footer: function (items) {
          return (
            "Total: " +
            bnLabel(
              sum(
                items.map(function (i) {
                  return i.parsed.y;
                }),
              ),
            )
          );
        },
      };
      return {
        type: "bar",
        data: {
          labels: D.years,
          datasets: D.cats.map(function (c, i) {
            return {
              label: c[1],
              data: D.cost_by_cat[c[0]],
              backgroundColor: colors[i],
              borderColor: css("--bg"),
              borderWidth: 1,
              borderRadius: 2,
              maxBarThickness: 44,
            };
          }),
        },
        options: o,
      };
    },

    revenueBySource: function () {
      var colors = palette();
      var o = baseOptions("LK billion, 2026 prices");
      o.scales.x.stacked = true;
      o.scales.y.stacked = true;
      o.plugins.tooltip.callbacks = {
        label: function (c) {
          return c.dataset.label + ": " + bnLabel(c.parsed.y);
        },
        footer: function (items) {
          return (
            "Total: " +
            bnLabel(
              sum(
                items.map(function (i) {
                  return i.parsed.y;
                }),
              ),
            )
          );
        },
      };
      return {
        type: "bar",
        data: {
          labels: D.years,
          datasets: REV_GROUPS.map(function (g, i) {
            return {
              label: g[0],
              data: D.years.map(function (y, yi) {
                return sum(
                  g[1].map(function (k) {
                    return D.revenue[k][yi];
                  }),
                );
              }),
              backgroundColor: colors[i],
              borderColor: css("--bg"),
              borderWidth: 1,
              borderRadius: 2,
              maxBarThickness: 44,
            };
          }),
        },
        options: o,
      };
    },

    balance: function () {
      var colors = palette();
      var o = baseOptions("LK billion, 2026 prices");
      o.plugins.tooltip.callbacks = {
        label: function (c) {
          return c.dataset.label + ": " + bnLabel(c.parsed.y);
        },
      };
      return {
        type: "bar",
        data: {
          labels: D.years,
          datasets: [
            {
              type: "line",
              label: "Stabilization Fund balance at year end",
              data: D.fund,
              borderColor: colors[0],
              backgroundColor: colors[0],
              borderWidth: 2,
              pointRadius: 4,
              pointHoverRadius: 6,
              tension: 0,
            },
            {
              type: "bar",
              label: "Annual program balance",
              data: D.balance,
              backgroundColor: colors[5],
              borderRadius: 4,
              maxBarThickness: 36,
            },
          ],
        },
        options: o,
      };
    },

    scenarios: function () {
      var colors = palette();
      var o = baseOptions("Fund balance, LK billion");
      o.plugins.tooltip.callbacks = {
        label: function (c) {
          return c.dataset.label + ": " + bnLabel(c.parsed.y);
        },
      };
      var names = Object.keys(D.scenarios);
      var floor = {
        label: "Fund floor, 1.5 percent of GDP",
        data: D.years.map(function (y) {
          return Math.round(D.gdp[String(y)] * 0.015 * 10) / 10;
        }),
        borderColor: css("--text-2"),
        backgroundColor: css("--text-2"),
        borderWidth: 1.5,
        borderDash: [2, 3],
        pointRadius: 0,
        pointHoverRadius: 0,
        tension: 0,
      };
      return {
        type: "line",
        data: {
          labels: D.years,
          datasets: [floor].concat(
            names.map(function (n, i) {
              return {
                label: n,
                data: D.scenarios[n],
                borderColor: colors[i],
                backgroundColor: colors[i],
                borderWidth: n === "Baseline" ? 3 : 2,
                borderDash: n === "Baseline" ? [] : i % 2 ? [6, 4] : [],
                pointRadius: 3,
                pointHoverRadius: 6,
                tension: 0,
              };
            }),
          ),
        },
        options: o,
      };
    },

    basket: function () {
      var colors = palette();
      var rows = D.cats.map(function (c) {
        var lines = D.lines.filter(function (l) {
          return l.cat === c[0];
        });
        return [
          c[1],
          sum(
            lines.map(function (l) {
              return l.per_resident_pm;
            }),
          ),
        ];
      });
      var o = baseOptions("");
      o.indexAxis = "y";
      o.interaction = { mode: "nearest", axis: "y", intersect: false };
      o.plugins.legend.display = false;
      o.scales.x.grid = { color: css("--border") };
      o.scales.y.grid = { display: false };
      o.scales.x.title = { display: true, text: "LK per resident per month", color: css("--text-2") };
      o.plugins.tooltip.callbacks = {
        label: function (c) {
          return perMonthLabel(c.parsed.x);
        },
      };
      return {
        type: "bar",
        data: {
          labels: rows.map(function (r) {
            return r[0];
          }),
          datasets: [
            {
              label: "Value per resident per month",
              data: rows.map(function (r) {
                return r[1];
              }),
              backgroundColor: colors[5],
              borderRadius: 4,
              maxBarThickness: 26,
            },
          ],
        },
        options: o,
      };
    },

    phaseIn: function () {
      var colors = palette();
      var o = baseOptions("Share of full entitlement, percent");
      o.scales.y.min = 0;
      o.scales.y.max = 100;
      o.plugins.tooltip.callbacks = {
        label: function (c) {
          return c.dataset.label + ": " + fmt(c.parsed.y, 0) + " percent";
        },
      };
      return {
        type: "line",
        data: {
          labels: D.years,
          datasets: D.cats.map(function (c, i) {
            var full = D.cost_by_cat[c[0]][D.cost_by_cat[c[0]].length - 1];
            return {
              label: c[1],
              data: D.cost_by_cat[c[0]].map(function (v) {
                return full ? Math.round((v / full) * 1000) / 10 : 0;
              }),
              borderColor: colors[i],
              backgroundColor: colors[i],
              borderWidth: 2,
              pointRadius: 3,
              stepped: false,
              tension: 0,
            };
          }),
        },
        options: o,
      };
    },

    surtax: function () {
      var colors = palette();
      var rows = D.surtax_rows.filter(function (r) {
        return r[4] > 0;
      });
      var o = baseOptions("LK billion per year");
      o.plugins.legend.display = false;
      o.plugins.tooltip.callbacks = {
        label: function (c) {
          return "Static yield: " + bnLabel(c.parsed.y);
        },
      };
      return {
        type: "bar",
        data: {
          labels: rows.map(function (r) {
            return r[0];
          }),
          datasets: [
            {
              label: "Static surtax yield",
              data: rows.map(function (r) {
                return r[4];
              }),
              backgroundColor: colors[0],
              borderRadius: 4,
              maxBarThickness: 56,
            },
          ],
        },
        options: o,
      };
    },

    indicator: function (canvas) {
      var key = canvas.getAttribute("data-key");
      var ind = D.indicators[key];
      var colors = palette();
      var labels = D.indicator_years.concat([2030, 2033, 2036]);
      var recorded = ind.hist.concat([null, null, null]);
      var target = D.indicator_years
        .map(function (y, i) {
          return i === D.indicator_years.length - 1 ? ind.hist[i] : null;
        })
        .concat([ind.targets["2030"], ind.targets["2033"], ind.targets["2036"]]);
      var digits = ind.unit === "index" ? 3 : 1;
      var o = baseOptions(ind.unit === "index" ? "Index" : "Percent");
      o.scales.x.type = "category";
      o.plugins.tooltip.callbacks = {
        label: function (c) {
          if (c.parsed.y === null) {
            return null;
          }
          return c.dataset.label + ": " + fmt(c.parsed.y, digits) + (ind.unit === "index" ? "" : " percent");
        },
      };
      return {
        type: "line",
        data: {
          labels: labels,
          datasets: [
            {
              label: "Recorded",
              data: recorded,
              borderColor: colors[0],
              backgroundColor: colors[0],
              borderWidth: 2,
              pointRadius: 4,
              spanGaps: false,
              tension: 0,
            },
            {
              label: "Target in the Act",
              data: target,
              borderColor: colors[5],
              backgroundColor: colors[5],
              borderWidth: 2,
              borderDash: [6, 4],
              pointRadius: 4,
              pointStyle: "rectRot",
              spanGaps: true,
              tension: 0,
            },
          ],
        },
        options: o,
      };
    },
  };

  function drawAll() {
    charts.forEach(function (c) {
      c.destroy();
    });
    charts = [];
    document.querySelectorAll("canvas[data-chart]").forEach(function (canvas) {
      var build = builders[canvas.getAttribute("data-chart")];
      if (build) {
        var cfg = build(canvas);
        charts.push(new Chart(canvas, mode() === "eur" ? toEuro(cfg) : cfg));
      }
    });
  }

  function start() {
    drawAll();
    document.addEventListener("lm:themechange", drawAll);
    document.addEventListener("lm:textchange", drawAll);
    window.addEventListener("beforeprint", function () {
      charts.forEach(function (c) {
        c.resize();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
