// ============================================================
// NorthPeak Digital — vanilla JS
// Mobile nav toggle + client-side contact form validation
// ============================================================

(function () {
  'use strict';

  /* ---------- Mobile nav ---------- */
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu after tapping a link (mobile)
    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Contact form validation ---------- */
  const form = document.getElementById('contactForm');
  if (!form) return;

  const status = document.getElementById('formStatus');
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validators = {
    name: (v) => (v.trim().length >= 2 ? '' : 'Enter your full name.'),
    email: (v) => (EMAIL_RE.test(v.trim()) ? '' : 'Enter a valid email address.'),
    company: (v) => (v.trim().length >= 2 ? '' : 'Enter your company name.'),
    budget: (v) => (v ? '' : 'Choose a budget range.'),
    message: (v) => (v.trim().length >= 10 ? '' : 'Tell us a bit more (10+ characters).'),
  };

  function fieldWrap(input) {
    return input.closest('.field');
  }

  function showError(input, msg) {
    const wrap = fieldWrap(input);
    const errorEl = document.getElementById('err-' + input.name);
    if (wrap) wrap.classList.toggle('invalid', Boolean(msg));
    if (errorEl) errorEl.textContent = msg;
  }

  function validateField(input) {
    const validate = validators[input.name];
    if (!validate) return true;
    const msg = validate(input.value);
    showError(input, msg);
    return msg === '';
  }

  // Live validation as the user types/blurs
  Object.keys(validators).forEach((fieldName) => {
    const input = form.elements[fieldName];
    if (!input) return;
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      const wrap = fieldWrap(input);
      if (wrap && wrap.classList.contains('invalid')) validateField(input);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let allValid = true;
    Object.keys(validators).forEach((fieldName) => {
      const input = form.elements[fieldName];
      if (!input) return;
      if (!validateField(input)) allValid = false;
    });

    if (!allValid) {
      status.textContent = 'Please fix the highlighted fields.';
      status.classList.add('error');
      const firstInvalid = form.querySelector('.field.invalid input, .field.invalid select, .field.invalid textarea');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    status.classList.remove('error');
    status.textContent = 'Sending…';

    // No backend in this build — simulate a send so the flow can be judged end-to-end.
    setTimeout(() => {
      status.textContent = "Thanks — we'll reply within one business day.";
      form.reset();
      form.querySelectorAll('.field').forEach((f) => f.classList.remove('invalid'));
      form.querySelectorAll('.field-error').forEach((el) => (el.textContent = ''));
    }, 600);
  });
})();
