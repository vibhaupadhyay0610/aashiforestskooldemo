/* ============================================================
   AASHI FOREST SKOOL — Main JavaScript
   ============================================================ */

/* ── Page Loader ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('pageLoader');
    if (loader) loader.classList.add('hidden');
  }, 1800);
});

/* ── Theme Toggle ── */
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
if (themeToggle) themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
  });
}

/* ── Sticky Header ── */
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 60);
  }
  // Back to top
  const btn = document.getElementById('back-to-top');
  if (btn) btn.classList.toggle('visible', window.scrollY > 400);
});

/* ── Back to Top ── */
const backTop = document.getElementById('back-to-top');
if (backTop) backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── Search Overlay ── */
const searchToggle = document.getElementById('searchToggle');
const searchOverlay = document.getElementById('searchOverlay');
const searchClose   = document.getElementById('searchClose');
const searchField   = document.getElementById('searchField');

if (searchToggle) searchToggle.addEventListener('click', () => {
  searchOverlay.classList.add('open');
  setTimeout(() => searchField && searchField.focus(), 100);
});
if (searchClose) searchClose.addEventListener('click', () => searchOverlay.classList.remove('open'));
if (searchOverlay) searchOverlay.addEventListener('click', e => {
  if (e.target === searchOverlay) searchOverlay.classList.remove('open');
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (searchOverlay) searchOverlay.classList.remove('open');
  }
});

/* ── Mobile Menu ── */
const menuToggle    = document.getElementById('menuToggle');
const mobileNav     = document.getElementById('mobileNav');
const mobileOverlay = document.getElementById('mobileOverlay');

function closeMobile() {
  menuToggle && menuToggle.classList.remove('active');
  mobileNav && mobileNav.classList.remove('open');
  mobileOverlay && mobileOverlay.classList.remove('open');
  document.body.style.overflow = '';
}
if (menuToggle) menuToggle.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  menuToggle.classList.toggle('active', open);
  mobileOverlay.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});
if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobile);

// Mobile sub-menu toggles
document.querySelectorAll('.mobile-toggle').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const sub = link.nextElementSibling;
    if (sub) sub.classList.toggle('open');
  });
});

/* ── Chatbot ── */
const chatbotFab    = document.getElementById('chatbotFab');
const chatbotWindow = document.getElementById('chatbotWindow');
const chatbotClose  = document.getElementById('chatbotClose');
const chatMessages  = document.getElementById('chatMessages');
const chatInput     = document.getElementById('chatInput');

if (chatbotFab) chatbotFab.addEventListener('click', () => chatbotWindow.classList.toggle('open'));
if (chatbotClose) chatbotClose.addEventListener('click', () => chatbotWindow.classList.remove('open'));

const botResponses = {
  'Admissions':    '📝 Admissions for 2025-26 are open! Visit our Admissions page or call +91 20 1234 5678. We accept students from LKG to Class XII.',
  'Fee Structure': '💰 Fee details vary by class. Please visit the Fee Structure page or email fees@aashiforestskool.com for a detailed fee chart.',
  'Results':       '📊 Results are published on the Student Corner page. You need your Roll Number and Date of Birth to access results.',
  'Contact':       '📞 Call: +91 20 1234 5678 | ✉ info@aashiforestskool.com | 📍 Forest Road, Green Valley, Pune 411001',
  'default':       '🤔 Thanks for your question! Our team will get back to you shortly. You can also call us at +91 20 1234 5678 or email info@aashiforestskool.com.'
};

function addChatMsg(text, type) {
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  div.textContent = text;
  chatMessages && chatMessages.appendChild(div);
  chatMessages && (chatMessages.scrollTop = chatMessages.scrollHeight);
}

function chatReply(topic) {
  addChatMsg(topic, 'user');
  setTimeout(() => {
    addChatMsg(botResponses[topic] || botResponses['default'], 'bot');
    const opts = document.getElementById('chatOptions');
    if (opts) opts.style.display = 'none';
  }, 500);
}

function sendChat() {
  const val = chatInput && chatInput.value.trim();
  if (!val) return;
  addChatMsg(val, 'user');
  chatInput.value = '';
  setTimeout(() => addChatMsg(botResponses['default'], 'bot'), 600);
}

