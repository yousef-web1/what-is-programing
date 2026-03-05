// =====================================
// 🧠 منع المتصفح يرجع لنفس السكروول
// =====================================
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

// =====================================
// 🚀 الصفحة تبدأ من فوق بعد الريفرش
// =====================================
window.addEventListener("load", () => {
  window.scrollTo(0, 0);
});

// =====================================
// 🎯 دالة easing احترافية (ناعمة)
// =====================================
function easeInOutCubic(t) {
  return t < 0.2
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// =====================================
// 🐢 Smooth scroll مخصص
// =====================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;

    const navbarOffset = 90; // 🔧 عدّل حسب ارتفاع النافبار
    const start = window.scrollY;
    const end = target.offsetTop - navbarOffset;
    const duration = 60; // 🎯 السرعة (زوّد = أبطأ)

    let startTime = null;

    function animateScroll(time) {
      if (!startTime) startTime = time;
      const progress = time - startTime;
      const percent = Math.min(progress / duration, 1);

      const eased = easeInOutCubic(percent);

      window.scrollTo(0, start + (end - start) * eased);

      if (progress < duration) {
        requestAnimationFrame(animateScroll);
      }
    }

    requestAnimationFrame(animateScroll);
  });
});


document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const link = card.getAttribute('data-link');
    if (link) window.location.href = link;
  });
});

