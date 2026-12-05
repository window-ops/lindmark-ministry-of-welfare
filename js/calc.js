/* SPDX-License-Identifier: GPL-3.0-or-later
   Copyright 2026 miculpionier (https://miculpionier.ro) */
/* Entitlement and tax calculator. Uses the rates of the Basic Needs Act, the
   Entitlement Decree and the Revenue and Capital Controls Act as held in js/data.js. */
(function () {
  "use strict";

  var D = window.LM_DATA;
  var form = document.getElementById("calc-form");
  if (!D || !form) {
    return;
  }

  var C = D.calc;
  var lines = {};
  D.lines.forEach(function (l) {
    lines[l.id] = l;
  });

  function num(id) {
    var el = document.getElementById(id);
    var v = parseFloat(String(el.value).replace(/[^0-9.]/g, ""));
    return isFinite(v) && v > 0 ? v : 0;
  }

  function fmt(n) {
    return Math.round(n).toLocaleString("en-US");
  }

  function money(lk) {
    return "LK " + fmt(lk) + ' <span class="eur">(€' + fmt(lk / D.eur_rate) + ")</span>";
  }

  function banded(amount, bands) {
    var tax = 0;
    bands.forEach(function (b) {
      var lo = b[0];
      var hi = b[1] === null ? Infinity : b[1];
      if (amount > lo) {
        tax += (Math.min(amount, hi) - lo) * b[2];
      }
    });
    return tax;
  }

  /* Persons in each eligibility group for every entitlement line. */
  function units(h) {
    var persons = h.a + h.s + h.c0 + h.c6 + h.c8;
    return {
      all: persons,
      child0_5: h.c0,
      adult: h.a,
      adult_all: h.a + h.s,
      age8: h.a + h.s + h.c8,
      household: persons > 0 ? 1 : 0,
      unable: Math.min(h.u, h.a),
    };
  }

  var CREDIT = ["food", "clothing", "hygiene", "shelter"];
  var QUANTITY = ["water", "sanitation", "electricity", "heating", "gas"];
  var DIGITAL = ["phone", "internet", "workstation", "transport"];

  function calculate() {
    var h = {
      a: num("c-adults"),
      s: num("c-seniors"),
      c0: num("c-child0"),
      c6: num("c-child6"),
      c8: num("c-child8"),
      u: num("c-unable"),
    };
    var u = units(h);
    var rows = [];
    var total = 0;
    function add(group, ids) {
      ids.forEach(function (id) {
        var l = lines[id];
        var n = u[l.basis];
        if (!n) {
          return;
        }
        var monthly = l.unit_value * n;
        total += monthly;
        rows.push([group, l.name, n, monthly]);
      });
    }
    add("Entitlement credit", CREDIT);
    add("Free basic amount", QUANTITY);
    add("Devices, connection and travel", DIGITAL);
    add("Learning", ["childcare", "training", "digiskills"]);
    add("Cash", ["income"]);

    var services = 0;
    [
      "healthcare",
      "mental",
      "dental",
      "medicines",
      "maternity",
      "disability",
      "eldercare",
      "school",
      "legal",
      "safety",
      "participation",
      "information",
      "access",
      "bank",
    ].forEach(function (id) {
      services += lines[id].unit_value * u[lines[id].basis];
    });

    var earned = num("c-income");
    var capital = num("c-capital");
    var wealth = num("c-wealth");
    var surtax = banded(earned, C.surtax_bands);
    var contrib = Math.max(0, earned - C.personal_contrib_from) * C.personal_contrib;
    var capTax = Math.max(0, capital - C.capital_exempt) * C.capital_rate_up;
    var wealthTax = banded(wealth, C.wealth_bands);
    var addedTax = surtax + contrib + capTax + wealthTax;

    var out = document.getElementById("calc-result");
    var html = "";
    html += "<h2>Your household at full phase-in</h2>";
    html +=
      "<p>Values are monthly at 2026 prices unless marked as yearly. Euro amounts use the reference rate of LK " +
      D.eur_rate.toFixed(2) +
      " per euro.</p>";
    if (rows.length) {
      html +=
        '<div class="table-wrap" tabindex="0"><table><caption>Entitlements that can be counted in money</caption>' +
        '<thead><tr><th scope="col">Entitlement</th><th scope="col" class="num">Persons or units</th>' +
        '<th scope="col" class="num">Value per month</th></tr></thead><tbody>';
      var group = "";
      rows.forEach(function (r) {
        if (r[0] !== group) {
          group = r[0];
          html += '<tr class="group"><th scope="colgroup" colspan="3">' + group + "</th></tr>";
        }
        html +=
          "<tr><td>" + r[1] + '</td><td class="num">' + r[2] + '</td><td class="num">' + money(r[3]) + "</td></tr>";
      });
      html +=
        '</tbody><tfoot><tr><th scope="row" colspan="2">Total per month</th><td class="num">' +
        money(total) +
        "</td></tr>" +
        '<tr><th scope="row" colspan="2">Total per year</th><td class="num">' +
        money(total * 12) +
        "</td></tr></tfoot></table></div>";
      html +=
        "<p>Public services with no charge at the point of use, such as healthcare, schooling and care, are valued at " +
        money(services) +
        " per month for a household of this size, using average cost per resident.</p>";
    } else {
      html += "<p>Enter at least one household member to see the entitlements.</p>";
    }
    html +=
      '<div class="table-wrap" tabindex="0"><table><caption>Added tax for the person whose income and wealth you entered</caption>' +
      '<thead><tr><th scope="col">Measure</th><th scope="col">Legal basis</th><th scope="col" class="num">Added tax per year</th></tr></thead><tbody>' +
      '<tr><td>Top-income surtax</td><td>Revenue Act, section 3</td><td class="num">' +
      money(surtax) +
      "</td></tr>" +
      '<tr><td>Personal needs contribution</td><td>Revenue Act, section 8</td><td class="num">' +
      money(contrib) +
      "</td></tr>" +
      '<tr><td>Capital income tax increase</td><td>Revenue Act, section 12</td><td class="num">' +
      money(capTax) +
      "</td></tr>" +
      '<tr><td>Net wealth tax</td><td>Revenue Act, section 16</td><td class="num">' +
      money(wealthTax) +
      "</td></tr>" +
      '</tbody><tfoot><tr><th scope="row" colspan="2">Total added tax per year</th><td class="num">' +
      money(addedTax) +
      "</td></tr></tfoot></table></div>";
    var net = total * 12 - addedTax;
    html += "<p>Yearly value of the counted entitlements minus the added tax:</p>";
    html += '<p class="net' + (net < 0 ? " neg" : "") + '">' + (net < 0 ? "−" : "") + money(Math.abs(net)) + "</p>";
    html +=
      '<p class="muted">The calculator leaves out the land value tax, the employer needs contribution and taxes paid by companies you own. ' +
      "Existing benefits that the program replaces are also left out, so the figure overstates the gain for households that already receive housing allowance or social assistance.</p>";
    out.innerHTML = html;
  }

  form.addEventListener("input", calculate);
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    calculate();
    document.getElementById("calc-result").focus();
  });
  calculate();
})();
