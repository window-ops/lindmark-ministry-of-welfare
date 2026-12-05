/* SPDX-License-Identifier: GPL-3.0-or-later
   Copyright 2026 miculpionier (https://miculpionier.ro) */
/* Site behavior: theme, text size, menu, side contents, search, back to top.
   No dependencies and no network requests. Works when pages are opened from the file system. */
(function () {
  "use strict";

  var root = document.documentElement;
  /* Settings live in sessionStorage by default, or in localStorage when the
     resident chooses to remember them on this device. */
  var KEYS = ["lm-theme", "lm-text", "lm-spacing", "lm-focus", "lm-toc", "lm-wrap", "lm-currency"];
  function area(name) {
    try {
      return window[name];
    } catch (e) {
      return null;
    }
  }
  function useLocal() {
    var l = area("localStorage");
    try {
      return !!l && l.getItem("lm-store") === "local";
    } catch (e) {
      return false;
    }
  }
  var store = {
    get: function (key) {
      try {
        return area(useLocal() ? "localStorage" : "sessionStorage").getItem(key);
      } catch (e) {
        return null;
      }
    },
    set: function (key, value) {
      try {
        var s = area(useLocal() ? "localStorage" : "sessionStorage");
        if (value === null) {
          s.removeItem(key);
        } else {
          s.setItem(key, value);
        }
      } catch (e) {
        /* storage unavailable: the setting lasts for this page only */
      }
    },
    remember: function (local) {
      try {
        var from = area(local ? "sessionStorage" : "localStorage");
        var to = area(local ? "localStorage" : "sessionStorage");
        KEYS.forEach(function (k) {
          var v = from.getItem(k);
          if (v !== null) {
            to.setItem(k, v);
          }
          from.removeItem(k);
        });
        if (local) {
          area("localStorage").setItem("lm-store", "local");
        } else {
          area("localStorage").removeItem("lm-store");
        }
      } catch (e) {
        /* storage unavailable */
      }
    },
  };

  /* Text size steps, as data-text values and their percent. */
  var TEXT_STEPS = { "-1": 90, 0: 100, 1: 112.5, 2: 125, 3: 137.5, 4: 150 };
  var TEXT_MIN = -1;
  var TEXT_MAX = 4;

  /* ---------- Color mode ---------- */
  function systemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function currentTheme() {
    return root.getAttribute("data-theme") || systemTheme();
  }

  function applyTheme(choice, save) {
    if (choice === "light" || choice === "dark") {
      root.setAttribute("data-theme", choice);
    } else {
      root.removeAttribute("data-theme");
      choice = "system";
    }
    if (save) {
      store.set("lm-theme", choice === "system" ? null : choice);
    }
    document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-theme-set") === choice ? "true" : "false");
    });
    document.dispatchEvent(new CustomEvent("lm:themechange", { detail: { theme: currentTheme() } }));
  }

  /* ---------- Text size ---------- */
  function currentText() {
    var v = parseInt(root.getAttribute("data-text") || "0", 10);
    return isFinite(v) ? Math.min(TEXT_MAX, Math.max(TEXT_MIN, v)) : 0;
  }

  function applyText(step, save) {
    step = Math.min(TEXT_MAX, Math.max(TEXT_MIN, step));
    if (step === 0) {
      root.removeAttribute("data-text");
    } else {
      root.setAttribute("data-text", String(step));
    }
    if (save) {
      store.set("lm-text", step === 0 ? null : String(step));
    }
    var out = document.getElementById("a11y-text-value");
    if (out) {
      out.textContent = TEXT_STEPS[step] + " percent";
    }
    document.querySelectorAll("[data-text-step]").forEach(function (btn) {
      var d = parseInt(btn.getAttribute("data-text-step"), 10);
      btn.disabled = (d < 0 && step <= TEXT_MIN) || (d > 0 && step >= TEXT_MAX);
    });
    if (save) {
      document.dispatchEvent(new CustomEvent("lm:textchange"));
    }
  }

  /* ---------- Spacing ---------- */
  function applySpacing(wide, save) {
    if (wide) {
      root.setAttribute("data-spacing", "wide");
    } else {
      root.removeAttribute("data-spacing");
    }
    if (save) {
      store.set("lm-spacing", wide ? "wide" : null);
      document.dispatchEvent(new CustomEvent("lm:textchange"));
    }
    var sw = document.getElementById("a11y-spacing");
    if (sw) {
      sw.checked = wide;
    }
  }

  /* ---------- Focus highlight ----------
     Off by default: the plain outline in the accent color. The yellow
     highlight is stored as "yellow" when a reader turns it on. */
  function applyFocus(yellow, save) {
    if (yellow) {
      root.removeAttribute("data-focus");
    } else {
      root.setAttribute("data-focus", "plain");
    }
    if (save) {
      store.set("lm-focus", yellow ? "yellow" : null);
    }
    var sw = document.getElementById("a11y-focus");
    if (sw) {
      sw.checked = yellow;
    }
  }

  /* ---------- Balanced line endings (pretty wrap) ---------- */
  function applyWrap(on, save) {
    if (on) {
      root.removeAttribute("data-wrap");
    } else {
      root.setAttribute("data-wrap", "off");
    }
    if (save) {
      store.set("lm-wrap", on ? null : "off");
      document.dispatchEvent(new CustomEvent("lm:textchange"));
    }
    var sw = document.getElementById("a11y-wrap");
    if (sw) {
      sw.checked = on;
    }
  }

  /* ---------- Currency: LK and euro, LK only, or euro only ----------
     Amounts are written as "LK 1,600 (€143)", or in tables as a figure with
     the euro value below it. The page marks each pair once, then a class on
     the root element shows both, LK only or euro only. */
  var AMOUNT = "[0-9][0-9.,]*(?:[ \u00a0](?:thousand|million|billion|trillion))?";
  var PAIR = new RegExp("LK[ \u00a0](" + AMOUNT + ")[ \u00a0]\\((€" + AMOUNT + ")\\)");
  var LK_END = new RegExp("LK[ \u00a0]" + AMOUNT + "\\s*$");
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|CODE|PRE|NOSCRIPT)$/;
  function span(cls, text) {
    var el = document.createElement("span");
    el.className = cls;
    if (text) {
      el.textContent = text;
    }
    return el;
  }
  function fillEur(el, inner) {
    el.textContent = " ";
    el.appendChild(span("cur-p", "("));
    el.appendChild(document.createTextNode(inner));
    el.appendChild(span("cur-p", ")"));
  }
  /* "LK 1,600 (€143)" written as plain text */
  function markText(node) {
    var m = PAIR.exec(node.nodeValue);
    while (m) {
      var rest = node.splitText(m.index);
      var after = rest.splitText(m[0].length);
      var lk = span("cur-lk", "LK " + m[1]);
      var eur = span("eur");
      eur.setAttribute("data-cur", "");
      fillEur(eur, m[2]);
      rest.parentNode.insertBefore(lk, rest);
      rest.parentNode.insertBefore(eur, rest);
      rest.parentNode.removeChild(rest);
      node = after;
      m = PAIR.exec(node.nodeValue);
    }
  }
  /* "LK 1,600 <span class="eur">(€143)</span>" or "87.3<span class="eur">€7.8</span>" */
  function markEur(el) {
    if (el.hasAttribute("data-cur")) {
      return;
    }
    el.setAttribute("data-cur", "");
    var prev = el.previousSibling;
    var text = el.textContent;
    var paren = /^\s*\((.*)\)\s*$/.exec(text);
    if (!prev || prev.nodeType !== 3) {
      el.classList.add("cur-keep");
      return;
    }
    var v = prev.nodeValue;
    var m = paren ? LK_END.exec(v) : /[0-9][0-9.,]*\s*$/.exec(v);
    if (!m) {
      el.classList.add("cur-keep");
      return;
    }
    var lkText = v.slice(m.index).replace(/\s+$/, "");
    prev.nodeValue = v.slice(0, m.index);
    el.parentNode.insertBefore(span("cur-lk", lkText), el);
    if (paren) {
      fillEur(el, paren[1]);
    }
  }
  /* table captions and headers name the unit: LK becomes € in euro mode */
  function markUnits(table) {
    if (table.hasAttribute("data-cur")) {
      return;
    }
    table.setAttribute("data-cur", "");
    table.querySelectorAll("caption, th").forEach(function (cell) {
      var walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT, null);
      var nodes = [];
      var n;
      while ((n = walker.nextNode())) {
        nodes.push(n);
      }
      nodes.forEach(function (node) {
        var re = /,\s*euro values below each figure|\s*Euro values below each figure\.|\bLK\b/;
        var m = re.exec(node.nodeValue);
        while (m) {
          var rest = node.splitText(m.index);
          var after = rest.splitText(m[0].length);
          if (m[0] === "LK") {
            rest.parentNode.insertBefore(span("cur-lk", "LK"), rest);
            rest.parentNode.insertBefore(span("cur-eu", "€"), rest);
          } else {
            rest.parentNode.insertBefore(span("cur-both", m[0]), rest);
          }
          rest.parentNode.removeChild(rest);
          node = after;
          m = re.exec(node.nodeValue);
        }
      });
    });
  }
  var marking = false;
  function markAmounts(scope) {
    if (marking || !scope) {
      return;
    }
    marking = true;
    var walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentNode;
        if (!p || SKIP.test(p.nodeName) || (p.closest && p.closest(".eur, .cur-lk, svg, [contenteditable]"))) {
          return NodeFilter.FILTER_REJECT;
        }
        return node.nodeValue.indexOf("(€") === -1 ? NodeFilter.FILTER_SKIP : NodeFilter.FILTER_ACCEPT;
      },
    });
    var texts = [];
    var t;
    while ((t = walker.nextNode())) {
      texts.push(t);
    }
    texts.forEach(markText);
    (scope.querySelectorAll ? scope : document).querySelectorAll(".eur:not([data-cur])").forEach(markEur);
    /* headline figures: the LK figure, then its euro value on the next line */
    (scope.querySelectorAll ? scope : document).querySelectorAll(".fig-eur:not([data-cur])").forEach(function (el) {
      el.setAttribute("data-cur", "");
      var fig = el.previousElementSibling;
      if (fig && fig.classList.contains("fig")) {
        fig.classList.add("cur-lk");
      }
    });
    (scope.querySelectorAll ? scope : document).querySelectorAll("table:not([data-cur])").forEach(function (table) {
      if (table.querySelector("td .cur-lk")) {
        markUnits(table);
      }
    });
    marking = false;
  }
  function applyCurrency(choice, save) {
    if (choice === "lk" || choice === "eur") {
      root.setAttribute("data-currency", choice);
    } else {
      root.removeAttribute("data-currency");
      choice = "both";
    }
    if (save) {
      store.set("lm-currency", choice === "both" ? null : choice);
      document.dispatchEvent(new CustomEvent("lm:currency", { detail: { currency: choice } }));
      document.dispatchEvent(new CustomEvent("lm:textchange"));
    }
    document.querySelectorAll("[data-currency-set]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-currency-set") === choice ? "true" : "false");
    });
  }

  function applyStoreUi() {
    var sw = document.getElementById("a11y-store");
    var note = document.getElementById("a11y-store-note");
    var local = useLocal();
    if (sw) {
      sw.checked = local;
    }
    if (note) {
      note.textContent = local
        ? "Settings are saved in this browser until you turn this off."
        : "Settings last until you close the browser tab.";
    }
  }

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  ready(function () {
    applyTheme(root.getAttribute("data-theme") || "system", false);
    applyText(currentText(), false);
    applySpacing(root.getAttribute("data-spacing") === "wide", false);
    applyFocus(root.getAttribute("data-focus") !== "plain", false);
    applyWrap(root.getAttribute("data-wrap") !== "off", false);
    applyCurrency(root.getAttribute("data-currency") || "both", false);
    applyStoreUi();
    /* mark the amounts on the page, and those that scripts add later */
    markAmounts(document.body);
    if (window.MutationObserver) {
      var pending = false;
      new MutationObserver(function (records) {
        if (marking || pending) {
          return;
        }
        var added = records.some(function (r) {
          return r.addedNodes.length > 0;
        });
        if (added) {
          pending = true;
          window.requestAnimationFrame(function () {
            pending = false;
            markAmounts(document.body);
          });
        }
      }).observe(document.body, { childList: true, subtree: true });
    }

    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
      if (!root.getAttribute("data-theme")) {
        applyTheme("system", false);
      }
    });

    /* ---------- Accessibility panel ---------- */
    var a11yBtn = document.getElementById("a11y-btn");
    var a11yPanel = document.getElementById("a11y-panel");
    function setPanel(open, focusBack) {
      if (!a11yBtn || !a11yPanel) {
        return;
      }
      a11yPanel.hidden = !open;
      a11yBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var first = a11yPanel.querySelector("button");
        if (first) {
          first.focus();
        }
      } else if (focusBack) {
        a11yBtn.focus();
      }
    }
    if (a11yBtn && a11yPanel) {
      a11yBtn.addEventListener("click", function () {
        setPanel(a11yPanel.hidden, false);
      });
      a11yPanel.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          setPanel(false, true);
        }
      });
      document.addEventListener("click", function (e) {
        if (!a11yPanel.hidden && !a11yPanel.contains(e.target) && !a11yBtn.contains(e.target)) {
          setPanel(false, false);
        }
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !a11yPanel.hidden) {
          setPanel(false, true);
        }
      });
      document.querySelectorAll("[data-text-step]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyText(currentText() + parseInt(btn.getAttribute("data-text-step"), 10), true);
        });
      });
      document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyTheme(btn.getAttribute("data-theme-set"), true);
        });
      });
      document.querySelectorAll("[data-currency-set]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyCurrency(btn.getAttribute("data-currency-set"), true);
        });
      });
      var spacingSwitch = document.getElementById("a11y-spacing");
      if (spacingSwitch) {
        spacingSwitch.addEventListener("change", function () {
          applySpacing(spacingSwitch.checked, true);
        });
      }
      var focusSwitch = document.getElementById("a11y-focus");
      if (focusSwitch) {
        focusSwitch.addEventListener("change", function () {
          applyFocus(focusSwitch.checked, true);
        });
      }
      var wrapSwitch = document.getElementById("a11y-wrap");
      if (wrapSwitch) {
        wrapSwitch.addEventListener("change", function () {
          applyWrap(wrapSwitch.checked, true);
        });
      }
      var storeSwitch = document.getElementById("a11y-store");
      if (storeSwitch) {
        storeSwitch.addEventListener("change", function () {
          store.remember(storeSwitch.checked);
          applyStoreUi();
        });
      }
      var resetBtn = document.getElementById("a11y-reset");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          applyTheme("system", true);
          applyText(0, true);
          applySpacing(false, true);
          applyFocus(false, true);
          applyWrap(true, true);
          applyCurrency("both", true);
        });
      }
    }

    /* ---------- Print ---------- */
    document.querySelectorAll("[data-print]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.print();
      });
    });

    /* ---------- Mobile menu ---------- */
    var menuBtn = document.getElementById("menu-btn");
    var nav = document.getElementById("main-nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    /* ---------- Side contents: highlight the section in view ---------- */
    var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc a[href^='#']"));
    if (tocLinks.length && "IntersectionObserver" in window) {
      var byId = {};
      tocLinks.forEach(function (a) {
        byId[decodeURIComponent(a.getAttribute("href").slice(1))] = a;
      });
      var visible = {};
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            visible[entry.target.id] = entry.isIntersecting;
          });
          var firstId = null;
          tocLinks.some(function (a) {
            var id = decodeURIComponent(a.getAttribute("href").slice(1));
            if (visible[id]) {
              firstId = id;
              return true;
            }
            return false;
          });
          if (firstId) {
            tocLinks.forEach(function (a) {
              a.classList.remove("active");
              a.removeAttribute("aria-current");
            });
            byId[firstId].classList.add("active");
            byId[firstId].setAttribute("aria-current", "location");
          }
        },
        { rootMargin: "0px 0px -65% 0px" },
      );
      Object.keys(byId).forEach(function (id) {
        var el = document.getElementById(id);
        if (el) {
          observer.observe(el);
        }
      });
    }

    /* ---------- Side contents: hide and show, remembered for the tab ---------- */
    var tocToggles = document.querySelectorAll("[data-toc-toggle]");
    function setToc(open, save) {
      if (open) {
        root.removeAttribute("data-toc");
      } else {
        root.setAttribute("data-toc", "closed");
      }
      if (save) {
        store.set("lm-toc", open ? "open" : "closed");
      }
      tocToggles.forEach(function (btn) {
        if (btn.classList.contains("toc-show")) {
          btn.setAttribute("aria-expanded", open ? "true" : "false");
        }
      });
    }
    if (tocToggles.length) {
      setToc(root.getAttribute("data-toc") !== "closed", false);
      tocToggles.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var open = root.getAttribute("data-toc") === "closed";
          setToc(open, true);
          if (open) {
            var first = document.querySelector(".toc a");
            if (first) {
              first.focus();
            }
          } else {
            var show = document.querySelector(".toc-show");
            if (show) {
              show.focus();
            }
          }
        });
      });
    }

    /* ---------- Back to top ---------- */
    var topBtn = document.getElementById("to-top");
    if (topBtn) {
      window.addEventListener(
        "scroll",
        function () {
          topBtn.classList.toggle("show", window.scrollY > 900);
        },
        { passive: true },
      );
      topBtn.addEventListener("click", function () {
        window.scrollTo(0, 0);
        var main = document.getElementById("main");
        if (main) {
          main.focus({ preventScroll: true });
        }
      });
    }

    initSearch();
  });

  /* ---------- Search ---------- */
  function normalize(text) {
    return text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  function escapeHtml(text) {
    return text.replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function highlight(text, terms) {
    var out = escapeHtml(text);
    terms.forEach(function (t) {
      if (t.length < 2) {
        return;
      }
      var re = new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
      out = out.replace(re, "<mark>$1</mark>");
    });
    return out;
  }

  function search(query) {
    var index = window.LM_SEARCH || [];
    var terms = normalize(query)
      .split(/\s+/)
      .filter(function (t) {
        return t.length > 0;
      });
    if (!terms.length) {
      return [];
    }
    var results = [];
    index.forEach(function (doc) {
      var title = normalize(doc.t);
      var body = normalize(doc.b);
      var score = 0;
      var all = terms.every(function (t) {
        var inTitle = title.indexOf(t) !== -1;
        var count = body.split(t).length - 1;
        if (inTitle) {
          score += 12;
        }
        score += Math.min(count, 12);
        return inTitle || count > 0;
      });
      if (all) {
        var pos = body.indexOf(terms[0]);
        var start = Math.max(0, pos - 70);
        var snip = (start > 0 ? "…" : "") + doc.b.substr(start, 190).trim() + "…";
        results.push({ doc: doc, score: score, snip: snip });
      }
    });
    results.sort(function (a, b) {
      return b.score - a.score;
    });
    return results.slice(0, 25).map(function (r) {
      r.terms = terms;
      return r;
    });
  }

  function initSearch() {
    var dialog = document.getElementById("search-dialog");
    var openBtn = document.getElementById("search-btn");
    var input = document.getElementById("search-input");
    var list = document.getElementById("search-results");
    var status = document.getElementById("search-status");
    if (!dialog || !input || !list) {
      return;
    }
    var base = document.body.getAttribute("data-root") || "";

    function render(query) {
      var results = search(query);
      list.innerHTML = "";
      if (!query.trim()) {
        status.textContent = "Type at least one word.";
        return;
      }
      status.textContent = results.length ? results.length + " results" : 'No pages match "' + query + '".';
      results.forEach(function (r, i) {
        var li = document.createElement("li");
        li.innerHTML =
          '<a href="' +
          base +
          r.doc.u +
          '"' +
          (i === 0 ? ' class="sel"' : "") +
          ">" +
          '<span class="r-sec">' +
          escapeHtml(r.doc.s) +
          "</span> " +
          '<span class="r-title">' +
          highlight(r.doc.t, r.terms) +
          "</span>" +
          '<span class="r-snip">' +
          highlight(r.snip, r.terms) +
          "</span></a>";
        list.appendChild(li);
      });
    }

    function open() {
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
      input.select();
    }

    if (openBtn) {
      openBtn.addEventListener("click", open);
    }
    document.addEventListener("keydown", function (e) {
      var tag = (e.target.tagName || "").toLowerCase();
      if (e.key === "/" && tag !== "input" && tag !== "textarea" && tag !== "select") {
        e.preventDefault();
        open();
      }
    });
    input.addEventListener("input", function () {
      render(input.value);
    });
    input.addEventListener("keydown", function (e) {
      var links = Array.prototype.slice.call(list.querySelectorAll("a"));
      var sel = list.querySelector("a.sel");
      var i = links.indexOf(sel);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!links.length) {
          return;
        }
        if (sel) {
          sel.classList.remove("sel");
        }
        i = e.key === "ArrowDown" ? Math.min(links.length - 1, i + 1) : Math.max(0, i - 1);
        links[i].classList.add("sel");
        links[i].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && sel) {
        e.preventDefault();
        window.location.href = sel.getAttribute("href");
      }
    });
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) {
        dialog.close();
      }
    });
    var closeBtn = document.getElementById("search-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        dialog.close();
      });
    }

    var pageInput = document.getElementById("page-search-input");
    var pageList = document.getElementById("page-search-results");
    if (pageInput && pageList) {
      var params = new URLSearchParams(window.location.search);
      var renderPage = function () {
        var results = search(pageInput.value);
        pageList.innerHTML = "";
        results.forEach(function (r) {
          var li = document.createElement("li");
          li.innerHTML =
            '<a href="' +
            base +
            r.doc.u +
            '"><span class="r-sec">' +
            escapeHtml(r.doc.s) +
            "</span> " +
            '<span class="r-title">' +
            highlight(r.doc.t, r.terms) +
            "</span>" +
            '<span class="r-snip">' +
            highlight(r.snip, r.terms) +
            "</span></a>";
          pageList.appendChild(li);
        });
        var st = document.getElementById("page-search-status");
        if (st) {
          st.textContent = pageInput.value.trim() ? results.length + " results" : "";
        }
      };
      pageInput.value = params.get("q") || "";
      pageInput.addEventListener("input", renderPage);
      renderPage();
    }
  }
})();
