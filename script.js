/* ═══════════════════════════════════════════════════════════
   Nallabothula Naveen Babu — portfolio interactions
   Modules: config, theme, nav, progress, scroll-spy, typed,
            counters, reveal. Every module fails safe.
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ══════════════════════════════════════════════════════════
     CONFIG — change these two values and the whole site updates.
     ══════════════════════════════════════════════════════════ */
  const CONFIG = {
    githubUsername: 'Naveen04050722',
    // Optional: set a specific repo for the notes link, e.g. 'hacking-notes'
    githubRepo: ''
  };

  /* Apply GitHub username everywhere it appears */
  function syncGithubLinks() {
    const user = CONFIG.githubUsername;
    if (!user || user === 'GITHUB_USERNAME') return; // leave placeholders intact

    document.querySelectorAll('a[href*="GITHUB_USERNAME"]').forEach(function (a) {
      const isRepoLink = CONFIG.githubRepo && a.dataset.repo === 'true';
      a.href = isRepoLink
        ? 'https://github.com/' + user + '/' + CONFIG.githubRepo
        : 'https://github.com/' + user;
      a.textContent = a.textContent.replace(/GITHUB_USERNAME(\/[^\s]*)?/g, user + (isRepoLink ? '/' + CONFIG.githubRepo : ''));
    });
  }
  syncGithubLinks();

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ───────── Theme ───────── */
  var THEME_KEY = 'nn-theme';
  var themeBtn = document.getElementById('themeToggle');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeBtn) {
      var label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
      themeBtn.setAttribute('aria-label', label);
      themeBtn.setAttribute('title', label);
    }
  }

  function storedTheme() { try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; } }

  applyTheme(storedTheme() || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* storage blocked */ }
    });
  }

  /* ───────── Mobile nav ───────── */
  var menuToggle = document.getElementById('menuToggle');
  var navLinks = document.getElementById('navLinks');

  function closeNav() {
    if (!navLinks || !menuToggle) return;
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
    document.addEventListener('click', function (e) {
      if (!navLinks.classList.contains('open')) return;
      if (navLinks.contains(e.target) || menuToggle.contains(e.target)) return;
      closeNav();
    });
  }

  /* ───────── Progress bar ───────── */
  var progressBar = document.getElementById('progressBar');
  function updateProgress() {
    if (!progressBar) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    progressBar.style.width = (max > 0 ? (doc.scrollTop / max) * 100 : 0).toFixed(2) + '%';
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { updateProgress(); ticking = false; });
  }, { passive: true });
  updateProgress();

  /* ───────── Scroll-spy ───────── */
  var sections = [].slice.call(document.querySelectorAll('main section[id]'));
  var anchors = [].slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));

  if ('IntersectionObserver' in window && sections.length && anchors.length) {
    var byId = {};
    anchors.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        anchors.forEach(function (a) { a.classList.remove('active'); });
        var link = byId[entry.target.id];
        if (link) link.classList.add('active');
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });

    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ───────── Typed headline ───────── */
  var typedEl = document.getElementById('typed');
  var phrases = [
    'SOC Analyst L1',
    'SIEM · Splunk · Wazuh',
    'Vulnerability Assessment & VAPT',
    'Threat detection & incident response',
    'CTF player · 25 machines rooted'
  ];

  if (typedEl) {
    if (reduceMotion) {
      typedEl.textContent = phrases[0];
    } else {
      var pi = 0, ci = 0, deleting = false;

      (function tick() {
        var phrase = phrases[pi];
        typedEl.textContent = phrase.slice(0, ci);

        var delay = deleting ? 28 : 62;

        if (!deleting && ci === phrase.length) {
          delay = 1900; deleting = true;
        } else if (deleting && ci === 0) {
          deleting = false;
          pi = (pi + 1) % phrases.length;
          delay = 260;
        }

        ci += deleting ? -1 : 1;
        setTimeout(tick, delay);
      })();
    }
  }

  /* ───────── Counters + meters ───────── */
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) return;

    if (reduceMotion) { el.textContent = String(target); return; }

    var start = performance.now();
    var dur = 1100;

    function step(now) {
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = String(target);
    }
    requestAnimationFrame(step);
  }

  var counters = document.querySelectorAll('[data-count]');

  if ('IntersectionObserver' in window && counters.length) {
    var cObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        animateCount(e.target);
        obs.unobserve(e.target);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cObs.observe(c); });
  } else {
    counters.forEach(animateCount);
  }

  /* ───────── Reveal on scroll ───────── */
  var revealTargets = document.querySelectorAll(
    '.section-head, .about-grid, .skill-card, .timeline-item, .project-card, ' +
    '.note-card, .cred, .role-card, .education-card, .contact-card, .repo-strip, .ctf-board'
  );

  if ('IntersectionObserver' in window && !reduceMotion) {
    var rObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-visible');
        obs.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

    revealTargets.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (Math.min(i % 6, 5) * 55) + 'ms';
      rObs.observe(el);
    });
  }

  /* ───────── Footer year ───────── */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
