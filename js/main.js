(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".paint").forEach(function (img) { img.classList.add("is-in"); });
    return;
  }

  var paints = document.querySelectorAll(".paint");
  var paintIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      paintIO.unobserve(entry.target);
    });
  }, { threshold: 0.25 });
  paints.forEach(function (img) { paintIO.observe(img); });

  var field = document.querySelector(".specks");
  var hero = document.querySelector(".hero-art");
  if (field && hero) {
    var count = window.matchMedia("(max-width: 820px)").matches ? 8 : 16;
    for (var i = 0; i < count; i++) {
      var speck = document.createElement("span");
      speck.className = "speck";
      var size = 3 + Math.random() * 3;
      speck.style.width = size + "px";
      speck.style.height = size + "px";
      speck.style.left = (4 + Math.random() * 86) + "%";
      speck.style.animationDuration = (7 + Math.random() * 4) + "s";
      speck.style.animationDelay = (-Math.random() * 11) + "s";
      speck.style.setProperty("--rise", (60 + Math.random() * 60) + "px");
      field.appendChild(speck);
    }
    var heroIO = new IntersectionObserver(function (entries) {
      var on = entries[0].isIntersecting;
      field.classList.toggle("is-paused", !on);
      hero.classList.toggle("is-paused", !on);
    }, { threshold: 0.08 });
    heroIO.observe(hero);
  }

  var candles = document.querySelectorAll(".candle");
  if (!candles.length) return;
  var candleIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle("is-lit", entry.isIntersecting);
    });
  }, { threshold: 0.25 });
  candles.forEach(function (candle) { candleIO.observe(candle); });
})();
