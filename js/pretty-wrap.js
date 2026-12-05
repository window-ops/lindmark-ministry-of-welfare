/* SPDX-License-Identifier: GPL-3.0-or-later
   Copyright 2026 miculpionier (https://miculpionier.ro) */
/* Pretty wrap engine for browsers without text-wrap: pretty, such as Firefox.
   It measures each block of text and, where the last line holds a single word,
   binds that word to the previous one with a no-break space. The engine runs
   again when the window, the width of a text block, the text size, the
   spacing or the page mode changes, for example when the quiz hides the
   website and its question gets wider. */
(function () {
  "use strict";

  if (window.CSS && CSS.supports && CSS.supports("text-wrap", "pretty")) {
    return;
  }

  var SELECTOR = [
    ".content p",
    ".content li",
    ".content dd",
    ".content dt",
    ".content td",
    ".content th",
    ".content caption",
    ".content figcaption",
    ".content summary",
    ".content blockquote p",
    ".lead",
    ".card p",
    ".callout p",
    ".fig-sub",
    ".hero p",
    ".site-footer p",
    ".quiz-q",
    ".quiz h2",
    ".quiz h3",
    ".quiz h4",
    ".quiz p",
    ".quiz li",
    ".quiz td",
    ".quiz th",
    ".quiz summary",
    ".quiz-answer-text",
    ".quiz-role span",
  ].join(",");
  var NBSP = " ";
  var MAX_WORD = 14;
  var bound = [];

  /* The last word may span several text nodes, for example after a bold
     word, so the engine walks back through the characters of the element. */
  var BREAK = /[ \t\n\r\f]/;
  function chars(el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var list = [];
    var node;
    while ((node = walker.nextNode())) {
      for (var i = 0; i < node.nodeValue.length; i += 1) {
        list.push([node, i]);
      }
    }
    return list;
  }
  function charOf(p) {
    return p[0].nodeValue.charAt(p[1]);
  }
  function rectOf(p) {
    var range = document.createRange();
    range.setStart(p[0], p[1]);
    range.setEnd(p[0], p[1] + 1);
    var rects = range.getClientRects();
    return rects.length ? rects[rects.length - 1] : null;
  }

  function release() {
    bound.forEach(function (b) {
      var v = b.node.nodeValue;
      if (v.charAt(b.offset) === NBSP) {
        b.node.nodeValue = v.slice(0, b.offset) + b.was + v.slice(b.offset + 1);
      }
    });
    bound = [];
  }

  function fix(el) {
    var list = chars(el);
    var end = list.length;
    while (end > 0 && /\s/.test(charOf(list[end - 1]))) {
      end -= 1;
    }
    var k = end - 1;
    while (k >= 0 && !BREAK.test(charOf(list[k]))) {
      if (charOf(list[k]) === NBSP) {
        return;
      }
      k -= 1;
    }
    if (k <= 0 || end - 1 - k > MAX_WORD) {
      return;
    }
    var prev = k - 1;
    /* a run of spaces is left alone */
    if (prev < 0 || BREAK.test(charOf(list[prev]))) {
      return;
    }
    var last = rectOf(list[k + 1]);
    var before = rectOf(list[prev]);
    if (!last || !before) {
      return;
    }
    /* the last word starts a line of its own: an orphan */
    if (last.top >= before.bottom - 2) {
      var node = list[k][0];
      var off = list[k][1];
      var v = node.nodeValue;
      bound.push({ node: node, offset: off, was: v.charAt(off) });
      node.nodeValue = v.slice(0, off) + NBSP + v.slice(off + 1);
    }
  }

  function run() {
    release();
    if (document.documentElement.getAttribute("data-wrap") === "off") {
      return;
    }
    var els = document.querySelectorAll(SELECTOR);
    for (var i = 0; i < els.length; i += 1) {
      fix(els[i]);
    }
  }

  var lastWidth = 0;
  var timer = null;
  function schedule() {
    if (timer) {
      window.clearTimeout(timer);
    }
    timer = window.setTimeout(run, 120);
  }

  function start() {
    lastWidth = window.innerWidth;
    run();
    window.addEventListener("resize", function () {
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        schedule();
      }
    });
    document.addEventListener("lm:textchange", schedule);
    /* blocks that change width without the window changing */
    if (window.ResizeObserver) {
      var widths = new WeakMap();
      var ro = new ResizeObserver(function (entries) {
        var changed = false;
        entries.forEach(function (e) {
          var w = Math.round(e.contentRect.width);
          if (widths.get(e.target) !== w) {
            widths.set(e.target, w);
            changed = true;
          }
        });
        if (changed) {
          schedule();
        }
      });
      document.querySelectorAll(".content, .quiz, .hero, .site-footer").forEach(function (el) {
        ro.observe(el);
      });
    }
    /* text size, spacing and page mode live on the root element */
    if (window.MutationObserver) {
      new MutationObserver(schedule).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class", "data-text", "data-spacing"],
      });
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(schedule);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
