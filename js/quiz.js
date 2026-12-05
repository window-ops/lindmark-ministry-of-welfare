/* SPDX-License-Identifier: GPL-3.0-or-later
   Copyright 2026 miculpionier (https://miculpionier.ro) */
/* "Who wants to become a huge company": a quiz on the program and this site.
   40 questions, 31 goalposts, four lifelines that cut the final gross, and
   the taxes of the Revenue Act applied to the winnings. The questions are in
   js/quiz-questions.js, the program figures in js/data.js. Sounds are
   synthesized in the browser with the Web Audio API. */
(function () {
  "use strict";

  var D = window.LM_DATA;
  var Q = window.LM_QUIZ;
  var root = document.getElementById("quiz");
  if (!root || !D || !Q) {
    return;
  }

  var EUR = D.eur_rate;
  var TOTAL = 40;
  var TOP = 3.4e12;
  var TARGET = 50e9 * EUR;
  /* Questions 31 to 39 are unprotected; every other question is a goalpost. */
  function isGoalpost(n) {
    return n <= 30 || n === TOTAL;
  }
  var LIFELINES = [
    { id: "one", name: "Remove one answer", cut: 0.05 },
    { id: "two", name: "Remove two answers", cut: 0.1 },
    { id: "audience", name: "Audience opinion", cut: 0.1 },
    { id: "desk", name: "Desk assistance", cut: 0.15 },
  ];

  /* ---------- Prize ladder ---------- */
  function nice(v) {
    var p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10) - 1);
    return Math.round(v / p) * p;
  }
  var LADDER = [];
  (function () {
    var r = Math.pow(TOP / 1000, 1 / (TOTAL - 1));
    for (var i = 0; i < TOTAL; i += 1) {
      var v = i === TOTAL - 1 ? TOP : nice(1000 * Math.pow(r, i));
      if (i > 0 && v <= LADDER[i - 1]) {
        v = nice(LADDER[i - 1] * 1.3);
      }
      LADDER.push(v);
    }
  })();

  /* ---------- Formatting ---------- */
  function group(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  function short(n) {
    var a = Math.abs(n);
    if (a >= 1e12) {
      return trim(n / 1e12) + " trillion";
    }
    if (a >= 1e9) {
      return trim(n / 1e9) + " billion";
    }
    if (a >= 1e6) {
      return trim(n / 1e6) + " million";
    }
    return group(n);
  }
  function trim(x) {
    var s = x >= 100 ? x.toFixed(0) : x >= 10 ? x.toFixed(1) : x.toFixed(2);
    return s.indexOf(".") === -1 ? s : s.replace(/\.?0+$/, "");
  }
  function money(lk) {
    return "LK " + short(lk) + ' <span class="eur">(€' + short(lk / EUR) + ")</span>";
  }
  function moneyText(lk) {
    return "LK " + short(lk) + " (€" + short(lk / EUR) + ")";
  }
  /* A compact amount for tight places: LK, or euro when the reader chose
     euro only in the accessibility settings (see css, .cur-lk and .cur-eu). */
  function cur(lk) {
    return '<span class="cur-lk">LK ' + short(lk) + '</span><span class="cur-eu">€' + short(lk / EUR) + "</span>";
  }
  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- Comparisons at every rung ---------- */
  var LINES = {};
  D.lines.forEach(function (l) {
    LINES[l.id] = l;
  });
  var FOOD_PM = LINES.food.unit_value;
  var INCOME_PY = LINES.income.unit_value * 12;
  var PROGRAM_NET = D.full_net * 1e9;
  var PACKAGE_PM = (D.full_gross * 1e9) / D.pop / 12;
  /* Median wage from the Financing page; 225 working days a year. */
  var MEDIAN_WAGE = 380000;
  var WORK_DAY = MEDIAN_WAGE / 225;
  function plural(x, one, many) {
    var t = x >= 1000 ? group(x) : trim(x);
    return t + " " + (t === "1" ? one : many);
  }
  function compareWork(lk) {
    var days = lk / WORK_DAY;
    if (days < 225) {
      return { big: plural(days, "day", "days"), text: "of work at the median wage of " + moneyText(MEDIAN_WAGE) + " a year" };
    }
    return { big: plural(lk / MEDIAN_WAGE, "year", "years"), text: "of work at the median wage of " + moneyText(MEDIAN_WAGE) + " a year" };
  }
  function compareProgram(lk) {
    if (lk < 50000) {
      return { big: plural(lk / FOOD_PM, "month", "months"), text: "of the food credit for one resident" };
    }
    if (lk < 20e6) {
      return { big: plural(lk / INCOME_PY, "year", "years"), text: "of income support for one resident who cannot work" };
    }
    if (lk < 2e9) {
      return { big: group(lk / (FOOD_PM * 12)) + " residents", text: "fed by the food credit for a year" };
    }
    if (lk < PROGRAM_NET / 2) {
      return { big: plural((lk / (LINES.food.gross * 1e9)) * 365, "day", "days"), text: "of the food credit for all 10 million residents" };
    }
    return { big: plural(lk / PROGRAM_NET, "year", "years"), text: "of the whole program's added public cost" };
  }
  function compareShare(lk) {
    if (lk < 1e9) {
      var m = lk / PACKAGE_PM;
      if (m < 1) {
        return { big: plural(m * 30.4, "day", "days"), text: "of every basic need for one resident" };
      }
      if (m < 24) {
        return { big: plural(m, "month", "months"), text: "of every basic need for one resident" };
      }
      return { big: plural(m / 12, "year", "years"), text: "of every basic need for one resident" };
    }
    return { big: "LK " + group(lk / D.pop), bigHtml: cur(lk / D.pop), text: "for each of Lindmark's 10 million residents" };
  }
  function comparisons(lk) {
    return [compareWork(lk), compareProgram(lk), compareShare(lk)];
  }

  /* ---------- Taxes ---------- */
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
  /* The Income Tax Act is not published on this site. The game assumes a
     municipal tax of 32 percent on all earned income and a State tax of 20
     percent above LK 700,000, which with the 28 percent surtax give the top
     marginal rate of 80 percent in section 3(2) of the Revenue Act. */
  function personTax(gross) {
    var municipal = gross * 0.32;
    var state = Math.max(0, gross - 700000) * 0.2;
    var surtax = banded(gross, D.calc.surtax_bands);
    var contrib = Math.max(0, gross - D.calc.personal_contrib_from) * D.calc.personal_contrib;
    var afterIncome = gross - municipal - state - surtax - contrib;
    var wealth = banded(afterIncome, D.calc.wealth_bands);
    return {
      rows: [
        ["Municipal income tax, 32 percent (assumed)", "Income Tax Act", municipal],
        ["State income tax, 20 percent above LK 700,000 (assumed)", "Income Tax Act", state],
        ["Top-income surtax", "Revenue Act, section 3", surtax],
        ["Personal needs contribution", "Revenue Act, section 8", contrib],
        ["Net wealth tax, first year", "Revenue Act, section 16", wealth],
      ],
      net: afterIncome - wealth,
    };
  }
  function companyTax(gross) {
    var corporate = gross * 0.25;
    var kept = gross - corporate;
    var exempt = Math.min(kept, D.calc.capital_exempt);
    var dividendTax = exempt * 0.3 + Math.max(0, kept - D.calc.capital_exempt) * 0.4;
    var paidOut = kept - dividendTax;
    var wealth = banded(paidOut, D.calc.wealth_bands);
    return {
      rows: [["Corporate income tax, 25 percent", "Revenue Act, section 23", corporate]],
      net: kept,
      payout: [
        ["Capital income tax on dividends, 40 percent", "Revenue Act, sections 11 and 12", dividendTax],
        ["Owner's net wealth tax, first year", "Revenue Act, section 16", wealth],
      ],
      ownerNet: paidOut - wealth,
    };
  }

  /* ---------- Sound engine ----------
     Original music and effects synthesized with the Web Audio API. Like the
     scores of television quiz shows, a music bed plays under every question
     and rises a semitone with each question, with a heartbeat pulse in the
     harder rounds. Locking in an answer stops the bed and starts a quiet tension
     swell; the reveal resolves it. Everything stays in the background, and every
     cue is scored against the bed's key, tempo and chords. As in a broadcast
     game, a new cue cuts the one before it on the same bus, so fast play
     never stacks sounds. No recorded or copyrighted music is used. */
  var Sound = (function () {
    var ctx = null;
    var master = null;
    var verb = null;
    var on = true;
    var bed = null;
    var tension = null;
    try {
      on = sessionStorage.getItem("lm-quiz-sound") !== "off";
    } catch (e) {
      on = true;
    }
    var VOLUME = 0.55;

    function init() {
      if (ctx) {
        if (ctx.state === "suspended") {
          ctx.resume();
        }
        return;
      }
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) {
        return;
      }
      ctx = new AC({ latencyHint: "interactive" });
      var comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -20;
      comp.knee.value = 12;
      comp.ratio.value = 4;
      comp.attack.value = 0.005;
      comp.release.value = 0.25;
      comp.connect(ctx.destination);
      master = ctx.createGain();
      master.gain.value = on ? VOLUME : 0;
      master.connect(comp);
      /* A room: a convolution reverb with a generated impulse response. */
      var len = Math.floor(ctx.sampleRate * 2.6);
      var ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (var c = 0; c < 2; c += 1) {
        var d = ir.getChannelData(c);
        for (var i = 0; i < len; i += 1) {
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
        }
      }
      var conv = ctx.createConvolver();
      conv.buffer = ir;
      verb = ctx.createGain();
      verb.gain.value = 0.18;
      verb.connect(conv);
      conv.connect(master);
    }
    function out(node, dest, wet) {
      node.connect(dest || master);
      if (wet !== 0) {
        node.connect(dest && dest.wet ? dest.wet : verb);
      }
    }
    /* ---- Buses ----
       Each kind of cue plays through its own bus: "music" for the stings and
       chords between screens, "select" for choosing an answer and "life" for
       lifelines. Opening a bus cuts the cue still sounding on it with a short
       fade, the way a game show cuts its music when play moves on. A player who
       waits hears every cue to its end; a fast player hears each cue stop as
       the next one starts. */
    var buses = {};
    function fadeOut(g, t, fade) {
      g.gain.cancelScheduledValues(t);
      g.gain.setValueAtTime(g.gain.value, t);
      g.gain.linearRampToValueAtTime(0, t + fade);
    }
    function cut(name, fade) {
      var b = buses[name];
      if (!b || !ctx) {
        return;
      }
      buses[name] = null;
      fade = fade || 0.06;
      var t = ctx.currentTime;
      fadeOut(b, t, fade);
      fadeOut(b.wet, t, fade);
      window.setTimeout(function () {
        b.disconnect();
        b.wet.disconnect();
      }, (fade + 0.1) * 1000);
    }
    function cutAll(fade) {
      Object.keys(buses).forEach(function (k) {
        cut(k, fade);
      });
    }
    function newBus(dest) {
      var g = ctx.createGain();
      g.connect(dest || master);
      g.wet = ctx.createGain();
      g.wet.connect(verb);
      return g;
    }
    function bus(name) {
      cut(name);
      buses[name] = newBus();
      return buses[name];
    }
    function hz(semi) {
      return 110 * Math.pow(2, semi / 12);
    }
    function env(g, t, peak, a, hold, r) {
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + a);
      g.gain.setValueAtTime(peak, t + a + hold);
      g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + r);
    }

    /* ---- Instruments ---- */
    function pad(freqs, t, dur, vol, dest, bright) {
      var f = ctx.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.setValueAtTime(bright ? 1600 : 900, t);
      f.Q.value = 0.6;
      var g = ctx.createGain();
      env(g, t, vol, Math.min(0.5, dur / 3), Math.max(0, dur - 1), 0.9);
      f.connect(g);
      out(g, dest);
      freqs.forEach(function (fr) {
        [-7, 7].forEach(function (det) {
          var o = ctx.createOscillator();
          o.type = "triangle";
          o.frequency.value = fr;
          o.detune.value = det;
          o.connect(f);
          o.start(t);
          o.stop(t + dur + 1);
        });
      });
    }
    function pluck(freq, t, vol, dest) {
      var o = ctx.createOscillator();
      var o2 = ctx.createOscillator();
      var f = ctx.createBiquadFilter();
      var g = ctx.createGain();
      o.type = "triangle";
      o2.type = "sine";
      o.frequency.value = freq;
      o2.frequency.value = freq * 2.001;
      f.type = "lowpass";
      f.frequency.setValueAtTime(freq * 4, t);
      f.frequency.exponentialRampToValueAtTime(freq * 1.5, t + 0.35);
      env(g, t, vol, 0.006, 0, 0.6);
      o.connect(f);
      o2.connect(f);
      f.connect(g);
      out(g, dest);
      o.start(t);
      o2.start(t);
      o.stop(t + 0.8);
      o2.stop(t + 0.8);
    }
    function bell(freq, t, vol, dest) {
      [1, 2.756, 5.404, 8.933].forEach(function (r, i) {
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        o.type = "sine";
        o.frequency.value = freq * r;
        env(g, t, vol / (i + 1.5), 0.004, 0, 2.2 / (i + 1));
        o.connect(g);
        out(g, dest);
        o.start(t);
        o.stop(t + 2.5);
      });
    }
    function kick(t, vol, low, dest) {
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(low ? 90 : 130, t);
      o.frequency.exponentialRampToValueAtTime(low ? 32 : 45, t + 0.18);
      env(g, t, vol, 0.004, 0.04, low ? 0.9 : 0.35);
      o.connect(g);
      out(g, dest, 0);
      o.start(t);
      o.stop(t + 1.2);
    }
    function noise(t, dur, vol, from, to, dest) {
      var len = Math.floor(ctx.sampleRate * dur);
      var buf = ctx.createBuffer(1, len, ctx.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < len; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
      var src = ctx.createBufferSource();
      var f = ctx.createBiquadFilter();
      var g = ctx.createGain();
      src.buffer = buf;
      f.type = "bandpass";
      f.Q.value = 1.2;
      f.frequency.setValueAtTime(from, t);
      f.frequency.exponentialRampToValueAtTime(to, t + dur);
      env(g, t, vol, dur * 0.4, 0, dur * 0.6);
      src.connect(f);
      f.connect(g);
      out(g, dest);
      src.start(t);
    }
    function chordOf(root, major) {
      return [hz(root), hz(root + (major ? 4 : 3)), hz(root + 7), hz(root + 12)];
    }

    /* ---- The score ----
       Every cue is written against one score: the key of the current
       question, its tempo and the chord the music bed is playing. Cues that
       answer a click or a key play at once, with no wait for the beat, and
       use notes of the current chord or key, so they stay in harmony. Their
       later notes, and the music that follows, are timed from that moment on
       the bed's beat. */
    var PROG = [
      [0, false],
      [8, true],
      [3, true],
      [10, true],
    ];
    var score = { key: 0, beat: 60 / 92, origin: 0, running: false };
    function keyOf(n) {
      return (n - 1) % 12;
    }
    function tierOf(n) {
      return n <= 10 ? 1 : n <= 30 ? 2 : 3;
    }
    function setScore(n, origin) {
      var tier = tierOf(n);
      score.key = keyOf(n);
      score.beat = 60 / (tier === 1 ? 92 : tier === 2 ? 100 : 108);
      score.origin = origin;
    }
    function now() {
      return ctx.currentTime + 0.005;
    }
    /* the chord the bed plays at time t: [root, major] */
    function chordAt(t) {
      var bars = Math.floor((t - score.origin) / (score.beat * 4));
      var c = PROG[((bars % 4) + 4) % 4];
      return [score.key + c[0], c[1]];
    }
    function third(major) {
      return major ? 4 : 3;
    }

    /* ---- The music bed under each question ---- */
    function startBed(n, at) {
      stopBed(0.05);
      var tier = tierOf(n);
      setScore(n, at);
      var g = newBus();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(1, at + score.beat * 4);
      var state = { gain: g, next: at, step: 0, timer: null };
      score.running = true;
      function schedule() {
        while (state.next < ctx.currentTime + 0.25) {
          var s = state.step;
          var eighth = s % 8;
          var t = state.next;
          var c = chordAt(t + 0.001);
          var root = c[0] - 12;
          if (eighth === 0) {
            pad(chordOf(root + 12, c[1]).slice(0, 3), t, score.beat * 4, 0.025, g);
            pluck(hz(root - 12), t, 0.07, g);
          }
          var tones = [0, third(c[1]), 7, 12, 7, third(c[1]), 0, 7];
          if (tier === 3 || eighth % 2 === 0) {
            pluck(hz(root + 24 + tones[eighth]), t, 0.03, g);
          }
          /* heartbeat: lub-dub on beats one and three */
          if (tier > 1 && (eighth === 0 || eighth === 4)) {
            kick(t, tier === 3 ? 0.2 : 0.14, false, g);
            kick(t + score.beat / 3, tier === 3 ? 0.12 : 0.08, false, g);
          }
          state.next += score.beat / 2;
          state.step += 1;
        }
      }
      schedule();
      state.timer = window.setInterval(schedule, 60);
      bed = state;
    }
    function stopBed(fade, at) {
      if (!bed) {
        return;
      }
      var b = bed;
      bed = null;
      score.running = false;
      window.clearInterval(b.timer);
      var t = Math.max(ctx.currentTime, at || 0);
      fadeOut(b.gain, t, fade || 0.4);
      fadeOut(b.gain.wet, t, fade || 0.4);
      window.setTimeout(function () {
        b.gain.disconnect();
        b.gain.wet.disconnect();
      }, (t - ctx.currentTime + (fade || 0.4)) * 1000 + 3000);
    }

    /* ---- The swell between the final answer and the reveal ----
       It holds the tonic of the key, and its heartbeat starts on the bed's
       beat and speeds up in whole fractions of it. */
    function startTension(at, secs) {
      stopTension();
      var k = score.key;
      var g = ctx.createGain();
      g.gain.value = 1;
      g.connect(master);
      var f = ctx.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.setValueAtTime(300, at);
      f.frequency.exponentialRampToValueAtTime(1400, at + secs);
      var pg = ctx.createGain();
      pg.gain.setValueAtTime(0.0001, at);
      pg.gain.exponentialRampToValueAtTime(0.035, at + secs);
      f.connect(pg);
      pg.connect(g);
      pg.connect(verb);
      var oscs = [];
      [0, 7, 12].forEach(function (semi) {
        [-5, 5].forEach(function (det) {
          var o = ctx.createOscillator();
          o.type = "triangle";
          o.frequency.value = hz(k + semi);
          o.detune.value = det;
          o.connect(f);
          o.start(at);
          oscs.push(o);
        });
      });
      var pulses = [];
      var step = score.beat;
      var t = at;
      while (t < at + secs + 1) {
        if (t < at + secs) {
          kick(t, 0.18, false, g);
          kick(t + step / 3, 0.1, false, g);
        }
        pulses.push(t);
        /* faster pulses: a beat, then two thirds, then half a beat */
        if (t - at > secs * 0.66) {
          step = score.beat / 2;
        } else if (t - at > secs * 0.33) {
          step = (score.beat * 2) / 3;
        }
        t += step;
      }
      tension = { gain: g, oscs: oscs, pulses: pulses };
    }
    function stopTension(at) {
      if (!tension) {
        return;
      }
      var tn = tension;
      tension = null;
      var t = Math.max(ctx.currentTime, at || 0);
      tn.gain.gain.cancelScheduledValues(t);
      tn.gain.gain.setValueAtTime(1, t);
      tn.gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
      tn.oscs.forEach(function (o) {
        o.stop(t + 0.2);
      });
    }

    function ready() {
      return ctx && on;
    }

    return {
      init: init,
      isOn: function () {
        return on;
      },
      toggle: function () {
        on = !on;
        try {
          sessionStorage.setItem("lm-quiz-sound", on ? "on" : "off");
        } catch (e) {
          /* storage is a convenience only */
        }
        if (master) {
          master.gain.setTargetAtTime(on ? VOLUME : 0, ctx.currentTime, 0.05);
        }
        return on;
      },
      /* "Let's play": the tonic chord of question 1 rising into a full chord */
      start: function () {
        init();
        if (!ctx) {
          return;
        }
        cutAll();
        var d = bus("music");
        setScore(1, now());
        var t = score.origin;
        var b = score.beat / 4;
        [0, 3, 7, 12, 15, 19].forEach(function (s, i) {
          pluck(hz(s + 12), t + i * b, 0.1, d);
        });
        var land = t + 6 * b;
        kick(land, 0.3, true, d);
        pad(chordOf(12, false), land, score.beat * 3, 0.05, d, true);
        bell(hz(36), land, 0.08, d);
      },
      /* a round opens on the tonic of its first question */
      round: function (first) {
        if (!ready()) {
          return;
        }
        stopBed(0.06);
        cut("select");
        cut("life");
        var d = bus("music");
        setScore(first, now());
        var t = score.origin;
        var k = score.key;
        pad(chordOf(k + 12, false), t, score.beat * 4, 0.04, d, true);
        bell(hz(k + 24), t, 0.07, d);
        bell(hz(k + 31), t + score.beat / 2, 0.05, d);
      },
      /* a soft downbeat, then the bed enters one beat later */
      question: function (n) {
        if (!ctx) {
          return;
        }
        stopTension();
        cut("select");
        cut("life");
        var d = bus("music");
        setScore(n, now());
        var t = score.origin;
        kick(t, 0.22, true, d);
        pad(chordOf(score.key, false).slice(0, 3), t, score.beat, 0.03, d);
        noise(t, score.beat, 0.025, 2500, 300, d);
        startBed(n, t + score.beat);
      },
      /* a note of the chord the bed is playing, at once */
      select: function (i) {
        if (!ready()) {
          return;
        }
        var d = bus("select");
        var t = now();
        var c = chordAt(t);
        var tone = [0, third(c[1]), 7, 12][i];
        pluck(hz(c[0] + 24 + tone), t, 0.09, d);
        bell(hz(c[0] + 36 + tone), t, 0.025, d);
      },
      /* the bed stops and the swell begins at once */
      lock: function (n, secs) {
        if (!ctx) {
          return;
        }
        cut("life");
        var d = bus("music");
        var t = now();
        stopBed(0.15, t);
        kick(t, 0.32, true, d);
        pad([hz(score.key + 12), hz(score.key + 19)], t, score.beat * 2, 0.035, d);
        startTension(t, Math.max(0.4, secs - (t - ctx.currentTime)));
      },
      /* the minor key resolves to its major tonic, at the reveal */
      correct: function (goal) {
        if (!ctx) {
          return;
        }
        cut("select");
        var d = bus("music");
        var t = now();
        stopTension(t);
        var k = score.key;
        var b = score.beat / 2;
        kick(t, 0.2, true, d);
        pad(chordOf(k + 12, true), t, score.beat * 3, 0.055, d, true);
        [0, 4, 7, 12].forEach(function (s, i) {
          bell(hz(k + 36 + s), t + i * b, 0.055, d);
        });
        if (goal) {
          bell(hz(k + 40), t + 4 * b, 0.07, d);
          bell(hz(k + 43), t + 5 * b, 0.06, d);
        }
      },
      /* a minor plagal cadence: iv to i, low */
      wrong: function () {
        if (!ctx) {
          return;
        }
        cut("select");
        var d = bus("music");
        var t = now();
        stopTension(t);
        var k = score.key;
        kick(t, 0.3, true, d);
        pad(chordOf(k + 5, false).slice(0, 3), t, score.beat * 2, 0.05, d);
        pad(chordOf(k, false).slice(0, 3), t + score.beat * 2, score.beat * 3, 0.045, d);
      },
      /* the fifth of the key, at once */
      lifeline: function (id) {
        if (!ready()) {
          return;
        }
        var d = bus("life");
        var t = now();
        noise(t, score.beat, 0.04, 400, 2500, d);
        bell(hz(score.key + 31), t, 0.06, d);
        if (id === "audience") {
          /* a murmuring crowd while the votes come in */
          for (var i = 0; i < 6; i += 1) {
            noise(t + score.beat / 2 + (i * score.beat) / 2, 0.7, 0.015, 700 + Math.random() * 400, 400 + Math.random() * 300, d);
          }
        }
      },
      /* IV to I in the major of the current key */
      walk: function () {
        if (!ctx) {
          return;
        }
        cut("select");
        cut("life");
        var d = bus("music");
        var t = now();
        stopBed(0.4, t);
        stopTension(t);
        var k = score.key;
        pad(chordOf(k + 17, true), t, score.beat * 2, 0.045, d, true);
        pad(chordOf(k + 12, true), t + score.beat * 2, score.beat * 4, 0.045, d, true);
      },
      /* a fanfare in the major of question 40's key */
      win: function () {
        if (!ctx) {
          return;
        }
        cut("select");
        cut("life");
        var d = bus("music");
        var t = now();
        stopBed(0.2, t);
        stopTension(t);
        var k = keyOf(40);
        var b = score.beat / 2;
        [0, 4, 7, 12, 16, 19, 24].forEach(function (s, i) {
          pluck(hz(k + s + 12), t + i * b, 0.1, d);
        });
        var land = t + 8 * b;
        kick(land, 0.35, true, d);
        pad(chordOf(k + 12, true), land, score.beat * 6, 0.06, d, true);
        pad(chordOf(k, true), land, score.beat * 6, 0.04, d);
        [24, 28, 31, 36].forEach(function (s, i) {
          bell(hz(k + s + 12), land + i * b, 0.08, d);
        });
      },
      stop: function () {
        if (!ctx) {
          return;
        }
        stopBed(0.5);
        stopTension();
        cutAll(0.3);
      },
    };
  })();

  /* ---------- Questions ---------- */
  var QUESTIONS = [];
  var ROUNDS = Q.groups;
  ROUNDS.forEach(function (g, gi) {
    g.index = gi;
    g.questions.forEach(function (q) {
      QUESTIONS.push({ group: g, q: q });
    });
  });

  /* Control questions: unscored checks at random points of the game, on
     what the site is about. A wrong one withholds the certificate. */
  var CONTROLS = Q.controls || [];
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }
  /* a copy of a question with its answers in a new order for each game */
  function shuffled(q) {
    var order = shuffle([0, 1, 2, 3]);
    return {
      q: q.q,
      answers: order.map(function (i) {
        return q.answers[i];
      }),
      correct: order.indexOf(q.correct),
      explain: q.explain,
      link: q.link,
    };
  }

  /* ---------- Icons ---------- */
  var ICONS = {
    one: '<path d="M6 6l12 12"/><path d="M18 6 6 18"/>',
    two: '<path d="M4 7l6 6"/><path d="M10 7l-6 6"/><path d="M14 11l6 6"/><path d="M20 11l-6 6"/>',
    audience: '<path d="M5 20v-6"/><path d="M10 20V9"/><path d="M15 20v-4"/><path d="M20 20V5"/>',
    desk: '<path d="M4 19h16"/><path d="M6 19v-6h12v6"/><circle cx="12" cy="7" r="3"/>',
    sound: '<path d="M4 10v4h4l5 4V6l-5 4Z"/><path d="M16.5 9a4 4 0 0 1 0 6"/><path d="M19 6.5a7.5 7.5 0 0 1 0 11"/>',
    mute: '<path d="M4 10v4h4l5 4V6l-5 4Z"/><path d="m17 10 4 4"/><path d="m21 10-4 4"/>',
    work: '<rect x="3.5" y="7.5" width="17" height="12" rx="1.5"/><path d="M9 7.5V5.5h6v2"/>',
    program: '<path d="M4 20V10l8-6 8 6v10"/><path d="M10 20v-6h4v6"/>',
    focus: '<path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/>',
    unfocus: '<path d="M9 4v5H4"/><path d="M15 4v5h5"/><path d="M9 20v-5H4"/><path d="M15 20v-5h5"/>',
    share: '<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 20c0-3 2.2-5 5-5s5 2 5 5"/><path d="M11 20c0-3 2.2-5 5-5s5 2 5 5"/>',
  };
  function icon(name) {
    return (
      '<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      ICONS[name] +
      "</svg>"
    );
  }

  /* ---------- State ---------- */
  var S = null;
  function newState(role) {
    /* Control questions come after random questions from 2 to 39, at least
       GAP questions apart: pick sorted points in a range narrowed by the
       gaps, then spread them out again. */
    var GAP = 6;
    var k = CONTROLS.length;
    var last = TOTAL - 1 - (GAP - 1) * (k - 1);
    var pool = [];
    for (var i = 2; i <= last; i += 1) {
      pool.push(i);
    }
    var picks = shuffle(pool)
      .slice(0, k)
      .sort(function (x, y) {
        return x - y;
      });
    var after = {};
    shuffle(CONTROLS.slice()).forEach(function (c, j) {
      after[picks[j] + (GAP - 1) * j] = c;
    });
    return {
      role: role,
      n: 1,
      used: {},
      removed: [],
      selected: null,
      busy: false,
      banked: 0,
      safe: 0,
      correct: 0,
      cur: null,
      controlsAfter: after,
      controlsAsked: 0,
      controlsRight: 0,
      zero: false,
      wrong: 0,
      missed: [],
    };
  }
  function cutShare() {
    var c = 0;
    LIFELINES.forEach(function (l) {
      if (S.used[l.id]) {
        c += l.cut;
      }
    });
    return c;
  }
  function lastGoal(n) {
    for (var i = n; i >= 1; i -= 1) {
      if (isGoalpost(i)) {
        return i;
      }
    }
    return 0;
  }
  function letter(i) {
    return ["A", "B", "C", "D"][i];
  }

  /* ---------- Shared pieces ---------- */
  function soundButton() {
    var on = Sound.isOn();
    return (
      '<button class="quiz-icon-btn" type="button" data-quiz-sound aria-pressed="' +
      (on ? "true" : "false") +
      '">' +
      icon(on ? "sound" : "mute") +
      '<span class="quiz-icon-lbl">Sound ' +
      (on ? "on" : "off") +
      "</span></button>"
    );
  }
  /* Focus mode hides the rest of the site, as in a standalone quiz. */
  var FOCUS_KEY = "lm-quiz-focus";
  function focusOn() {
    return document.documentElement.classList.contains("quiz-focus");
  }
  function setFocus(v) {
    document.documentElement.classList.toggle("quiz-focus", v);
    try {
      sessionStorage.setItem(FOCUS_KEY, v ? "on" : "off");
    } catch (e) {
      /* storage is a convenience only */
    }
  }
  function focusButton() {
    var f = focusOn();
    return (
      '<button class="quiz-icon-btn" type="button" data-quiz-focus aria-pressed="' +
      (f ? "true" : "false") +
      '">' +
      icon(f ? "unfocus" : "focus") +
      '<span class="quiz-icon-lbl">' +
      (f ? "Show the website" : "Hide the website") +
      "</span></button>"
    );
  }
  /* Showing or hiding the website keeps the pressed button at the same
     place on the screen, so the page does not appear to scroll. */
  function bindFocus() {
    root.querySelectorAll("[data-quiz-focus]").forEach(function (b, i) {
      b.addEventListener("click", function () {
        /* a button in the sticky head-up display moves with the window, so
           the question card below it is the reference */
        var ref = (b.closest(".quiz-hud") && root.querySelector(".quiz-card")) || null;
        var before = (ref || b).getBoundingClientRect().top;
        setFocus(!focusOn());
        root.querySelectorAll("[data-quiz-focus]").forEach(function (x) {
          x.outerHTML = focusButton();
        });
        bindFocus();
        var again = root.querySelectorAll("[data-quiz-focus]")[i];
        if (again) {
          var shift = (ref || again).getBoundingClientRect().top - before;
          if (Math.abs(shift) > 0.5) {
            window.scrollBy({ top: shift, behavior: "instant" });
          }
          again.focus({ preventScroll: true });
        }
      });
    });
  }
  try {
    if (sessionStorage.getItem(FOCUS_KEY) === "on") {
      document.documentElement.classList.add("quiz-focus");
    }
  } catch (e) {
    /* storage is a convenience only */
  }

  function bindSound() {
    root.querySelectorAll("[data-quiz-sound]").forEach(function (b) {
      b.addEventListener("click", function () {
        Sound.toggle();
        b.outerHTML = soundButton();
        bindSound();
      });
    });
  }
  function track() {
    var h = '<ol class="quiz-track" aria-hidden="true">';
    for (var i = 1; i <= TOTAL; i += 1) {
      var cls = [];
      if (isGoalpost(i)) {
        cls.push("goal");
      } else {
        cls.push("risk");
      }
      if (i < S.n || (S.done && i <= S.n)) {
        cls.push("done");
      }
      if (S.missed.indexOf(i) !== -1) {
        cls.push("miss");
      }
      if (i === S.n) {
        cls.push("now");
      }
      h += '<li class="' + cls.join(" ") + '"></li>';
    }
    return h + "</ol>";
  }
  function hud() {
    var g = QUESTIONS[S.n - 1].group;
    return (
      '<div class="quiz-hud">' +
      '<div class="quiz-hud-row">' +
      '<p class="quiz-hud-q">Question <strong>' +
      S.n +
      "</strong> of " +
      TOTAL +
      ' <span class="quiz-hud-round">Round ' +
      (g.index + 1) +
      ": " +
      esc(g.title) +
      "</span></p>" +
      '<div class="quiz-hud-tools"><p class="quiz-hud-safe">' +
      (S.zero ? "Prize: <strong>none</strong>" : "Safe: <strong>" + cur(S.safe) + "</strong>") +
      "</p>" +
      soundButton() +
      focusButton() +
      "</div></div>" +
      track() +
      "</div>"
    );
  }
  function ladderHtml() {
    var h = '<details class="quiz-ladder-box"><summary>Prize ladder</summary><ol class="quiz-ladder" reversed>';
    for (var i = TOTAL; i >= 1; i -= 1) {
      var cls = [isGoalpost(i) ? "goal" : "risk"];
      if (i === S.n) {
        cls.push("now");
      }
      if (i < S.n) {
        cls.push("done");
      }
      h +=
        '<li class="' +
        cls.join(" ") +
        '"' +
        (i === S.n ? ' aria-current="step"' : "") +
        '><span class="rung-no">' +
        i +
        "</span><span>" +
        (isGoalpost(i) ? "Goalpost" : "Unprotected") +
        '</span><span class="rung-amt">' +
        cur(LADDER[i - 1]) +
        "</span></li>";
    }
    return h + "</ol></details>";
  }
  function compareHtml(lk) {
    var kinds = ["work", "program", "share"];
    return (
      '<section class="quiz-compare" aria-labelledby="quiz-compare-h"><h3 id="quiz-compare-h">' +
      cur(lk) +
      " is</h3><ul>" +
      comparisons(lk)
        .map(function (c, i) {
          return (
            '<li><span class="quiz-compare-icon">' +
            icon(kinds[i]) +
            '</span><span><strong>' +
            (c.bigHtml || esc(c.big)) +
            "</strong> " +
            esc(c.text) +
            "</span></li>"
          );
        })
        .join("") +
      "</ul></section>"
    );
  }

  /* ---------- Intro ---------- */
  function intro() {
    S = null;
    var ready = QUESTIONS.length >= TOTAL;
    root.innerHTML =
      '<div class="quiz-title-card">' +
      '<h2 class="quiz-title" id="quiz-title" tabindex="-1">Who wants to become a huge company?</h2>' +
      '<p class="quiz-title-sub">' +
      TOTAL +
      " questions in " +
      ROUNDS.length +
      " rounds, from " +
      money(LADDER[0]) +
      " to " +
      money(TOP) +
      " before tax.</p>" +
      '<ul class="quiz-rules">' +
      "<li><strong>31 goalposts:</strong> questions 1 to 30 and question 40 keep their prize even if you fail later. Questions 31 to 39 are unprotected.</li>" +
      "<li><strong>Four lifelines,</strong> each usable once, each cutting the final gross: " +
      LIFELINES.map(function (l) {
        return l.name.toLowerCase() + " " + Math.round(l.cut * 100) + " percent";
      }).join(", ") +
      ".</li>" +
      "<li><strong>" +
      CONTROLS.length +
      " control questions:</strong> unscored checks at random points, on what the site is about. The certificate needs every one right.</li>" +
      "<li><strong>Taxed under the Revenue Act:</strong> only a player who keeps at least LK 560 billion (€50 billion) after tax has the full amount.</li>" +
      "<li><strong>Still playing after a wrong answer:</strong> you may continue to the end with a prize of zero, to see every question.</li>" +
      "</ul>" +
      '<fieldset class="quiz-roles"><legend>Play as</legend>' +
      '<label class="quiz-role"><input type="radio" name="quiz-role" value="person" checked><span><strong>A person:</strong> income tax, surtax, needs contribution and net wealth tax</span></label>' +
      '<label class="quiz-role"><input type="radio" name="quiz-role" value="company"><span><strong>A company:</strong> corporate income tax, then tax on dividends if it pays out</span></label>' +
      "</fieldset>" +
      '<div class="quiz-actions">' +
      '<button class="btn quiz-big" type="button" id="quiz-go"' +
      (ready ? "" : " disabled") +
      ">Play</button>" +
      soundButton() +
      focusButton() +
      "</div>" +
      (ready
        ? '<p class="quiz-keys">Keys: <kbd>A</kbd> to <kbd>D</kbd> choose an answer, <kbd>Enter</kbd> confirms.</p>'
        : '<p class="quiz-note" role="status">The questions are being prepared: ' + QUESTIONS.length + " of " + TOTAL + " are ready.</p>") +
      (CARD && cardOpen()
        ? '<div class="quiz-actions"><button class="btn secondary" type="button" data-card>Open the system card</button></div>'
        : "") +
      "</div>";
    var go = document.getElementById("quiz-go");
    if (go) {
      go.addEventListener("click", function () {
        var r = root.querySelector('input[name="quiz-role"]:checked');
        S = newState(r ? r.value : "person");
        Sound.start();
        roundIntro();
      });
    }
    bindCard();
    bindSound();
    bindFocus();
  }

  /* ---------- Round intro, every five questions ---------- */
  function roundIntro() {
    var g = QUESTIONS[S.n - 1].group;
    if (S.n !== g.from) {
      play();
      return;
    }
    root.innerHTML =
      hud() +
      '<div class="quiz-card quiz-round">' +
      '<p class="quiz-round-no">Round ' +
      (g.index + 1) +
      " of " +
      ROUNDS.length +
      "</p>" +
      '<h2 id="quiz-round-h" tabindex="-1">' +
      esc(g.title) +
      "</h2>" +
      '<p class="quiz-round-meta">Questions ' +
      g.from +
      " to " +
      g.to +
      " &middot; " +
      esc(g.level) +
      "</p>" +
      (S.zero
        ? "<p>No prizes in this round: you are still playing after a wrong answer.</p>"
        : "<p>Prizes in this round: " + cur(LADDER[g.from - 1]) + " to " + cur(LADDER[g.to - 1]) + ".</p>") +
      '<div class="quiz-actions"><button class="btn quiz-big" type="button" id="quiz-round-go">Start round ' +
      (g.index + 1) +
      "</button></div>" +
      "</div>";
    bindSound();
    bindFocus();
    Sound.round(g.from);
    document.getElementById("quiz-round-go").addEventListener("click", play);
    document.getElementById("quiz-round-h").focus();
  }

  /* ---------- A question ---------- */
  function answersHtml(q) {
    return q.answers
      .map(function (a, i) {
        return (
          '<button class="quiz-answer" type="button" data-i="' +
          i +
          '" aria-pressed="false"><span class="quiz-letter">' +
          letter(i) +
          '</span><span class="quiz-answer-text">' +
          esc(a) +
          "</span></button>"
        );
      })
      .join("");
  }
  function bindAnswers() {
    root.querySelectorAll(".quiz-answer").forEach(function (b) {
      b.addEventListener("click", function () {
        select(parseInt(b.getAttribute("data-i"), 10));
      });
    });
    document.getElementById("quiz-final").addEventListener("click", lockIn);
  }
  function play() {
    var q = shuffled(QUESTIONS[S.n - 1].q);
    S.cur = { q: q, control: false };
    S.removed = [];
    S.selected = null;
    S.busy = false;
    var prize = LADDER[S.n - 1];
    var goal = isGoalpost(S.n);
    var answers = answersHtml(q);
    var lifelines = LIFELINES.map(function (l) {
      return (
        '<button class="quiz-life' +
        (S.used[l.id] ? " used" : "") +
        '" type="button" data-life="' +
        l.id +
        '"' +
        (S.used[l.id] ? " disabled" : "") +
        ">" +
        icon(l.id) +
        '<span class="quiz-life-name">' +
        l.name +
        '</span><span class="quiz-cut">' +
        (S.used[l.id] ? "used" : "-" + Math.round(l.cut * 100) + "%") +
        "</span></button>"
      );
    }).join("");
    root.innerHTML =
      hud() +
      '<div class="quiz-card">' +
      '<div class="quiz-prize-row">' +
      (S.zero
        ? '<span class="badge grey">No prize</span><p class="quiz-prize">Still playing after a wrong answer</p></div>'
        : '<span class="badge' +
          (goal ? "" : " amber") +
          '">' +
          (goal ? "Goalpost" : "Unprotected") +
          "</span>" +
          '<p class="quiz-prize">Playing for ' +
          money(prize) +
          "</p></div>") +
      '<h2 class="quiz-q" id="quiz-q" tabindex="-1">' +
      esc(q.q) +
      "</h2>" +
      '<div class="quiz-answers" role="group" aria-labelledby="quiz-q">' +
      answers +
      "</div>" +
      '<div class="quiz-actions">' +
      '<button class="btn quiz-big" type="button" id="quiz-final" disabled>Final answer</button>' +
      '<button class="btn secondary" type="button" id="quiz-walk">' +
      (S.zero ? "End the game" : "Walk away with " + cur(S.banked)) +
      "</button></div>" +
      '<div class="quiz-help" id="quiz-help" aria-live="polite"></div>' +
      '<div class="quiz-lifelines" role="group" aria-label="Lifelines">' +
      lifelines +
      "</div>" +
      "</div>" +
      compareHtml(prize) +
      ladderHtml();
    bindAnswers();
    document.getElementById("quiz-walk").addEventListener("click", function () {
      finish("walk");
    });
    root.querySelectorAll(".quiz-life").forEach(function (b) {
      b.addEventListener("click", function () {
        useLifeline(b.getAttribute("data-life"));
      });
    });
    bindSound();
    bindFocus();
    Sound.question(S.n);
    document.getElementById("quiz-q").focus();
  }

  function select(i) {
    if (!S || S.busy || S.removed.indexOf(i) !== -1 || !root.querySelector(".quiz-answers")) {
      return;
    }
    S.selected = i;
    Sound.select(i);
    root.querySelectorAll(".quiz-answer").forEach(function (b) {
      var on = parseInt(b.getAttribute("data-i"), 10) === i;
      b.classList.toggle("selected", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    document.getElementById("quiz-final").disabled = false;
  }

  function wrongIndexes() {
    var q = S.cur.q;
    var w = [];
    for (var i = 0; i < q.answers.length; i += 1) {
      if (i !== q.correct && S.removed.indexOf(i) === -1) {
        w.push(i);
      }
    }
    return w;
  }
  function removeAnswers(count) {
    var w = wrongIndexes();
    /* keep at least one wrong answer on the board */
    count = Math.min(count, w.length - 1);
    for (var k = 0; k < count; k += 1) {
      var j = Math.floor(Math.random() * w.length);
      S.removed.push(w.splice(j, 1)[0]);
    }
    S.removed.forEach(function (i) {
      var b = root.querySelector('.quiz-answer[data-i="' + i + '"]');
      if (b) {
        b.disabled = true;
        b.classList.add("removed");
        b.classList.remove("selected");
        if (S.selected === i) {
          S.selected = null;
          document.getElementById("quiz-final").disabled = true;
        }
      }
    });
  }

  function useLifeline(id) {
    if (S.busy || S.used[id]) {
      return;
    }
    var q = S.cur.q;
    var help = document.getElementById("quiz-help");
    S.used[id] = true;
    Sound.lifeline(id);
    var btn = root.querySelector('[data-life="' + id + '"]');
    if (btn) {
      btn.disabled = true;
      btn.classList.add("used");
      btn.querySelector(".quiz-cut").textContent = "used";
    }
    var hard = (S.n - 1) / (TOTAL - 1);
    var out = "";
    if (id === "one" || id === "two") {
      removeAnswers(id === "one" ? 1 : 2);
      out = "<p>" + (id === "one" ? "One wrong answer has" : "Two wrong answers have") + " been removed.</p>";
    } else if (id === "audience") {
      var left = [0, 1, 2, 3].filter(function (i) {
        return S.removed.indexOf(i) === -1;
      });
      var others = left.filter(function (i) {
        return i !== q.correct;
      });
      var votes = {};
      var share = 0.72 - 0.4 * hard;
      var rest = 1 - share;
      votes[q.correct] = share;
      others.forEach(function (i, k) {
        var part = k === others.length - 1 ? rest : rest * (0.3 + Math.random() * 0.4);
        votes[i] = part;
        rest -= part;
      });
      /* on the hardest questions the audience can favor a wrong answer */
      if (hard > 0.75 && others.length && Math.random() < 0.35) {
        var w = others[0];
        var tmp = votes[w];
        votes[w] = votes[q.correct];
        votes[q.correct] = tmp;
      }
      out = '<p>The audience voted:</p><ul class="quiz-votes">';
      left.forEach(function (i) {
        var pct = Math.round(votes[i] * 100);
        out +=
          "<li><span>" +
          letter(i) +
          '</span><span class="quiz-bar"><span style="inline-size:' +
          pct +
          '%"></span></span><span>' +
          pct +
          " percent</span></li>";
      });
      out += "</ul>";
    } else if (id === "desk") {
      var err = hard < 0.5 ? 0.05 : hard < 0.75 ? 0.15 : 0.3;
      var pick = q.correct;
      var w2 = wrongIndexes();
      if (Math.random() < err && w2.length) {
        pick = w2[Math.floor(Math.random() * w2.length)];
      }
      var said =
        hard < 0.5
          ? "I am fairly sure it is " + letter(pick) + "."
          : hard < 0.75
          ? "I think it is " + letter(pick) + "."
          : "I am not certain, but my guess is " + letter(pick) + ".";
      out = '<p>The clerk at the issuing desk says: "' + said + '"</p>';
    }
    help.insertAdjacentHTML("beforeend", '<div class="quiz-help-item">' + out + "</div>");
  }

  function lockIn() {
    if (S.busy || S.selected === null) {
      return;
    }
    S.busy = true;
    var q = S.cur.q;
    var chosen = S.selected;
    root.querySelector('.quiz-answer[data-i="' + chosen + '"]').classList.add("locked");
    root.querySelectorAll(".quiz-answer, .quiz-life, #quiz-final, #quiz-walk").forEach(function (b) {
      b.disabled = true;
    });
    /* The suspense before the reveal is part of the game, so it runs whatever the
       reduced motion setting, as in Gapminder's Worldview Upgrader. */
    var n = S.cur.surprise ? 20 : S.n;
    var wait = 900 + n * 40;
    Sound.lock(n, wait / 1000);
    window.setTimeout(function () {
      reveal(q, chosen);
    }, wait);
  }

  function reveal(q, chosen) {
    var ok = chosen === q.correct;
    var cb = root.querySelector('.quiz-answer[data-i="' + q.correct + '"]');
    if (cb) {
      cb.classList.add("correct");
    }
    if (!ok) {
      root.querySelector('.quiz-answer[data-i="' + chosen + '"]').classList.add("wrong");
    }
    var link = q.link
      ? '<p class="quiz-more">Read more: <a href="' + esc(q.link.href) + '">' + esc(q.link.text) + "</a></p>"
      : "";
    var last = S.n === TOTAL;
    if (S.cur.control) {
      revealControl(q, ok, link);
      return;
    }
    if (S.cur.surprise) {
      revealSurprise(q, ok, link);
      return;
    }
    var result;
    var buttons;
    var note = "";
    if (ok) {
      S.correct += 1;
      if (S.zero) {
        Sound.correct(false);
        result = "Correct. No prize: you are still playing after a wrong answer.";
      } else {
        S.banked = LADDER[S.n - 1];
        if (isGoalpost(S.n)) {
          S.safe = S.banked;
        }
        Sound.correct(isGoalpost(S.n));
        result = isGoalpost(S.n) ? "Correct. Goalpost reached, " + money(S.banked) + " is safe." : "Correct. " + money(S.banked) + ", unprotected.";
      }
      buttons = bigButton("quiz-next", last ? (S.zero ? "See your result" : "See your fortune") : "Next question");
    } else {
      S.wrong += 1;
      S.missed.push(S.n);
      Sound.wrong();
      if (S.zero) {
        result = "Wrong. The answer is " + letter(q.correct) + ".";
        buttons = bigButton("quiz-next", last ? "See your result" : "Next question");
      } else {
        var g = lastGoal(S.n - 1);
        S.banked = g ? LADDER[g - 1] : 0;
        result =
          "Wrong. The answer is " +
          letter(q.correct) +
          ". You fall back to " +
          (g ? "goalpost " + g + ", " + money(S.banked) : "nothing") +
          ".";
        buttons = bigButton("quiz-next", "See your fortune");
        if (!last) {
          buttons += '<button class="btn secondary" type="button" id="quiz-on">Keep playing for no prize</button>';
          note = '<p class="quiz-note">Still playing sets your prize to zero for the rest of the game. You see every question and its explanation, and the certificate is out of reach.</p>';
        }
      }
    }
    var help = document.getElementById("quiz-help");
    help.innerHTML =
      '<div class="quiz-feedback ' +
      (ok ? "ok" : "bad") +
      '" role="status"><p class="quiz-result">' +
      result +
      "</p><p>" +
      esc(q.explain) +
      "</p>" +
      link +
      '<div class="quiz-actions">' +
      buttons +
      "</div>" +
      note +
      "</div>";
    var next = document.getElementById("quiz-next");
    next.addEventListener("click", function () {
      if (last) {
        S.done = ok;
        finish(S.zero ? "zero" : ok ? "win" : "wrong");
      } else if (!ok && !S.zero) {
        finish("wrong");
      } else {
        advance();
      }
    });
    var on = document.getElementById("quiz-on");
    if (on) {
      on.addEventListener("click", function () {
        S.zero = true;
        S.banked = 0;
        S.safe = 0;
        advance();
      });
    }
    next.focus();
    next.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  function bigButton(id, label) {
    return '<button class="btn quiz-big" type="button" id="' + id + '">' + label + "</button>";
  }

  /* After a right answer: a control question if one falls here, then on. */
  function advance() {
    var c = S.controlsAfter[S.n];
    if (c) {
      delete S.controlsAfter[S.n];
      control(c);
    } else {
      S.n += 1;
      roundIntro();
    }
  }

  function control(c) {
    var q = shuffled(c);
    S.cur = { q: q, control: true };
    S.removed = [];
    S.selected = null;
    S.busy = false;
    S.controlsAsked += 1;
    root.innerHTML =
      hud() +
      '<div class="quiz-card quiz-control">' +
      '<div class="quiz-prize-row"><span class="badge grey">Control question</span>' +
      '<p class="quiz-note">No prize: this check shows whether you follow what the site is about.</p></div>' +
      '<h2 class="quiz-q" id="quiz-q" tabindex="-1">' +
      esc(q.q) +
      "</h2>" +
      '<div class="quiz-answers" role="group" aria-labelledby="quiz-q">' +
      answersHtml(q) +
      "</div>" +
      '<div class="quiz-actions"><button class="btn quiz-big" type="button" id="quiz-final" disabled>Final answer</button></div>' +
      '<div class="quiz-help" id="quiz-help" aria-live="polite"></div>' +
      "</div>";
    bindAnswers();
    bindSound();
    bindFocus();
    Sound.question(S.n);
    document.getElementById("quiz-q").focus();
  }

  function revealControl(q, ok, link) {
    if (ok) {
      S.controlsRight += 1;
      Sound.correct(false);
    } else {
      Sound.wrong();
    }
    var help = document.getElementById("quiz-help");
    help.innerHTML =
      '<div class="quiz-feedback ' +
      (ok ? "ok" : "bad") +
      '" role="status"><p class="quiz-result">' +
      (ok
        ? "Right."
        : "Not right. The answer is " + letter(q.correct) + ". Your prize is unchanged, and the certificate needs every control question right.") +
      "</p><p>" +
      esc(q.explain) +
      "</p>" +
      link +
      '<div class="quiz-actions"><button class="btn quiz-big" type="button" id="quiz-next">Next question</button></div></div>';
    var next = document.getElementById("quiz-next");
    next.addEventListener("click", function () {
      S.n += 1;
      roundIntro();
    });
    next.focus();
    next.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  /* ---------- Final screen ---------- */
  function taxTable(caption, rows) {
    return (
      '<div class="table-wrap" tabindex="0" role="region" aria-label="' +
      esc(caption) +
      '"><table><caption>' +
      esc(caption) +
      '</caption><thead><tr><th scope="col">Tax</th><th scope="col">Legal basis</th><th scope="col" class="num">Amount</th></tr></thead><tbody>' +
      rows
        .map(function (r) {
          return "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + '</td><td class="num">' + money(r[2]) + "</td></tr>";
        })
        .join("") +
      "</tbody></table></div>"
    );
  }

  function finish(how) {
    if (how === "walk" || how === "zero") {
      Sound.walk();
    } else if (how !== "win") {
      Sound.stop();
    }
    var cut = cutShare();
    var gross = S.banked * (1 - cut);
    var lifelinesUsed = LIFELINES.filter(function (l) {
      return S.used[l.id];
    }).length;
    var title =
      how === "win"
        ? "You answered all " + TOTAL + " questions"
        : how === "zero"
        ? "You played all " + TOTAL + " questions, for no prize"
        : how === "walk"
        ? (S.zero ? "You stopped after question " : "You walked away after question ") + (S.n - 1)
        : "The game ends at question " + S.n;
    var h = '<div class="quiz-card quiz-end">';
    h += '<h2 id="quiz-end-h" tabindex="-1">' + title + "</h2>";
    h +=
      '<ul class="quiz-stats">' +
      "<li><strong>" +
      S.correct +
      "</strong> correct answers</li>" +
      (S.wrong ? "<li><strong>" + S.wrong + "</strong> " + (S.wrong === 1 ? "wrong answer" : "wrong answers") + "</li>" : "") +
      "<li><strong>" +
      lifelinesUsed +
      "</strong> lifelines used</li>" +
      (S.controlsAsked
        ? "<li><strong>" + S.controlsRight + " of " + S.controlsAsked + "</strong> control questions right</li>"
        : "") +
      "<li><strong>" +
      cur(gross) +
      "</strong> gross winnings</li>" +
      "</ul>";
    var controlsMissed = S.controlsAsked - S.controlsRight;
    if (how === "win" && !lifelinesUsed && controlsMissed) {
      h +=
        '<p class="quiz-note">No certificate: ' +
        controlsMissed +
        (controlsMissed === 1 ? " control question was" : " control questions were") +
        " answered wrong.</p>";
    }
    if (how === "win" && !lifelinesUsed && !controlsMissed) {
      h +=
        '<div class="quiz-cert"><p class="quiz-cert-kicker">Certificate</p><p class="quiz-cert-title">Master of the Basic Needs Program</p><p>All ' +
        TOTAL +
        ' questions answered without a lifeline, on <time datetime="' +
        new Date().toISOString().slice(0, 10) +
        '">' +
        new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) +
        "</time>.</p>" +
        '<button class="btn secondary" type="button" data-print>Print the certificate</button></div>';
    }
    h +=
      "<p>Prize reached: " +
      money(S.banked) +
      ". " +
      (cut ? "Lifelines cut " + Math.round(cut * 100) + " percent, leaving " : "With no lifeline cut, the gross is ") +
      money(gross) +
      ".</p>";
    var net;
    if (S.role === "company") {
      var c = companyTax(gross);
      net = c.net;
      h += taxTable("Taxes on the company's winnings", c.rows);
      h += "<p>Kept in the company after tax: " + money(c.net) + ".</p>";
      h += taxTable("If the company pays everything out to its owner", c.payout);
      h += "<p>Left with the owner after one year: " + money(c.ownerNet) + ".</p>";
    } else {
      var p = personTax(gross);
      net = p.net;
      h += taxTable("Taxes on your winnings as a person", p.rows);
      h += "<p>Left after one year: " + money(p.net) + ".</p>";
    }
    h +=
      '<p class="quiz-verdict ' +
      (net >= TARGET ? "ok" : "short") +
      '">' +
      (net >= TARGET
        ? "You kept at least LK 560 billion (€50 billion) after tax: the full amount."
        : net > 0
        ? "You kept " + moneyText(net) + ", less than LK 560 billion (€50 billion) after tax."
        : "You kept nothing.") +
      "</p>";
    if (net > 0) {
      h += compareHtml(net).replace('id="quiz-compare-h">', 'id="quiz-compare-h">What you kept, ');
    }
    if (SURPRISE.length >= SURPRISE_COUNT) {
      h +=
        '<section class="quiz-offer" aria-labelledby="quiz-offer-h"><h3 id="quiz-offer-h">' +
        SURPRISE_COUNT +
        " surprise questions</h3>" +
        "<p>Liked the game? Play " +
        SURPRISE_COUNT +
        " more questions, drawn from a pool, on welfare systems that turned to be bad on the people they were meant to serve. There is no prize. Answer all " +
        SURPRISE_COUNT +
        " to open a printable system card of the program in " +
        (CARD ? CARD.languages.length : 0) +
        " languages, for courses, interviews or your wall.</p>" +
        '<div class="quiz-actions"><button class="btn" type="button" id="quiz-surprise">Play the surprise round</button>' +
        (CARD && cardOpen() ? '<button class="btn secondary" type="button" data-card>Open the system card anyways</button>' : "") +
        "</div></section>";
    }
    h += Q.closing || "";
    h += '<div class="quiz-actions"><button class="btn quiz-big" type="button" id="quiz-again">Play again</button>' + soundButton() + focusButton() + "</div></div>";
    root.innerHTML = h;
    if (how === "win") {
      Sound.win();
    }
    document.getElementById("quiz-again").addEventListener("click", function () {
      intro();
      document.getElementById("quiz-title").focus();
    });
    var pr = root.querySelector("[data-print]");
    if (pr) {
      pr.addEventListener("click", function () {
        var html = document.documentElement;
        html.classList.add("quiz-print-cert");
        window.addEventListener(
          "afterprint",
          function () {
            html.classList.remove("quiz-print-cert");
          },
          { once: true },
        );
        window.print();
      });
    }
    var sp = document.getElementById("quiz-surprise");
    if (sp) {
      sp.addEventListener("click", surpriseStart);
    }
    bindCard();
    bindSound();
    bindFocus();
    document.getElementById("quiz-end-h").focus();
  }

  /* ---------- Surprise round: five unscored questions from a pool ---------- */
  var SURPRISE = Q.surprise || [];
  var SURPRISE_COUNT = 5;
  function surpriseStart() {
    var fixed = SURPRISE.filter(function (q) {
      return q.fixed;
    });
    var rest = shuffle(
      SURPRISE.filter(function (q) {
        return !q.fixed;
      }),
    );
    S.surprise = { list: shuffle(fixed.concat(rest.slice(0, SURPRISE_COUNT - fixed.length))), i: 0, right: 0 };
    surpriseQuestion();
  }
  function surpriseQuestion() {
    var sp = S.surprise;
    var q = shuffled(sp.list[sp.i]);
    S.cur = { q: q, surprise: true };
    S.removed = [];
    S.selected = null;
    S.busy = false;
    root.innerHTML =
      '<div class="quiz-hud"><div class="quiz-hud-row"><p class="quiz-hud-q">Surprise question <strong>' +
      (sp.i + 1) +
      "</strong> of " +
      sp.list.length +
      '</p><div class="quiz-hud-tools">' +
      soundButton() +
      focusButton() +
      "</div></div></div>" +
      '<div class="quiz-card quiz-surprise">' +
      '<div class="quiz-prize-row"><span class="badge">Surprise round</span>' +
      '<p class="quiz-note">No prize: answer all ' +
      sp.list.length +
      " to open the system card.</p></div>" +
      '<h2 class="quiz-q" id="quiz-q" tabindex="-1">' +
      esc(q.q) +
      "</h2>" +
      '<div class="quiz-answers" role="group" aria-labelledby="quiz-q">' +
      answersHtml(q) +
      "</div>" +
      '<div class="quiz-actions"><button class="btn quiz-big" type="button" id="quiz-final" disabled>Final answer</button></div>' +
      '<div class="quiz-help" id="quiz-help" aria-live="polite"></div>' +
      "</div>";
    bindAnswers();
    bindSound();
    bindFocus();
    Sound.question(20);
    document.getElementById("quiz-q").focus();
  }
  function revealSurprise(q, ok, link) {
    var sp = S.surprise;
    if (ok) {
      sp.right += 1;
      Sound.correct(false);
    } else {
      Sound.wrong();
    }
    var lastOne = sp.i === sp.list.length - 1;
    if (lastOne) {
      unlockCard();
    }
    var help = document.getElementById("quiz-help");
    help.innerHTML =
      '<div class="quiz-feedback ' +
      (ok ? "ok" : "bad") +
      '" role="status"><p class="quiz-result">' +
      (ok ? "Right." : "Not right. The answer is " + letter(q.correct) + ".") +
      "</p><p>" +
      esc(q.explain) +
      "</p>" +
      link +
      '<div class="quiz-actions">' +
      bigButton("quiz-next", lastOne ? "Open the system card" : "Next surprise question") +
      "</div>" +
      (lastOne ? '<p class="quiz-note">' + sp.right + " of " + sp.list.length + " right. The system card is now open.</p>" : "") +
      "</div>";
    var next = document.getElementById("quiz-next");
    next.addEventListener("click", function () {
      if (lastOne) {
        Sound.win();
        systemCard();
      } else {
        sp.i += 1;
        surpriseQuestion();
      }
    });
    next.focus();
    next.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  /* ---------- System card of the program, in several languages ---------- */
  var CARD = window.LM_QUIZ_CARD || null;
  var CARD_KEY = "lm-quiz-card";
  var cardLang = "en";
  var cardMinistry = false;
  var cardPlain = false;
  var cardGeneral = false;
  /* The recipient of a proposal: the language's ministry, or for English,
     which is spoken in several countries, a choice of Ireland or general. */
  function recipientOf(L) {
    if (!L.ministry) {
      return null;
    }
    return cardGeneral && L.ministryGeneral ? L.ministryGeneral : L.ministry;
  }
  /* The PDFs and the LibreOffice documents in data/system-card/ are made by
     tools/system-card-pdfs.py and tools/system-card-odt.py */
  function cardFile(ext) {
    var L = cardLangOf(cardLang);
    var name = "system-card-" + cardLang;
    if (cardMinistry && L.ministry) {
      name += "-ministry" + (cardGeneral && L.ministryGeneral ? "-general" : "") + (cardPlain ? "-plain" : "");
    }
    return "system-card/" + name + "." + ext;
  }
  function ministryOption() {
    var L = cardLangOf(cardLang);
    if (!L.ministry) {
      return "";
    }
    var target = L.ministryGeneral
      ? "a ministry"
      : 'the <span lang="' + L.code + '">' + esc(L.ministry.name) + "</span> (" + esc(L.ministry.country) + ")";
    return (
      '<label class="switch quiz-ministry"><input type="checkbox" id="quiz-ministry" role="switch"' +
      (cardMinistry ? " checked" : "") +
      '><span class="switch-track" aria-hidden="true"></span><span>Address the card, as a proposal, to ' +
      target +
      "</span></label>" +
      (cardMinistry && L.ministryGeneral
        ? '<fieldset class="quiz-recipient"><legend>Recipient</legend>' +
          '<label><input type="radio" name="quiz-recipient" value="country"' +
          (cardGeneral ? "" : " checked") +
          "> " +
          esc(L.ministry.name) +
          " (" +
          esc(L.ministry.country) +
          ")</label>" +
          '<label><input type="radio" name="quiz-recipient" value="general"' +
          (cardGeneral ? " checked" : "") +
          "> General: " +
          esc(L.ministryGeneral.name) +
          ", with no country named</label></fieldset>"
        : "") +
      (cardMinistry
        ? '<label class="switch quiz-ministry"><input type="checkbox" id="quiz-plain" role="switch"' +
          (cardPlain ? " checked" : "") +
          '><span class="switch-track" aria-hidden="true"></span><span>Leave out the fiction: no mention of Lindmark and none of its model figures</span></label>' +
          '<div class="quiz-proposal-note" id="quiz-proposal-note" aria-live="polite">' +
          proposalNote() +
          "</div>"
        : "")
    );
  }
  /* Shown with a proposal: how to use the editable document, and, while the
     fiction is still in, a suggestion to leave it out. */
  function proposalNote() {
    return (
      (cardPlain
        ? ""
        : '<p class="quiz-note">The proposal still names Lindmark and shows its model figures. Before you send it to a ministry, consider turning on "Leave out the fiction", so that it rests on the program design and the published evidence alone.</p>') +
      '<p class="quiz-note">The LibreOffice document can be edited. Before you use it, correct its language, since the translations are automated, and add examples and problems from your own country. Avoid filling it in mechanically: check each reason, figure and safeguard against the situation in your country, and change or remove whatever fails to hold there. Delete the placeholders, the slot labels, the instruction line and any slot you leave empty, and edit the rest of the document wherever your additions call for it.</p>'
    );
  }
  function cardOpen() {
    try {
      return localStorage.getItem(CARD_KEY) === "open";
    } catch (e) {
      return false;
    }
  }
  function unlockCard() {
    try {
      localStorage.setItem(CARD_KEY, "open");
    } catch (e) {
      /* the card stays open for this visit */
    }
  }
  function bindCard() {
    root.querySelectorAll("[data-card]").forEach(function (b) {
      b.addEventListener("click", function () {
        systemCard();
      });
    });
  }
  function cardLangOf(code) {
    return CARD.languages.filter(function (l) {
      return l.code === code;
    })[0];
  }
  /* With "toMinistry", a card whose language names a real ministry is
     addressed to it as a proposal, and says that it is unofficial. With
     "plain" as well, the card leaves out the fiction: Lindmark, its model
     figures and its law, so that only the design and real evidence remain. */
  function cardHtml(code, toMinistry, plain) {
    var L = cardLangOf(code);
    var m = toMinistry ? recipientOf(L) : null;
    var p = !!(m && plain);
    var h = '<article class="quiz-syscard" lang="' + L.code + '" aria-labelledby="quiz-sc-title">';
    h += '<header class="sc-head"><p class="sc-kicker">' + esc(m ? m.kicker : L.kicker) + "</p>";
    h += '<h2 class="sc-title" id="quiz-sc-title">' + esc(L.title) + "</h2>";
    h += '<p class="sc-purpose">' + esc(p ? L.why.plainPurpose : L.purpose) + "</p></header>";
    if (!p) {
      h +=
        '<ul class="sc-figures">' +
        L.figures
          .map(function (f) {
            return '<li><span class="sc-fig-v">' + esc(f[0]) + "</span> " + esc(f[1]) + "</li>";
          })
          .join("") +
        "</ul>";
    }
    h += '<div class="sc-cols"><section><h3>' + esc(L.principlesH) + '</h3><ol class="sc-list">';
    h += L.principles
      .map(function (p) {
        return "<li><strong>" + esc(p[0]) + "</strong> " + esc(p[1]) + "</li>";
      })
      .join("");
    h += "</ol></section><section><h3>" + esc(L.rightsH) + '</h3><ul class="sc-list">';
    h += L.rights
      .map(function (r) {
        /* the plain card drops the reference to Lindmark's law */
        return "<li>" + esc(p ? r.replace(/\s*\([^()]*31[^()]*\)/, "") : r) + "</li>";
      })
      .join("");
    h += "</ul></section></div>";
    h += '<section><h3>' + esc(L.needsH) + '</h3><div class="sc-groups">';
    h += L.groups
      .map(function (g) {
        return "<div><h4>" + esc(g[0]) + " (" + g[1].length + ")</h4><p>" + g[1].map(esc).join("; ") + "</p></div>";
      })
      .join("");
    h += "</div></section>";
    h += '<section><h3>' + esc(L.lessonsH) + '</h3><dl class="sc-lessons">';
    h += L.lessons
      .map(function (r) {
        return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>";
      })
      .join("");
    h += "</dl></section>";
    h +=
      '<p class="sc-foot">' +
      esc(p ? L.why.plainFooter : L.footer) +
      (L.note ? " " + esc(L.note) : "") +
      (m ? " " + esc(m.note) : "") +
      "</p></article>";
    if (m) {
      h += whyHtml(L, m, p);
    }
    return h;
  }
  /* The second page of a proposal: why the ministry should examine it, the
     costs and risks to weigh, a next step and the sources. */
  function whyHtml(L, m, p) {
    var w = L.why;
    var h = '<article class="quiz-syscard sc-why" lang="' + L.code + '" aria-labelledby="quiz-sc-why">';
    h += '<header class="sc-head"><p class="sc-kicker">' + esc(m.kicker) + "</p>";
    h += '<h2 class="sc-title" id="quiz-sc-why">' + esc(w.h) + "</h2>";
    h += '<p class="sc-purpose">' + esc(p ? w.introPlain : w.introFiction) + "</p></header>";
    h += '<ol class="sc-list sc-reasons">';
    h += w.points
      .map(function (x) {
        return "<li><strong>" + esc(x[0]) + "</strong> " + esc(x[1]) + "</li>";
      })
      .join("");
    h += "</ol>";
    /* left blank for the reader's own cases, with lines to write on */
    var colon = L.code === "fr" ? "\u00a0:" : ":";
    h += '<section class="sc-local"><h3>' + esc(w.localH) + '</h3><p class="sc-hint">' + esc(w.localHint) + '</p><ul class="sc-slots">';
    h += w.localSlots
      .map(function (x) {
        return '<li><strong>' + esc(x + colon) + '</strong><span class="sc-line"></span><span class="sc-line"></span></li>';
      })
      .join("");
    h += "</ul></section>";
    h += "<section><h3>" + esc(w.risksH) + '</h3><ul class="sc-list">';
    h += w.risks
      .map(function (r) {
        return "<li>" + esc(r) + "</li>";
      })
      .join("");
    h += "</ul></section>";
    h += "<section><h3>" + esc(w.nextH) + "</h3><p>" + esc(w.next) + "</p></section>";
    h += "<section><h3>" + esc(w.sourcesH) + '</h3><ol class="sc-sources" lang="en">';
    h += CARD.sources
      .map(function (x) {
        return "<li>" + esc(x) + "</li>";
      })
      .join("");
    h += "</ol></section>";
    h += '<p class="sc-foot">' + esc(L.note) + " " + esc(m.note) + "</p></article>";
    return h;
  }
  function langSelect() {
    return (
      '<label class="quiz-lang">Language of the card <select id="quiz-lang">' +
      CARD.languages
        .map(function (l) {
          return (
            '<option value="' +
            l.code +
            '" lang="' +
            l.code +
            '"' +
            (l.code === cardLang ? " selected" : "") +
            ">" +
            esc(l.name) +
            "</option>"
          );
        })
        .join("") +
      "</select></label>"
    );
  }
  function systemCard() {
    if (!CARD) {
      return;
    }
    if (S) {
      Sound.stop();
    }
    root.innerHTML =
      '<div class="quiz-card quiz-card-screen">' +
      '<h2 id="quiz-sc-h" tabindex="-1">System card</h2>' +
      "<p>A one-page summary of the program in " +
      CARD.languages.length +
      " languages, to present in a course or an interview, or to keep on your wall. Choose a language, then print it or download it as a PDF.</p>" +
      '<p class="quiz-note">English is the original. The other languages are automated translations, and the author is a Romanian speaker.</p>' +
      langSelect() +
      '<div id="quiz-ministry-box">' +
      ministryOption() +
      "</div>" +
      '<div class="quiz-actions"><button class="btn" type="button" data-print-card>Print the card</button>' +
      '<a class="btn" id="quiz-pdf" href="' +
      cardFile("pdf") +
      '" download>Download as PDF</a>' +
      '<a class="btn" id="quiz-odt" href="' +
      cardFile("odt") +
      '" download>Download for LibreOffice (.odt)</a>' +
      '<button class="btn secondary" type="button" id="quiz-home">Back to the start</button>' +
      soundButton() +
      focusButton() +
      "</div></div>" +
      '<div class="quiz-sc-pages" id="quiz-sc-pages">' +
      cardHtml(cardLang, cardMinistry, cardPlain) +
      "</div>";
    function refresh() {
      document.getElementById("quiz-sc-pages").innerHTML = cardHtml(cardLang, cardMinistry, cardPlain);
      document.getElementById("quiz-pdf").setAttribute("href", cardFile("pdf"));
      document.getElementById("quiz-odt").setAttribute("href", cardFile("odt"));
      var pn = document.getElementById("quiz-proposal-note");
      if (pn) {
        pn.innerHTML = proposalNote();
      }
    }
    function bindMinistry() {
      var sw = document.getElementById("quiz-ministry");
      if (sw) {
        sw.addEventListener("change", function () {
          cardMinistry = sw.checked;
          document.getElementById("quiz-ministry-box").innerHTML = ministryOption();
          bindMinistry();
          var again = document.getElementById("quiz-ministry");
          if (again) {
            again.focus();
          }
          refresh();
        });
      }
      root.querySelectorAll('input[name="quiz-recipient"]').forEach(function (r) {
        r.addEventListener("change", function () {
          cardGeneral = r.value === "general";
          refresh();
        });
      });
      var pl = document.getElementById("quiz-plain");
      if (pl) {
        pl.addEventListener("change", function () {
          cardPlain = pl.checked;
          refresh();
        });
      }
    }
    document.getElementById("quiz-lang").addEventListener("change", function (e) {
      cardLang = e.target.value;
      document.getElementById("quiz-ministry-box").innerHTML = ministryOption();
      bindMinistry();
      refresh();
    });
    bindMinistry();
    root.querySelector("[data-print-card]").addEventListener("click", function () {
      var html = document.documentElement;
      var box = document.createElement("div");
      box.className = "quiz-print-root";
      root.querySelectorAll(".quiz-syscard").forEach(function (art) {
        var copy = art.cloneNode(true);
        copy.querySelectorAll("[id]").forEach(function (el) {
          el.removeAttribute("id");
        });
        copy.removeAttribute("aria-labelledby");
        box.appendChild(copy);
      });
      document.body.appendChild(box);
      /* even 20 mm margins on A4, for this print only */
      var page = document.createElement("style");
      page.textContent = "@page { size: A4; margin: 20mm; }";
      document.head.appendChild(page);
      html.classList.add("quiz-print-card");
      window.addEventListener(
        "afterprint",
        function () {
          html.classList.remove("quiz-print-card");
          box.remove();
          page.remove();
        },
        { once: true },
      );
      window.print();
    });
    document.getElementById("quiz-home").addEventListener("click", function () {
      intro();
      document.getElementById("quiz-title").focus();
    });
    bindSound();
    bindFocus();
    document.getElementById("quiz-sc-h").focus();
  }

  /* ---------- Keyboard: A to D or 1 to 4 choose, Enter confirms ---------- */
  document.addEventListener("keydown", function (e) {
    if (!S || S.busy || !root.querySelector(".quiz-answers")) {
      return;
    }
    var t = e.target;
    if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) {
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) {
      return;
    }
    if (document.querySelector("dialog[open]")) {
      return;
    }
    var map = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 };
    var k = e.key.toLowerCase();
    if (k in map) {
      select(map[k]);
      e.preventDefault();
    } else if (k === "enter" && t && t.classList && t.classList.contains("quiz-answer") && !t.disabled) {
      e.preventDefault();
      select(parseInt(t.getAttribute("data-i"), 10));
      lockIn();
    }
  });

  /* ---------- Head-up display at the top edge, and wrapping of new text ---------- */
  /* The head-up display squares its top corners while it is stuck to the top
     of the window. */
  var stuckFrame = 0;
  function updateStuck() {
    stuckFrame = 0;
    var hd = root.querySelector(".quiz-hud");
    if (hd) {
      var stuck = window.getComputedStyle(hd).position === "sticky" && hd.getBoundingClientRect().top <= 0.5;
      hd.classList.toggle("stuck", stuck);
    }
  }
  window.addEventListener(
    "scroll",
    function () {
      if (!stuckFrame) {
        stuckFrame = window.requestAnimationFrame(updateStuck);
      }
    },
    { passive: true },
  );
  window.addEventListener("resize", updateStuck);
  /* Each new screen asks the pretty wrap engine to measure the new text. */
  if (window.MutationObserver) {
    new MutationObserver(function () {
      document.dispatchEvent(new CustomEvent("lm:textchange"));
      updateStuck();
    }).observe(root, { childList: true, subtree: true });
  }

  intro();
})();
