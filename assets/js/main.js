/* ==========================================================================
   Platinum Fitness Club — Women Exclusive
   Small, dependency-free enhancements.
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header state ---------- */
  var header = document.querySelector('.header');
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile drawer ---------- */
  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.drawer');
  var lastFocus = null;

  function closeMenu() {
    document.body.classList.remove('menu-open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
    if (burger) burger.setAttribute('aria-label', 'Open menu');
    if (drawer) drawer.setAttribute('aria-hidden', 'true');
    if (lastFocus) lastFocus.focus();
  }
  function openMenu() {
    lastFocus = document.activeElement;
    document.body.classList.add('menu-open');
    if (burger) burger.setAttribute('aria-expanded', 'true');
    if (burger) burger.setAttribute('aria-label', 'Close menu');
    if (drawer) drawer.setAttribute('aria-hidden', 'false');
    var first = drawer && drawer.querySelector('a');
    if (first) first.focus();
  }
  if (burger) {
    burger.addEventListener('click', function () {
      if (document.body.classList.contains('menu-open')) closeMenu();
      else openMenu();
    });
  }
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) closeMenu();
  });

  /* ---------- Offer countdown (daily timer to 25 Dec 2026 IST) ---------- */
  (function () {
    var boxes = document.querySelectorAll('[data-countdown]');
    if (!boxes.length) return;
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function tick() {
      boxes.forEach(function (box) {
        var target = new Date(box.getAttribute('data-countdown')).getTime();
        var diff = target - Date.now();
        var els = {
          d: box.querySelector('[data-cd="d"]'),
          h: box.querySelector('[data-cd="h"]'),
          m: box.querySelector('[data-cd="m"]'),
          s: box.querySelector('[data-cd="s"]')
        };
        if (diff <= 0) {
          box.classList.add('is-ended');
          if (els.d) els.d.textContent = '0';
          if (els.h) els.h.textContent = '00';
          if (els.m) els.m.textContent = '00';
          if (els.s) els.s.textContent = '00';
          var lab = box.querySelector('.offer__countdown-label');
          if (lab) lab.textContent = 'Offer ended on 25th December';
          return;
        }
        var sec = Math.floor(diff / 1000);
        if (els.d) els.d.textContent = Math.floor(sec / 86400);
        if (els.h) els.h.textContent = pad(Math.floor(sec % 86400 / 3600));
        if (els.m) els.m.textContent = pad(Math.floor(sec % 3600 / 60));
        if (els.s) els.s.textContent = pad(sec % 60);
      });
    }
    tick();
    setInterval(tick, 1000);
  })();

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- Open / closed (IST) ---------- */
  function istParts() {
    var fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
    });
    var parts = fmt.formatToParts(new Date());
    var map = {};
    parts.forEach(function (p) { map[p.type] = p.value; });
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return {
      day: days[map.weekday],
      minutes: parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10)
    };
  }
  function toMinutes(str) {
    var bits = str.split(':');
    return parseInt(bits[0], 10) * 60 + parseInt(bits[1], 10);
  }
  function label(str) {
    var bits = str.split(':');
    var h = parseInt(bits[0], 10);
    var m = bits[1];
    var suffix = h >= 12 ? 'pm' : 'am';
    var hh = h % 12; if (hh === 0) hh = 12;
    return hh + (m === '00' ? '' : ':' + m) + ' ' + suffix;
  }

  function updateOpenState() {
    var now = istParts();
    document.querySelectorAll('[data-hours]').forEach(function (el) {
      var open = el.getAttribute('data-open');
      var close = el.getAttribute('data-close');
      var days = (el.getAttribute('data-days') || '1,2,3,4,5,6').split(',').map(Number);
      var isOpen = days.indexOf(now.day) > -1 &&
        now.minutes >= toMinutes(open) && now.minutes < toMinutes(close);
      var text = isOpen
        ? 'Open now · closes ' + label(close)
        : 'Closed now · opens ' + label(open);
      el.textContent = text;
      el.classList.toggle('is-open', isOpen);
    });

    /* Highlight today's row in opening-hours tables */
    document.querySelectorAll('.hours-table').forEach(function (table) {
      var rows = table.querySelectorAll('tbody tr');
      rows.forEach(function (row, i) {
        row.classList.toggle('is-today', i === (now.day === 0 ? 6 : now.day - 1));
      });
    });
  }
  updateOpenState();
  window.setInterval(updateOpenState, 60000);

  /* ---------- Current year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Saidabad offer countdown (resets at midnight IST) ---------- */
  function updateCountdown() {
    var now = new Date();
    var fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata', hour12: false,
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
    var parts = fmt.formatToParts(now);
    var get = function (type) {
      var found = parts.find(function (p) { return p.type === type; });
      return found ? found.value : '0';
    };
    var hour = parseInt(get('hour'), 10) % 24;
    var minute = parseInt(get('minute'), 10);
    var second = parseInt(get('second'), 10);

    var secsSinceMidnight = hour * 3600 + minute * 60 + second;
    var diff = (86400 - secsSinceMidnight) * 1000;

    var days = Math.floor(diff / 86400000);
    var hours = Math.floor((diff / 3600000) % 24);
    var mins = Math.floor((diff / 60000) % 60);
    var secs = Math.floor((diff / 1000) % 60);

    var daysEl = document.getElementById('offer-days');
    var hoursEl = document.getElementById('offer-hours');
    var minsEl = document.getElementById('offer-mins');
    var secsEl = document.getElementById('offer-secs');

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(mins).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(secs).padStart(2, '0');
  }
  if (document.getElementById('offer-days')) {
    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }

  /* ---------- Scroll progress ---------- */
  var progress = document.createElement('div');
  progress.className = 'scroll-progress';
  document.body.prepend(progress);
  var updateProgress = function () {
    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0) + '%';
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  /* ---------- Gallery: gentle scroll parallax + lightbox ---------- */
  var galleryImgs = Array.prototype.slice.call(document.querySelectorAll('.gallery__img,.story__photo,.studio__photo,.experience__photo'));
  if (galleryImgs.length && !reduceMotion) {
    var galleryRaf = null;
    var moveGallery = function () {
      var vh = window.innerHeight;
      galleryImgs.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var p = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.objectPosition = '50% ' + Math.max(38, Math.min(62, 50 - p * 9)) + '%';
      });
      galleryRaf = null;
    };
    window.addEventListener('scroll', function () {
      if (galleryRaf) return;
      galleryRaf = window.requestAnimationFrame(moveGallery);
    }, { passive: true });
    moveGallery();
  }

  var lightbox = null;
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.remove();
    lightbox = null;
    document.body.classList.remove('overlay-open');
    document.removeEventListener('keydown', onLightboxKey);
  }
  function onLightboxKey(e) { if (e.key === 'Escape') closeLightbox(); }

  document.querySelectorAll('.gallery__item').forEach(function (item) {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', 'View photograph full size');
    var open = function () {
      var src = item.querySelector('.gallery__img');
      if (!src) return;
      var bg = src.style.backgroundImage;
      lightbox = document.createElement('div');
      lightbox.className = 'lightbox';
      lightbox.innerHTML = '<button class="lightbox__close" type="button" aria-label="Close photograph">&times;</button><div class="lightbox__img" style="' + bg + '"></div>';
      document.body.appendChild(lightbox);
      document.body.classList.add('overlay-open');
      lightbox.addEventListener('click', closeLightbox);
      lightbox.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
      document.addEventListener('keydown', onLightboxKey);
      lightbox.querySelector('.lightbox__close').focus();
    };
    item.addEventListener('click', open);
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });

  /* ---------- WhatsApp enquiry popup ---------- */
  var enquiry = document.getElementById('enquiry');
  var enquiryForm = document.getElementById('enquiry-form');
  var lastEnquiryFocus = null;

  function openEnquiry() {
    if (!enquiry) return;
    lastEnquiryFocus = document.activeElement;
    var branch = (document.body.getAttribute('data-page') || '').toLowerCase();
    var select = enquiryForm && enquiryForm.querySelector('select[name="branch"]');
    if (select && ['malakpet', 'attapur', 'saidabad'].indexOf(branch) > -1) select.value = branch;
    enquiry.classList.add('is-open');
    enquiry.setAttribute('aria-hidden', 'false');
    document.body.classList.add('overlay-open');
    var first = enquiryForm && enquiryForm.querySelector('input[name="name"]');
    if (first) first.focus();
  }

  function closeEnquiry() {
    if (!enquiry || !enquiry.classList.contains('is-open')) return;
    enquiry.classList.remove('is-open');
    enquiry.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('overlay-open');
    if (lastEnquiryFocus && lastEnquiryFocus.focus) lastEnquiryFocus.focus();
  }

  document.querySelectorAll('.js-enquire, [data-enquiry-open]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openEnquiry();
    });
  });

  /* Lead click tracking -> GTM dataLayer (tel + WhatsApp taps, all branches) */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"], a[href*="wa.me"]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: href.indexOf('tel:') === 0 ? 'tel_click' : 'whatsapp_click',
      link_url: href,
      page_branch: (document.body.getAttribute('data-page') || 'home').toLowerCase()
    });
  });
  if (enquiry) {
    enquiry.querySelectorAll('[data-enquiry-close]').forEach(function (el) {
      el.addEventListener('click', closeEnquiry);
    });
  }

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(enquiryForm);
      var name = String(data.get('name') || '').trim();
      var branch = String(data.get('branch') || '').trim();
      var interest = String(data.get('interest') || '').trim();
      var message = String(data.get('message') || '').trim();
      var text =
        'Hi Platinum Fitness Club, I would like to enquire.\n' +
        'Name: ' + name + '\n' +
        'Studio: ' + branch + '\n' +
        'Interested in: ' + interest +
        (message ? '\nMessage: ' + message : '');
      var url = 'https://wa.me/919849340257?text=' + encodeURIComponent(text);
      var fallback = document.getElementById('enquiry-fallback');
      if (fallback) fallback.href = url;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'enquiry_submit', branch: branch, interest: interest, page_branch: (document.body.getAttribute('data-page') || 'home').toLowerCase() });
      window.open(url, '_blank', 'noopener');
      closeEnquiry();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeEnquiry(); closeLightbox(); }
    /* Simple Tab trap while the enquiry dialog is open */
    if (e.key === 'Tab' && enquiry && enquiry.classList.contains('is-open')) {
      var focusables = Array.prototype.slice.call(enquiry.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var firstEl = focusables[0], lastEl = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
    }
  });

  /* Google Ads conversion tracking: create a 'WhatsApp enquiry' conversion action in Google Ads
     and paste its real send_to label here before re-enabling. The placeholder stub was
     removed 2026-12-09 (Claude SEO audit) — it never fired. */

  /* ---------- 3D tilt cards + cursor glow (desktop fine-pointer only) ---------- */
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('[data-tilt]').forEach(function (el) {
      var max = parseFloat(el.getAttribute('data-tilt')) || 6;
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.classList.add('tilt-active');
        el.style.setProperty('--mx', (px * 100) + '%');
        el.style.setProperty('--my', (py * 100) + '%');
        el.style.transform = 'perspective(900px) rotateX(' + ((0.5 - py) * max).toFixed(2) + 'deg) rotateY(' + ((px - 0.5) * max).toFixed(2) + 'deg) translateY(-4px)';
      });
      el.addEventListener('mouseleave', function () { el.classList.remove('tilt-active'); el.style.transform = ''; });
    });
    var glow = document.createElement('div');
    glow.className = 'glow-cursor';
    glow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(glow);
    var gx = window.innerWidth / 2, gy = window.innerHeight / 2, gtx = gx, gty = gy;
    document.addEventListener('mousemove', function (e) { gtx = e.clientX; gty = e.clientY; });
    (function glowLoop() {
      gx += (gtx - gx) * 0.12; gy += (gty - gy) * 0.12;
      glow.style.transform = 'translate(' + (gx - 210) + 'px,' + (gy - 210) + 'px)';
      window.requestAnimationFrame(glowLoop);
    })();
  }

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    var runCounter = function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
      var suf = el.getAttribute('data-suffix') || '';
      var fmt = function (v) { return v.toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf; };
      if (reduceMotion || !('IntersectionObserver' in window)) { el.textContent = fmt(target); return; }
      var start = null;
      var step = function (ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / 1200);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(target * eased);
        if (p < 1) window.requestAnimationFrame(step); else el.textContent = fmt(target);
      };
      window.requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { runCounter(en.target); cio.unobserve(en.target); } });
      }, { threshold: 0.4 });
      counters.forEach(function (el) { cio.observe(el); });
    } else { counters.forEach(runCounter); }
  }

  /* ---------- Back to top ---------- */
  var toTop = document.querySelector('.to-top');
  if (toTop) {
    var toggleTop = function () { toTop.classList.toggle('is-visible', window.scrollY > 700); };
    window.addEventListener('scroll', toggleTop, { passive: true });
    toggleTop();
    toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });
  }

  /* ---------- Opening scene ---------- */
  var opening = document.getElementById('opening');
  if (opening) {
    var seenOpening = false;
    try { seenOpening = window.sessionStorage.getItem('pf-opening') === '1'; } catch (err) {}
    var isSmall = window.matchMedia && window.matchMedia('(max-width: 900px)').matches;
    if (seenOpening || isSmall) {
      opening.remove();
    } else {
      var finishOpening = function () {
        if (!opening || opening.classList.contains('is-done')) return;
        opening.classList.add('is-done');
        try { window.sessionStorage.setItem('pf-opening', '1'); } catch (err) {}
        window.setTimeout(function () { if (opening && opening.remove) opening.remove(); }, 450);
      };
      var skipOpening = opening.querySelector('.opening__skip');
      if (skipOpening) skipOpening.addEventListener('click', finishOpening);
      opening.addEventListener('click', function (e) {
        if (e.target === opening) finishOpening();
      });
      window.setTimeout(finishOpening, reduceMotion ? 200 : 900);
    }
  }
})();
