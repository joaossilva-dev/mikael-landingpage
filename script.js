// Máscara de telefone
const phone = document.getElementById('phone');

phone.addEventListener('input', () => {
  let value = phone.value.replace(/\D/g, '');
  value = value.replace(/^(\d{2})(\d)/, '($1) $2');
  value = value.replace(/(\d{5})(\d)/, '$1-$2');
  phone.value = value;
});

//BANNER

const heroSlider = document.querySelector(".hero-slider");
const heroSlides = document.querySelectorAll(".hero-slide");

let heroIndex = 0;
let startX = 0;
let isDragging = false;
let autoHero;

// mover slide
function updateHeroSlide() {
  heroSlider.style.transform = `translateX(-${heroIndex * 100}%)`;
}

// auto slide
function startHeroAuto() {
  autoHero = setInterval(() => {
    heroIndex = (heroIndex + 1) % heroSlides.length;
    updateHeroSlide();
  }, 5000);
}

function stopHeroAuto() {
  clearInterval(autoHero);
}

// arrastar mouse
heroSlider.addEventListener("mousedown", e => {
  isDragging = true;
  startX = e.pageX;
  stopHeroAuto();
});

heroSlider.addEventListener("mouseup", e => {
  if (!isDragging) return;
  isDragging = false;
  handleHeroSwipe(e.pageX);
  startHeroAuto();
});

// arrastar dedo
heroSlider.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
  stopHeroAuto();
});

heroSlider.addEventListener("touchend", e => {
  handleHeroSwipe(e.changedTouches[0].clientX);
  startHeroAuto();
});

// direção
function handleHeroSwipe(endX) {
  let diff = startX - endX;

  if (diff > 50) {
    heroIndex = (heroIndex + 1) % heroSlides.length;
  } else if (diff < -50) {
    heroIndex = (heroIndex - 1 + heroSlides.length) % heroSlides.length;
  }

  updateHeroSlide();
}

startHeroAuto();

//MENU

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// CARROSSEL DE DEPOIMENTOS

const reviewTrack = document.getElementById("reviewTrack");
const reviewCards = document.querySelectorAll(".review-card");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let reviewIndex = 0;

function updateReviews() {
  const cardWidth = reviewCards[0].offsetWidth + 20; // 20 = gap
  reviewTrack.style.transform = `translateX(-${reviewIndex * cardWidth}px)`;
}

nextBtn.addEventListener("click", () => {
  if (reviewIndex < reviewCards.length - 3) reviewIndex++;
  updateReviews();
});

prevBtn.addEventListener("click", () => {
  if (reviewIndex > 0) reviewIndex--;
  updateReviews();
});

const video = document.querySelector('.video-wrapper');

window.addEventListener('scroll', () => {
  const trigger = window.innerHeight - 100;
  if (video.getBoundingClientRect().top < trigger) {
    video.classList.add('show');
  }
});

document.addEventListener("DOMContentLoaded", function () {

  const video = document.getElementById("meuVideo");
  const playBtn = document.getElementById("playBtn");

  if (video && playBtn) {
    playBtn.addEventListener("click", function () {
      video.setAttribute("controls", "controls");
      video.play();
      playBtn.style.display = "none";
    });
  }

});

document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("leadForm");

  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();

      emailjs.sendForm("service_icx1n88", "template_rprd07f", this)
        .then(function(response) {
          console.log("SUCESSO!", response.status, response.text);
          alert("Cotação enviada com sucesso! Em breve entraremos em contato.");
          form.reset();
        })
        .catch(function(error) {
          console.log("ERRO AO ENVIAR:", error);
          alert("Erro ao enviar. Veja o console (F12).");
        });
    });
  }

});

