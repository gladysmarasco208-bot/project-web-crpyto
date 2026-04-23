/* ============================================================
   CryptoHub — main.js
   Mobile menu, scroll-top, navbar shadow, scroll reveal,
   Fear & Greed fill, newsletter form.
   ============================================================ */
(() => {
  'use strict';

  // ── Hamburger / mobile menu ──────────────────────────────
  const hbg = document.getElementById('hbg');
  const mob = document.getElementById('mobMenu');
  if (hbg && mob) {
    hbg.addEventListener('click', () => {
      hbg.classList.toggle('open');
      mob.classList.toggle('open');
    });
    mob.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hbg.classList.remove('open');
        mob.classList.remove('open');
      });
    });
  }

  // ── Scroll-top button ────────────────────────────────────
  const stb = document.getElementById('stb');
  if (stb) {
    stb.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', () => {
      stb.classList.toggle('on', window.scrollY > 400);
    });
  }

  // ── Navbar shadow on scroll ──────────────────────────────
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.style.boxShadow = window.scrollY > 20
        ? '0 4px 28px rgba(0,0,0,.45)'
        : 'none';
    });
  }

  // ── Scroll reveal (IntersectionObserver) ─────────────────
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); });
  }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.rv, .rl, .rr').forEach(el => revealIO.observe(el));

  // ── Fear & Greed progress bar ────────────────────────────
  const fgFill = document.getElementById('fgFill');
  if (fgFill) {
    const fgIO = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        fgFill.classList.add('on');
        fgIO.disconnect();
      }
    }, { threshold: 0.5 });
    fgIO.observe(fgFill.closest('.card'));
  }

  // ── Newsletter form ──────────────────────────────────────
  const newsForm = document.querySelector('.news-form');
  if (newsForm) {
    newsForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = document.getElementById('subBtn');
      const inp = newsForm.querySelector('input');
      if (!btn) return;
      btn.textContent = '✅ Đã đăng ký!';
      btn.style.background = 'var(--g4)';
      btn.style.color = '#0A0A0F';
      if (inp) inp.value = '';
      setTimeout(() => {
        btn.textContent = 'Đăng ký ngay →';
        btn.style.background = '';
        btn.style.color = '';
      }, 3000);
    });
  }
})();
