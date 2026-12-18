/* Sveaspel — tax calculator + scroll reveals */
(function () {
  "use strict";

  /* ---------- tax calculator (the live thing) ---------- */
  var zones = {
    se:   { label: "Sverige",  taxable: false, note: "Casinon med svensk licens är alltid skattefria för spelare. Du behöver inte deklarera vinsten." },
    ees:  { label: "Malta",    taxable: false, note: "Casinon med licens inom EU/EES är skattefria för svenska spelare enligt inkomstskattelagen. Du behöver inte deklarera vinsten." },
    ees2: { label: "Estland",  taxable: false, note: "Casinon med licens inom EU/EES är skattefria för svenska spelare enligt inkomstskattelagen. Du behöver inte deklarera vinsten." },
    out:  { label: "Curaçao",  taxable: true,  note: "Licens utanför EU/EES: vinsten beskattas som inkomst av kapital med 30 % och ska tas upp i din deklaration till Skatteverket." },
    out2: { label: "Anjouan",  taxable: true,  note: "Licens utanför EU/EES: vinsten beskattas som inkomst av kapital med 30 % och ska tas upp i din deklaration till Skatteverket." }
  };

  var currentZone = "ees";
  var input = document.getElementById("winAmount");
  var verdict = document.getElementById("verdict");
  var figWin = document.getElementById("figWin");
  var figTax = document.getElementById("figTax");
  var figNet = document.getElementById("figNet");
  var note = document.getElementById("calcNote");
  var buttons = document.querySelectorAll(".seg button");

  function fmt(n) {
    return n.toLocaleString("sv-SE").replace(/\u00a0/g, "\u00a0") + " kr";
  }

  function parseAmount(str) {
    var digits = (str || "").replace(/[^\d]/g, "");
    return digits ? parseInt(digits, 10) : 0;
  }

  function update() {
    var zone = zones[currentZone];
    var win = parseAmount(input.value);
    var tax = zone.taxable ? Math.round(win * 0.3) : 0;
    var net = win - tax;
    figWin.textContent = fmt(win);
    figTax.textContent = fmt(tax);
    figNet.textContent = fmt(net);
    note.textContent = zone.note;
    if (zone.taxable) {
      verdict.textContent = "30 % skatt — deklarera vinsten";
      verdict.className = "verdict taxed";
    } else {
      verdict.textContent = "Skattefritt — behåll allt";
      verdict.className = "verdict tax-free";
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      btn.setAttribute("aria-pressed", "true");
      currentZone = btn.dataset.zone;
      update();
    });
  });

  if (input) {
    input.addEventListener("input", function () {
      var n = parseAmount(input.value);
      input.value = n ? n.toLocaleString("sv-SE") : "";
      update();
    });
    update();
  }

  /* ---------- scroll reveals ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e, i) {
        if (e.isIntersecting) {
          e.target.style.transitionDelay = (e.target.dataset.d || 0) + "ms";
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el, i) {
      el.dataset.d = (i % 3) * 80;
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }
})();
