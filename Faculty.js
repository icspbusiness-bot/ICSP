
// ===== Loading Animation =====
document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("Loading");
  const progressBar = document.querySelector(".progress");

  if (!loader || !progressBar) {
    return;
  }

  let percent = 0;

  const interval = setInterval(() => {
    percent += 5; 
    progressBar.style.width = percent + "%";

    if (percent >= 100) {
      clearInterval(interval);

      setTimeout(() => {
        loader.classList.add("hidden");
        document.body.classList.add("loaded");
      }, 500); 
    }
  }, 100);
});

// back to top

const btn = document.getElementById('backToTop');
const SHOW_AFTER = 300;

function checkScroll() {
    if (window.scrollY > SHOW_AFTER) {
        btn.classList.add('show');
    } else {
        btn.classList.remove('show');
    }
}

function scrollToTop() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
        window.scrollTo(0, 0);
    } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

window.addEventListener('scroll', checkScroll, { passive: true });
btn.addEventListener('click', scrollToTop);

btn.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        scrollToTop();
    }
});

checkScroll();

