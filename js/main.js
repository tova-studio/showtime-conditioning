// Showtime Conditioning: small, dependency-free scripts.
// 1 nav (solid on scroll, mobile menu)  2 reveal on scroll  3 enquiry form (FormSubmit)  4 videos  5 footer year
(() => {
  'use strict';
  document.documentElement.classList.add('js');

  // 1. Nav
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('menu');
  const solid = () => nav.classList.toggle('is-solid', window.scrollY > 40);
  solid();
  window.addEventListener('scroll', solid, { passive: true });

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    if (open) nav.classList.add('is-solid'); else solid();
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  // The logo in the header takes you back to the top of the page (the header itself is fixed, so #top alone would not scroll)
  document.querySelector('.brand').addEventListener('click', (e) => {
    if (!(e.currentTarget.getAttribute('href') || '').startsWith('#')) return; // on an article page the logo goes to the home page
    e.preventDefault();
    setMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); toggle.focus(); } });

  // 2. Reveal on scroll (everything is shown at once without IntersectionObserver or with reduced motion)
  const items = document.querySelectorAll('.reveal');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || still) {
    items.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
        el.style.transitionDelay = Math.min(siblings.indexOf(el), 5) * 80 + 'ms';
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  }

  // 3. Enquiry form: sent to Jackson's email through FormSubmit without leaving the page
  // (only the home page has the form: article pages skip this part)
  const form = document.querySelector('.form');
  if (form) {
  const status = form.querySelector('.form__status');
  const say = (text, kind) => { status.textContent = text; status.className = 'form__status ' + (kind || ''); };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.elements.name, email = form.elements.email;
    let bad = null;
    [name, email].forEach((f) => f.removeAttribute('aria-invalid'));
    if (!name.value.trim()) bad = name;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) bad = email;
    if (bad) { bad.setAttribute('aria-invalid', 'true'); bad.focus(); say(bad === name ? 'Please add your name.' : 'Please add a valid email address.', 'err'); return; }

    const button = form.querySelector('button');
    button.disabled = true; say('Sending...');
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || String(data.success) === 'false') throw new Error(String(r.status));
      form.reset();
      say('Thanks! Your enquiry has been sent. Jackson will be in touch soon.', 'ok');
    } catch {
      say('Sorry, that did not send. Please try again, or message us on Instagram.', 'err');
    } finally {
      button.disabled = false;
    }
  });
  }

  // 4. Videos: play muted and looping only while on screen; stay still with reduced motion; a pause button on each
  document.querySelectorAll('.duo__video').forEach((box) => {
    const video = box.querySelector('video');
    const vbtn = box.querySelector('.video__toggle');
    if (!video || !vbtn) return;
    let userPaused = still;
    const show = () => { vbtn.classList.toggle('is-paused', video.paused); vbtn.setAttribute('aria-label', video.paused ? 'Play video' : 'Pause video'); };
    vbtn.hidden = false; show();
    video.addEventListener('play', show); video.addEventListener('pause', show);
    vbtn.addEventListener('click', () => { if (video.paused) { userPaused = false; video.play().catch(() => {}); } else { userPaused = true; video.pause(); } });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => {
        if (en.isIntersecting && !userPaused) video.play().catch(() => {});
        else if (!en.isIntersecting) video.pause();
      }, { threshold: 0.35 }).observe(video);
    }
  });

  // 5. Footer year
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
})();

/* Hero finish: the title turns pearl as the emblem starts to rise; the Start your journey button turns gold
   only once the emblem has gone and the title has settled in place (both straight away when the emblem is hidden) */
(function () {
  var t = document.querySelector('.hero__title'), h = document.querySelector('.hero'), m = document.querySelector('.hero__mark');
  if (!t) return;
  var pearl = function () { t.classList.add('pearl'); if (h) h.classList.add('is-pearl'); };
  var gold = function () { pearl(); document.documentElement.classList.add('hero-done'); };
  var hidden = !m || getComputedStyle(m).display === 'none';
  if (hidden) return gold();
  m.addEventListener('animationstart', function (e) { if (e.animationName === 'mark-out') pearl(); });
  m.addEventListener('animationend', function (e) { if (e.animationName === 'mark-out') setTimeout(gold, 250); });
  setTimeout(gold, 8000); /* safety net if the intro never runs */
})();
