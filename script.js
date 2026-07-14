// Plumbing and Co — redesign interactivity
document.addEventListener('DOMContentLoaded', function () {
  // Mobile-friendly: close nothing (nav hidden on mobile) — smooth anchor handled by CSS.
  // Animate trust numbers count-up for a polished feel.
  var nums = document.querySelectorAll('.trust-num');
  nums.forEach(function (el) {
    var text = el.textContent.trim();
    if (/^\d/.test(text)) {
      var target = parseInt(text, 10);
      var suffix = text.replace(/^\d+/, '');
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 900, 1);
        el.textContent = Math.floor(p * target) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
  });

  // Reveal sections on scroll.
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.style.opacity = 1;
        e.target.style.transform = 'translateY(0)';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.card, .team-card, .gallery img').forEach(function (el) {
    el.style.opacity = 0;
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    obs.observe(el);
  });

  // Sticky bar hides header overlap handled by CSS; add scrolled shadow.
  var header = document.querySelector('.site-header');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) header.style.boxShadow = '0 6px 20px rgba(0,30,40,.25)';
    else header.style.boxShadow = 'none';
  });
});
