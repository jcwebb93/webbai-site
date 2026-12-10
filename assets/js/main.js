/* Webb AI — site behaviour. Vanilla JS, no dependencies. */
(function () {
  'use strict';

  /* ---- Mobile menu (same behaviour as the reference site) ---- */
  var btn = document.getElementById('mobile-menu-btn');
  var menu = document.getElementById('mobile-menu');

  if (btn && menu) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target) && !btn.contains(e.target)) {
        menu.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        menu.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 768) {
        menu.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---- Current year in the footer ---- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  var params = new URLSearchParams(window.location.search);

  /* ---- Preselect the enquiry type from ?enquiry=... ---- */
  var enquiry = params.get('enquiry');
  var enquirySelect = document.getElementById('enquiry');
  if (enquiry && enquirySelect) {
    var known = Array.prototype.slice.call(enquirySelect.options).some(function (o) {
      return o.value === enquiry;
    });
    if (known) enquirySelect.value = enquiry;
  }

  /* ---- Pricing: highlight the card most recently clicked into ----
     The highlight and the filled Enquire button follow the visitor's last
     click (or keyboard focus) on a card. The choice is kept in
     sessionStorage, so it survives moving around the site in the same tab
     and is gone when the tab closes. It never leaves the browser. */
  var priceCards = Array.prototype.slice.call(document.querySelectorAll('.price-card[data-plan]'));
  if (priceCards.length) {
    var planKey = 'webbai:pricing-card';

    var highlight = function (card) {
      priceCards.forEach(function (c) {
        var on = c === card;
        c.classList.toggle('featured', on);
        var cta = c.querySelector('.btn');
        if (cta) {
          cta.classList.toggle('btn-primary', on);
          cta.classList.toggle('btn-secondary', !on);
        }
      });
    };

    priceCards.forEach(function (card) {
      var pick = function () {
        highlight(card);
        try { sessionStorage.setItem(planKey, card.getAttribute('data-plan')); } catch (e) {}
      };
      card.addEventListener('click', pick);
      card.addEventListener('focusin', pick);
    });

    var savedPlan = null;
    try { savedPlan = sessionStorage.getItem(planKey); } catch (e) {}
    var savedCard = priceCards.filter(function (c) { return c.getAttribute('data-plan') === savedPlan; })[0];
    if (savedCard) highlight(savedCard);
  }

  /* ---- Contact form validation ---- */
  var form = document.getElementById('contactForm');
  if (form) {
    var setError = function (field, message) {
      var wrap = field.closest('.field');
      if (!wrap) return;
      wrap.classList.toggle('invalid', !!message);
      var box = wrap.querySelector('.error');
      if (box && message) box.textContent = message;
    };

    form.addEventListener('submit', function (e) {
      var problems = 0;

      Array.prototype.forEach.call(form.querySelectorAll('[required]'), function (field) {
        var value = (field.value || '').trim();
        var message = '';

        if (field.type === 'checkbox') {
          if (!field.checked) message = 'Please tick this box so we can reply.';
        } else if (!value) {
          message = 'This field is required.';
        } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
          message = 'Please enter a valid email address.';
        }

        if (message) { problems++; setError(field, message); }
        else setError(field, '');
      });

      if (problems) {
        e.preventDefault();
        var first = form.querySelector('.field.invalid input, .field.invalid textarea, .field.invalid select');
        if (first) first.focus();
      }
    });

    form.addEventListener('input', function (e) {
      var wrap = e.target.closest && e.target.closest('.field.invalid');
      if (wrap) wrap.classList.remove('invalid');
    });
  }

  /* ---- Outcome banner after the PHP form round-trip ---- */
  var sent = params.get('sent');
  var statusBox = document.getElementById('formStatus');
  if (sent && statusBox) {
    if (sent === '1') {
      statusBox.className = 'form-status ok';
      statusBox.textContent = 'Thanks — your message is on its way. We usually reply within one working day.';
    } else {
      statusBox.className = 'form-status err';
      statusBox.textContent = 'Sorry, something went wrong sending that. Please email jack@webbai.co.uk directly.';
    }
    statusBox.setAttribute('role', 'status');
  }
})();
