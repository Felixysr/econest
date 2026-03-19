/* ============================================================
   ECO NEST FARM HOUSE – script.js (Premium Redesign v2)
   ============================================================ */

// ---- NAVBAR ----
const navbar = document.getElementById('navbar');
const navBurger = document.getElementById('navBurger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  updateActiveLink();
});

navBurger?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 140) current = s.id;
  });
  navLinks?.querySelectorAll('.nav-link').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

// ---- SCROLL REVEAL ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    // Stagger siblings
    const siblings = [...(entry.target.parentElement?.querySelectorAll('.reveal') || [])];
    const idx = siblings.indexOf(entry.target);
    setTimeout(() => entry.target.classList.add('visible'), idx * 90);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ---- ANIMATED COUNTERS ----
function countUp(el) {
  const target = +el.dataset.count;
  const dur = 1800;
  const step = target / (dur / 16);
  let cur = 0;
  const t = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.textContent = Math.floor(cur);
    if (cur >= target) clearInterval(t);
  }, 16);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.stat-num').forEach(countUp);
      statsObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.stats');
if (statsEl) statsObserver.observe(statsEl);

// ---- FLOATING CARDS MICRO PARALLAX ----
const heroSection = document.querySelector('.hero');
const floatCards = document.querySelectorAll('.hero-card-float');
heroSection?.addEventListener('mousemove', e => {
  const bx = heroSection.getBoundingClientRect();
  const mx = (e.clientX - bx.left) / bx.width - 0.5;
  const my = (e.clientY - bx.top) / bx.height - 0.5;
  floatCards.forEach((c, i) => {
    const d = (i + 1) * 5;
    c.style.transform = `translateY(${my * d}px) translateX(${mx * d}px)`;
  });
});
heroSection?.addEventListener('mouseleave', () => {
  floatCards.forEach(c => c.style.transform = '');
});

// ---- 3D CARD TILT (Farm cards) ----
document.querySelectorAll('.farm-card, .farm-featured').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 3}deg) rotateX(${-y * 3}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ---- CONTACT FORM ----
const form = document.getElementById('contactForm');
const formOk = document.getElementById('formOk');
const submitBtn = document.getElementById('submitBtn');

form?.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) { alert('Please fill all fields.'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { alert('Enter a valid email.'); return; }

  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    form.reset();
    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    submitBtn.disabled = false;
    formOk.style.display = 'flex';
    setTimeout(() => { formOk.style.display = 'none'; }, 5000);
  }, 1200);
});

// ---- GALLERY LIGHTBOX (simple) ----
const galItems = document.querySelectorAll('.gal-item');
galItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const label = item.querySelector('.gal-label')?.textContent || '';
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:9999;
      display:flex;flex-direction:column;align-items:center;justify-content:center;
      cursor:pointer;padding:20px;
    `;
    overlay.innerHTML = `
      <img src="${img.src}" alt="${img.alt}" style="max-width:90%;max-height:85vh;border-radius:12px;box-shadow:0 24px 80px rgba(0,0,0,0.6);" />
      <p style="color:rgba(255,255,255,0.7);font-family:'Space Grotesk',sans-serif;font-size:0.9rem;margin-top:16px;">${label}</p>
      <button style="position:absolute;top:20px;right:28px;background:none;border:none;color:white;font-size:2rem;cursor:pointer;opacity:0.7;" onclick="this.parentElement.remove()">✕</button>
    `;
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
    document.body.appendChild(overlay);
  });
});
