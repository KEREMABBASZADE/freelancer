// ===== TYPEWRITER (FUNCTIONAL VERSION) =====
function typeWriter(el, words, period = 2000) {
  let loopIndex = 0;
  let txt = "";
  let isDeleting = false;

  function tick() {
    const current = loopIndex % words.length;
    const fullTxt = words[current];

    if (isDeleting) {
      txt = fullTxt.substring(0, txt.length - 1);
    } else {
      txt = fullTxt.substring(0, txt.length + 1);
    }

    el.innerHTML = `<span class="wrap">${txt}</span>`;

    let delta = 200 - Math.random() * 100;
    if (isDeleting) delta /= 2;

    if (!isDeleting && txt === fullTxt) {
      delta = period;
      isDeleting = true;
    } else if (isDeleting && txt === "") {
      isDeleting = false;
      loopIndex++;
      delta = 500;
    }

    setTimeout(tick, delta);
  }

  tick();
}

// ===== REFERENCES CAROUSEL (FUNCTIONAL VERSION) =====
function initCarousel(selector, interval = 3000) {
  const carousel = document.querySelector(selector);
  if (!carousel) return;

  const wrapper = carousel.querySelector(".references-wrapper");
  if (!wrapper) return;

  const items = Array.from(wrapper.children);
  if (items.length === 0) return;

  wrapper.style.display = "flex";
  wrapper.style.transition = "transform 0.5s ease";

  let current = 0;
  const total = items.length;

  function moveSlide() {
    current = (current + 1) % total;
    wrapper.style.transform = `translateX(-${current * 100}%)`;
  }

  let timer = setInterval(moveSlide, interval);

  document.addEventListener("visibilitychange", () => {
    clearInterval(timer);
    if (!document.hidden) {
      timer = setInterval(moveSlide, interval);
    }
  });
}

// ===== INIT =====
window.addEventListener("DOMContentLoaded", () => {
  // TYPEWRITER INIT
  const elements = document.getElementsByClassName("typewrite");

  for (let el of elements) {
    const toRotate = el.getAttribute("data-type");
    const period = el.getAttribute("data-period");

    try {
      if (toRotate) {
        typeWriter(el, JSON.parse(toRotate), period);
      }
    } catch (e) {
      console.error("Typewriter JSON error:", e);
    }
  }

  // CAROUSEL INIT
  initCarousel(".references", 3000);
});
