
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

