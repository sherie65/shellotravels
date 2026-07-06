// ── NAV SCROLL ──
const nav = document.getElementById('nav');

function updateNav() {
  if (window.scrollY < 10) {
    nav.classList.add('at-top');
    nav.classList.remove('scrolled');
  } else {
    nav.classList.remove('at-top');
    nav.classList.add('scrolled');
  }
}

// Run on load and on every scroll
updateNav();
window.addEventListener('scroll', updateNav);

// Re-check after anchor clicks finish animating
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', () => {
    setTimeout(updateNav, 50);
    setTimeout(updateNav, 400);
    setTimeout(updateNav, 800);
  });
});

// ── HAMBURGER ──
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('nav-mobile');
hamburger.addEventListener('click', () => navMobile.classList.toggle('open'));
navMobile.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navMobile.classList.remove('open')));

// ── CARNIVAL BOOKING MODAL ──
const modal = document.getElementById('booking-modal');
const modalClose = document.getElementById('modal-close');

document.querySelectorAll('.carnival-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// ── QUIZ ──
const quizSteps = document.querySelectorAll('.quiz-step');
const progressBar = document.getElementById('quiz-progress-bar');
const progressLabel = document.getElementById('quiz-progress-label');
const totalQuestions = 5;

let currentStep = 1;
let answers = {};

function goToStep(step) {
  quizSteps.forEach(s => s.classList.remove('active'));
  const target = document.querySelector(`.quiz-step[data-step="${step}"]`);
  if (target) {
    target.classList.add('active');
    currentStep = step;
  }
  updateProgress(step);
  document.getElementById('quiz-container').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function updateProgress(step) {
  if (step <= totalQuestions) {
    const pct = ((step - 1) / totalQuestions) * 100;
    progressBar.style.width = pct + '%';
    progressLabel.textContent = `Question ${step} of ${totalQuestions}`;
  } else if (step === 6) {
    progressBar.style.width = '95%';
    progressLabel.textContent = 'Almost there...';
  } else if (step === 7) {
    progressBar.style.width = '100%';
    progressLabel.textContent = 'Your match is ready! ✦';
  }
}

// Option selection
document.querySelectorAll('.quiz-option').forEach(btn => {
  btn.addEventListener('click', () => {
    const step = btn.closest('.quiz-step').dataset.step;
    answers[`q${step}`] = btn.dataset.value;

    // Visual feedback
    btn.closest('.quiz-options').querySelectorAll('.quiz-option').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');

    // Auto-advance after short delay
    setTimeout(() => goToStep(parseInt(step) + 1), 380);
  });
});

// Email gate submit
document.getElementById('quiz-submit').addEventListener('click', () => {
  const name = document.getElementById('quiz-name').value.trim();
  const email = document.getElementById('quiz-email').value.trim();
  const consent = document.getElementById('quiz-consent').checked;

  if (!name) { alert('Please enter your first name!'); return; }
  if (!email || !email.includes('@')) { alert('Please enter a valid email address!'); return; }
  if (!consent) { alert('Please agree to receive cruise recommendations to see your result!'); return; }

  answers.name = name;
  answers.email = email;

  showResult(answers);
  goToStep(7);
});

function showResult(a) {
  const icon = document.getElementById('result-icon');
  const title = document.getElementById('result-cruise');
  const desc = document.getElementById('result-desc');
  const budget = document.getElementById('result-budget');

  let cruise = '';
  let emoji = '';
  let description = '';
  let budgetNote = '';

  const vibe = a.q1;
  const who = a.q2;
  const kids = a.q3;
  const view = a.q4;
  const budgetTier = a.q5;

  if (kids === 'nokids' || vibe === 'party') {
    cruise = 'Virgin Voyages';
    emoji = '🥂';
    description = `You want the good life — no kids, no buffet lines, no formal night you didn't sign up for. Virgin Voyages is 100% adults-only, all drinks are included, and every one of their restaurants is included in your fare. This is your ship.`;
  } else if (kids === 'kidslove' || kids === 'kidsgreat' || vibe === 'magic') {
    cruise = 'Disney Cruise Line';
    emoji = '🏰';
    description = `Magic is your love language. Disney Cruise Line is genuinely unlike any other — Broadway-quality entertainment, beloved characters at every turn, a private island, and an experience that delights literally every age. Yes, even the adults cry.`;
  } else if (view === 'glacier' || vibe === 'wild') {
    cruise = 'Alaska Cruise';
    emoji = '🧊';
    description = `You're a soul who craves the wild and the real. Alaska will change you. Glaciers calving into the sea, bald eagles overhead, humpback whales breaching at sunrise — no photo does it justice. A bucket list experience that belongs at the top of your list.`;
  } else if (vibe === 'culture' || view === 'festival') {
    cruise = 'World Carnival Package';
    emoji = '🎭';
    description = `You don't just want to travel — you want to be part of something. Our pre-booked carnival packages put you right inside the world's most legendary celebrations, with accommodation secured and the experience fully curated for you.`;
  } else {
    cruise = 'Disney Cruise Line';
    emoji = '✨';
    description = `Based on your answers, the magic of Disney Cruise Line matches your vibe perfectly. Family-friendly, immersive, and genuinely extraordinary — this is a cruise experience that creates memories that last decades.`;
  }

  const budgetMessages = {
    budget1: '💰 Budget: Under $1,000/person — great news, there are options! Let\'s talk.',
    budget2: '💰 Budget: $1,000–$2,500/person — this opens up a lot of beautiful options.',
    budget3: '💰 Budget: $2,500–$5,000/person — you\'re going to love what\'s available here.',
    budget4: '💰 Budget: $5,000+/person — full luxury, and I have some extraordinary options for you.',
  };

  icon.textContent = emoji;
  title.textContent = cruise;
  desc.textContent = description;
  budget.textContent = budgetMessages[budgetTier] || '';
}

// Retake
document.getElementById('quiz-retake').addEventListener('click', () => {
  answers = {};
  document.querySelectorAll('.quiz-option').forEach(b => b.classList.remove('selected'));
  document.getElementById('quiz-name').value = '';
  document.getElementById('quiz-email').value = '';
  document.getElementById('quiz-consent').checked = false;
  goToStep(1);
});

// Initialize progress
updateProgress(1);

// ── SCROLL FADE ANIMATIONS ──
const fadeEls = document.querySelectorAll('.cruise-card, .carnival-card, .testimonial-card, .about-content, .about-img-wrap');
fadeEls.forEach(el => el.classList.add('fade-up'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));