/* ── FAQ Accordion ── */
document.querySelectorAll('.faq-question').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

/* ── Animated Counters ── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current).toLocaleString() + (el.dataset.suffix || '');
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.animated) {
      entry.target.dataset.animated = 'true';
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

/* ── Scroll Reveal ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-up, .fade-in').forEach(el => revealObserver.observe(el));

/* ── Toast ── */
function showToast(msg, duration = 3000) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  if (!toast) return;
  toastMsg.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/* ── Newsletter ── */
function handleNewsletter(e) {
  e.preventDefault();
  showToast('🎉 Thank you for subscribing!');
  e.target.reset();
}

/* ── Testimonial Carousel ── */
let currentSlide = 0;
function initCarousel(selector) {
  const slides = document.querySelectorAll(selector);
  if (!slides.length) return;
  function show(n) {
    slides.forEach((s, i) => s.classList.toggle('active', i === n));
    currentSlide = n;
    // Update dots
    document.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === n));
  }
  show(0);
  // Auto advance
  setInterval(() => show((currentSlide + 1) % slides.length), 5000);
  // Dots
  document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
    dot.addEventListener('click', () => show(i));
  });
}
initCarousel('.testimonial-slide');

/* ── Hero Slider ── */
let heroIndex = 0;
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;
  function showHero(n) {
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === n);
      s.classList.toggle('prev', i === heroIndex && i !== n);
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === n));
    heroIndex = n;
  }
  showHero(0);
  setInterval(() => showHero((heroIndex + 1) % slides.length), 6000);
  dots.forEach((d, i) => d.addEventListener('click', () => showHero(i)));
  const prev = document.getElementById('heroPrev');
  const next = document.getElementById('heroNext');
  if (prev) prev.addEventListener('click', () => showHero((heroIndex - 1 + slides.length) % slides.length));
  if (next) next.addEventListener('click', () => showHero((heroIndex + 1) % slides.length));
}
initHeroSlider();

/* ── Gallery Lightbox ── */
function openLightbox(src, caption) {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.querySelector('img').src = src;
  lb.querySelector('.lb-caption').textContent = caption || '';
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) lb.classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('click', e => {
  if (e.target.id === 'lightbox') closeLightbox();
  if (e.target.classList.contains('gallery-img')) {
    openLightbox(e.target.src, e.target.dataset.caption);
  }
});

/* ── Event Countdown ── */
function startCountdown(targetDateStr, elId) {
  const el = document.getElementById(elId);
  if (!el) return;
  function update() {
    const now  = new Date();
    const end  = new Date(targetDateStr);
    const diff = end - now;
    if (diff <= 0) { el.textContent = 'Event Started!'; return; }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    el.innerHTML = `
      <span class="cd-unit"><strong>${String(d).padStart(2,'0')}</strong><em>Days</em></span>
      <span class="cd-sep">:</span>
      <span class="cd-unit"><strong>${String(h).padStart(2,'0')}</strong><em>Hrs</em></span>
      <span class="cd-sep">:</span>
      <span class="cd-unit"><strong>${String(m).padStart(2,'0')}</strong><em>Min</em></span>
      <span class="cd-sep">:</span>
      <span class="cd-unit"><strong>${String(s).padStart(2,'0')}</strong><em>Sec</em></span>`;
  }
  update(); setInterval(update, 1000);
}
startCountdown('2025-12-15T09:00:00', 'countdown');

/* ── Font Size Accessibility ── */
function changeFontSize(dir) {
  const sizes = ['small','medium','large'];
  let current = document.body.dataset.fontSize || 'medium';
  let idx = sizes.indexOf(current);
  idx = Math.max(0, Math.min(sizes.length - 1, idx + dir));
  document.body.dataset.fontSize = sizes[idx];
  const map = { small: '14px', medium: '16px', large: '18px' };
  document.documentElement.style.fontSize = map[sizes[idx]];
}

/* ── Active Nav Highlight ── */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
  if (link.getAttribute('href') && link.getAttribute('href').includes(currentPage)) {
    link.classList.add('active');
  }
});
