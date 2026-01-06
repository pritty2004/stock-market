async function loadHeader() {
  const root = document.getElementById('header');
  if (!root) return;
  let html = null;
  try { html = await fetch('header.html').then(r => r.text()); } catch {}
  if (html) {
    root.innerHTML = html;
  } else {
    root.innerHTML = '<header class="header"><nav class="nav"><a class="brand" href="index.html"><img src="logo.svg" alt="Sandip Mishra logo"><span>Sandip Mishra</span></a><button class="hamburger" aria-label="Toggle navigation" aria-expanded="false">☰</button><ul class="nav-links"><li><a class="active" href="index.html">Home</a></li><li><a href="about.html">About</a></li><li><a href="teach.html">What I Teach</a></li><li><a href="programs.html">Programs</a></li><li><a href="testimonials.html">Testimonials</a></li><li><a href="contact.html">Contact</a></li></ul></nav></header>';
  }
}

async function loadFooter() {
  const root = document.getElementById('footer');
  if (!root) return;
  let html = null;
  try { html = await fetch('footer.html').then(r => r.text()); } catch {}
  if (html) {
    root.innerHTML = html;
  } else {
    root.innerHTML = '<footer class="site-footer"><div class="container footer-bottom"><div id="year">© sandipmishra.com | All Rights Reserved.</div></div></footer>';
  }
}

function initNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const hamburger = nav.querySelector('.hamburger');
  const navLinks = nav.querySelectorAll('.nav-links a');
  const dropdownParents = nav.querySelectorAll('.has-dropdown');
  const dropdownToggles = nav.querySelectorAll('.dropdown-toggle');

  function toggleNav() {
    const isOpen = nav.classList.toggle('open');
    if (hamburger) hamburger.setAttribute('aria-expanded', String(isOpen));
  }

  function closeNavOnLink() {
    if (nav.classList.contains('open')) nav.classList.remove('open');
  }

  if (hamburger) hamburger.addEventListener('click', toggleNav);
  navLinks.forEach(a => a.addEventListener('click', closeNavOnLink));

  dropdownToggles.forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const parent = btn.closest('.has-dropdown');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      dropdownParents.forEach(p => p.classList.remove('open'));
      dropdownToggles.forEach(b => b.setAttribute('aria-expanded', 'false'));
      if (!expanded) {
        parent.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.has-dropdown')) {
      dropdownParents.forEach(p => p.classList.remove('open'));
      dropdownToggles.forEach(b => b.setAttribute('aria-expanded', 'false'));
    }
  });
}

function setActiveNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const links = Array.from(nav.querySelectorAll('.nav-links a'));
  const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  let activeLink = links.find(a => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    const file = href.split('#')[0];
    return file === current;
  });
  if (!activeLink && location.hash) {
    activeLink = links.find(a => (a.getAttribute('href') || '') === location.hash);
  }
  links.forEach(a => a.classList.remove('active'));
  nav.querySelectorAll('.dropdown-toggle').forEach(btn => btn.classList.remove('active'));
  if (activeLink) {
    activeLink.classList.add('active');
    const parent = activeLink.closest('.has-dropdown');
    if (parent) {
      const toggle = parent.querySelector('.dropdown-toggle');
      if (toggle) toggle.classList.add('active');
    }
  }
}

function initReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function initSlider() {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  let index = 0;
  let sliderTimer;
  function showSlide(i) { slides.forEach((s, idx) => s.classList.toggle('active', idx === i)); }
  function nextSlide() { index = (index + 1) % slides.length; showSlide(index); }
  function prevSlideFn() { index = (index - 1 + slides.length) % slides.length; showSlide(index); }
  function startAutoSlide() { stopAutoSlide(); sliderTimer = setInterval(nextSlide, 5000); }
  function stopAutoSlide() { if (sliderTimer) clearInterval(sliderTimer); }
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoSlide(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlideFn(); startAutoSlide(); });
  if (slides.length) { showSlide(index); startAutoSlide(); }
}

function initFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = `© ${new Date().getFullYear()} sandipmishra.com | All Rights Reserved.`;
}

function initForm() {
  const form = document.getElementById('contactForm');
  function setError(id, msg) {
    const el = document.querySelector(`.error[data-error-for="${id}"]`);
    if (el) el.textContent = msg || '';
  }
  function validateEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function validatePhone(v) { return /^[0-9\-\s\+]{7,}$/.test(v); }
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const message = document.getElementById('message').value.trim();
      if (!name) { setError('name', 'Please enter your name'); ok = false; } else setError('name');
      if (!email || !validateEmail(email)) { setError('email', 'Enter a valid email'); ok = false; } else setError('email');
      if (!phone || !validatePhone(phone)) { setError('phone', 'Enter a valid phone'); ok = false; } else setError('phone');
      if (!message) { setError('message', 'Please write a message'); ok = false; } else setError('message');
      if (ok) { form.reset(); alert('Thank you. Your message has been sent.'); }
    });
  }
}

function initFaq() {
  document.querySelectorAll('.faq-item .faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      document.querySelectorAll('.faq-q').forEach(b => b.setAttribute('aria-expanded', 'false'));
      if (!expanded) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  await loadHeader();
  await loadFooter();
  initNav();
  setActiveNav();
  initReveal();
  initSlider();
  initFooterYear();
  initForm();
  initFaq();
});
