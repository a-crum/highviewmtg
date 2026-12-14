/* =========================================================
   Porchlight Home Mortgage – scripts
   1. Mobile menu
   2. Hero door animation
   3. Monthly payment estimator
   4. Footer year
   ========================================================= */

(function () {
  "use strict";

  /* ---------- 1. Mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------- 2. Hero door ---------- */
  var art = document.querySelector(".hero-art");
  if (art) {
    window.requestAnimationFrame(function () {
      art.classList.add("is-open");
    });
  }

  /* ---------- 3. Payment estimator ---------- */
  var calc = document.getElementById("calc");
  if (calc) {
    var money = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    });

    var price = document.getElementById("calc-price");
    var down = document.getElementById("calc-down");
    var rate = document.getElementById("calc-rate");
    var term = document.getElementById("calc-term");
    var outPayment = document.getElementById("calc-payment");
    var outLoan = document.getElementById("calc-loan");
    var outInterest = document.getElementById("calc-interest");

    var update = function () {
      var p = parseFloat(price.value);
      var d = parseFloat(down.value);
      var r = parseFloat(rate.value);
      var years = parseInt(term.value, 10);

      if (!(p > 0) || isNaN(d) || d < 0 || d > 100 || isNaN(r) || r < 0) {
        outPayment.textContent = "Enter your numbers";
        outLoan.textContent = "–";
        outInterest.textContent = "–";
        return;
      }

      var loan = p * (1 - d / 100);
      var monthlyRate = r / 100 / 12;
      var n = years * 12;
      var payment = monthlyRate === 0
        ? loan / n
        : (loan * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -n));

      outPayment.textContent = money.format(payment);
      outLoan.textContent = money.format(loan);
      outInterest.textContent = money.format(payment * n - loan);
    };

    calc.addEventListener("input", update);
    calc.addEventListener("submit", function (e) { e.preventDefault(); });
    update();
  }

  /* ---------- 4. Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
