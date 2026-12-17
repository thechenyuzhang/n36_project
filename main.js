(function () {
  "use strict";

  var slides = document.querySelectorAll(".mySlides");
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var current = 0;

  function showSlide() {
    for (var i = 0; i < slides.length; i++) {
      slides[i].style.display = i === current ? "block" : "none";
    }
  }

  showSlide();
  if (reduced) return;
  if (slides.length > 1) {
    setInterval(function () {
      current = (current + 1) % slides.length;
      showSlide();
    }, 2000);
  }

  // Keep the static heading if the externally hosted plugin is unavailable.
  var $ = window.jQuery;
  if ($ && $.fn && $.fn.typed) {
    $(".typed").empty().typed({
      strings: ["colleges", "universities", "programs", "studies", "life in Canada"],
      typeSpeed: 100,
      loop: true,
      startDelay: 1000,
      backDelay: 1000
    });
  }
})();
