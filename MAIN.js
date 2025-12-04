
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

        const overlay = document.querySelector('.overlay-text');
        if (overlay) {
          overlay.classList.add('visible');
        }

        const title = document.querySelector(".overlay-text h1");
        if (title) {
          const text = title.textContent;
          title.textContent = "";
          let i = 0;
          function typeEffect() {
            if (i < text.length) {
              title.textContent += text.charAt(i);
              i++;
              setTimeout(typeEffect, 80);
          }
        }

         typeEffect();
        } 
      } ,   500); 
    }
  }, 100);
});

// ===== Responsive Nav Links ==== //
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("mobile-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("active");
      navLinks.classList.toggle("active");
    });
  }

  // Optional: close menu when a link is clicked
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("active");
      navLinks.classList.remove("active");
    });
  });
});


// ===== Slider Controls =====
let widthInput = document.getElementById("slider-width");
let heightInput = document.getElementById("slider-height");
let pSlider = document.getElementById("pSlider");
let liSlides = document.getElementsByClassName("li_slide");

if (widthInput && heightInput && pSlider) {
  widthInput.addEventListener("change", (e) => {
    let currentValue = e.currentTarget.value;
    pSlider.style.width = `${currentValue}px`;
    for (let i = 0; i < liSlides.length; i++) {
      liSlides[i].style.width = `${currentValue}px`;
    }
  });

  heightInput.addEventListener("change", (e) => {
    let currentValue = e.currentTarget.value;
    pSlider.style.height = `${currentValue}px`;
    for (let i = 0; i < liSlides.length; i++) {
      liSlides[i].style.height = `${currentValue}px`;
    }
  });
}


// ===== Button Get Started ===== //
document.querySelector('.Start button').addEventListener('click', () => {
  const target = document.querySelector('#Leading');
  target.scrollIntoView({ behavior: 'smooth' });
});

const featuresSection = document.querySelector('#features');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible'); 
      }
    });
  }, 
  { threshold: 0.3 }
);

observer.observe(featuresSection);

// ===== Auto Adjust ======
function adjustCarousel() {
  const slider = document.querySelector('.slider');
  const cards = document.querySelectorAll('.card p');
  const width = window.innerWidth;

  let cardSize;
  let fontSize;

  if (width >= 1200) {
    cardSize = 220;
    fontSize = '1.2rem';
  } else if (width >= 992) {
    cardSize = 190;
    fontSize = '1rem';
  } else if (width >= 768) {
    cardSize = 160;
    fontSize = '0.9rem';
  } else if (width >= 576) {
    cardSize = 130;
    fontSize = '0.8rem';
  } else {
    cardSize = 110;
    fontSize = '0.7rem';
  }

  if (slider) {
    slider.style.setProperty('--width', `${cardSize}px`);
    slider.style.setProperty('--height', `${cardSize}px`);
  }

  cards.forEach(p => {
    p.style.fontSize = fontSize;
  });
}

window.addEventListener('load', adjustCarousel);

window.addEventListener('resize', adjustCarousel);

// ===== Responsive Card Layout =====
function adjustCards() {
  const containers = document.querySelectorAll('.card-container');
  const screenWidth = window.innerWidth;

  containers.forEach(container => {
    const card = container.querySelector('.card');
    const text = container.querySelector('.text');

    if (screenWidth <= 768) {
      container.classList.add('responsive');
      card.style.width = '80%';
      card.style.margin = '0 auto 20px';
      text.style.width = '80%';
      text.style.margin = '0 auto';
      text.style.textAlign = 'center';
    } else {
      container.classList.remove('responsive');
      card.style.width = '290px';
      card.style.margin = '0';
      text.style.width = '60%';
      text.style.margin = '0';
      text.style.textAlign = 'justify';

      if (container.classList.contains('left')) container.style.flexDirection = 'row';
      if (container.classList.contains('right')) container.style.flexDirection = 'row-reverse';
    }
  });
}

window.addEventListener('load', adjustCards);
window.addEventListener('resize', adjustCards);

// ===== Parallax Hero Background =====
document.addEventListener("mousemove", (e) => {
  const slides = document.querySelector(".slides");
  if (slides) {
    const moveX = (e.clientX / window.innerWidth - 0.5) * 10;
    const moveY = (e.clientY / window.innerHeight - 0.5) * 10;
    slides.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
  }
});

// ===== Button Ripple Effect =====
document.querySelectorAll(".buttons button").forEach(button => {
  button.addEventListener("click", function (e) {
    const ripple = document.createElement("span");
    ripple.classList.add('ripple');

    const rect = this.getBoundingClientRect();
    const size = Math.max(Reflect.width, Reflect.height);
    const x = e.clientX - Reflect.left - size / 2;
    const y = e.clientY - Reflect.top - size / 2;

    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    this.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

// ===== Organization ====== //
document.addEventListener("DOMContentLoaded", () => {
  const Orgz = document.querySelectorAll(".orgz");

  Orgz.forEach(orgz => {
    const altText = orgz.querySelector("img").alt;
    const label = document.createElement("span");
    label.classList.add("orgz-label");
    label.textContent = altText;
    orgz.appendChild(label);

    orgz.addEventListener("mouseenter", () => {
      orgz.classList.add("show-label");
    });

    orgz.addEventListener("mouseleave", () => {
      orgz.classList.remove("show-label");
    });
  });
});

// ===== INFO CARD ===== //
const cards = document.querySelectorAll(".cards");
const modals = document.querySelectorAll(".modal");
const closeBtns = document.querySelectorAll(".close");

cards.forEach(card => {
  card.addEventListener("click", () => {
    const modalId = card.getAttribute("data-modal");
    const modal = document.getElementById(modalId);
    modal.style.display = "block";
  });
});

closeBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".modal").style.display = "none";
  });
});

window.addEventListener("click", e => {
  modals.forEach(modal => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const featureCards = document.querySelectorAll(".cards");

  featureCards.forEach(card => {
    const labelText = card.getAttribute("data-label") || card.querySelector("p")?.textContent || "View Details";
    const label = document.createElement("span");
    label.classList.add("card-label");
    label.textContent = labelText;
    card.appendChild(label);

    card.addEventListener("mouseenter", () => {
      card.classList.add("show-label");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("show-label");
    });
  });
});

// ===== VIDEO IMPROVEMENTS ===== //
document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("bsuVideo");
  const overlay = document.getElementById("playOverlay");

  // Click overlay to play
  overlay.addEventListener("click", () => {
    overlay.classList.add("hidden");
    video.play();
  });

  // If user pauses video, show overlay again
  video.addEventListener("pause", () => {
    overlay.classList.remove("hidden");
  });

  // Auto hide controls after 3 seconds (clean look)
  let hideControlsTimeout;

  video.addEventListener("mousemove", () => {
    video.setAttribute("controls", "true");

    clearTimeout(hideControlsTimeout);
    hideControlsTimeout = setTimeout(() => {
      video.removeAttribute("controls");
    }, 2500);
  });

  // Fullscreen on mobile tap
  video.addEventListener("click", () => {
    if (window.innerWidth < 768) {
      video.requestFullscreen?.();
    }
  });
});
