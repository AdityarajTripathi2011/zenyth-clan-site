/* ZENYTH — small helpers only. No dependencies. */

(function () {
  'use strict';

  /* ---------- Sticky header state ---------- */
  var header = document.getElementById('site-header');

  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Emblem fallback ----------
     If assets/zenyth-logo.png is missing, show the CSS stand-in instead of a broken image. */
  var heroLogo = document.querySelector('.hero-logo-img');
  if (heroLogo) {
    var markMissing = function () { document.documentElement.classList.add('no-logo'); };
    if (heroLogo.complete && heroLogo.naturalWidth === 0) markMissing();
    heroLogo.addEventListener('error', markMissing);
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById('nav-toggle');
  var menu = document.getElementById('site-menu');

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.classList.toggle('is-open', open);
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    for (var i = 0; i < revealItems.length; i++) {
      revealItems[i].classList.add('is-visible');
    }
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    for (var j = 0; j < revealItems.length; j++) {
      observer.observe(revealItems[j]);
    }
  }

  /* ---------- Tryout form: client-side only ---------- */
  var form = document.getElementById('tryout-form');
  var status = document.getElementById('form-status');

  if (!form) return;

  var rules = {
    'roblox-user': {
      test: function (value) { return /^[A-Za-z0-9_]{3,20}$/.test(value); },
      message: 'Use your Roblox username only: 3–20 letters, numbers or underscores.'
    },
    'discord-user': {
      test: function (value) { return value.length >= 2 && value.length <= 40; },
      message: 'Add your Discord username so we can find you.'
    },
    'primary-role': {
      test: function (value) { return value !== ''; },
      message: 'Pick the role you want to trial for.'
    },
    'experience': {
      test: function (value) { return value.trim().length >= 15; },
      message: 'Write at least one full sentence about your experience.'
    }
  };

  function fieldError(input) {
    return document.getElementById(input.id + '-error');
  }

  function validateField(input) {
    var rule = rules[input.id];
    if (!rule) return true;

    var ok = rule.test(input.value);
    var error = fieldError(input);

    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    input.classList.toggle('has-error', !ok);

    if (error) {
      error.textContent = ok ? '' : rule.message;
      error.hidden = ok;
    }
    return ok;
  }

  var inputs = form.querySelectorAll('input, select, textarea');

  Array.prototype.forEach.call(inputs, function (input) {
    input.addEventListener('blur', function () { validateField(input); });
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') validateField(input);
    });
    input.addEventListener('change', function () {
      if (input.getAttribute('aria-invalid') === 'true') validateField(input);
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var firstBad = null;

    Array.prototype.forEach.call(inputs, function (input) {
      var ok = validateField(input);
      if (!ok && !firstBad) firstBad = input;
    });

    if (firstBad) {
      status.textContent = 'Check the fields marked below, then submit again.';
      status.className = 'form-status is-error';
      firstBad.focus();
      return;
    }

    /* TODO: replace this block with a real submission.
       Example: fetch('https://your-endpoint.example/api/tryouts', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify(Object.fromEntries(new FormData(form)))
       })
       Keep the success text below for the user, and only show it on a 2xx response. */

    status.textContent = 'Application noted. Join the ZENYTH Discord to finish your tryout and book a trial match.';
    status.className = 'form-status is-success';

    form.reset();
    Array.prototype.forEach.call(inputs, function (input) {
      input.removeAttribute('aria-invalid');
      input.classList.remove('has-error');
      var error = fieldError(input);
      if (error) {
        error.textContent = '';
        error.hidden = true;
      }
    });
  });
})();
