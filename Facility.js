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
            }, 500);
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


const $next = document.querySelector('.next');
const $prev = document.querySelector('.prev');

$next.addEventListener(
    'click', () => {
        const items = document.querySelectorAll('.item');
        document.querySelector('.slide').
            appendChild(items[0]);
    },
);

$prev.addEventListener(
    'click', () => {
        const items = document.querySelectorAll('.item');
        document.querySelector('.slide').
            prepend(items[items.length - 1]);
    },
);