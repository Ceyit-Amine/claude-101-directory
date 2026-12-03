// Claude 101 — small interactions: the wordmark appears once you scroll
// past the hero, and disappears again at the very top.
(function () {
  var wordmark = document.getElementById("wordmark");
  var hero = document.querySelector(".hero");

  function onScroll() {
    var past = window.scrollY > hero.offsetHeight - 80;
    wordmark.classList.toggle("visible", past);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
