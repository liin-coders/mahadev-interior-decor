/* ==========================================================================
   MAHADEV INTERIOR DECORATOR — Appointment & Contact Forms (WhatsApp Flow)
   ========================================================================== */
(function () {
  'use strict';

  const WA_NUMBER = '918899593125';

  function validatePhone(val) {
    const digits = (val || '').replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 13;
  }

  function validateEmail(val) {
    if (!val) return true; // optional if not required
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  }

  function clearErrors(form) {
    form.querySelectorAll('.form-control').forEach((c) => c.classList.remove('is-invalid'));
    form.querySelectorAll('.form-error').forEach((e) => { e.textContent = ''; });
  }

  function setError(form, id, msg) {
    const input = form.querySelector(`#${id}`);
    const err = form.querySelector(`#${id}-error`);
    if (input) input.classList.add('is-invalid');
    if (err) err.textContent = msg;
  }

  /* ------------------------------------------------------------------------
     1. Appointment Form
     ------------------------------------------------------------------------ */
  const apptForm = document.querySelector('#appointment-form');
  if (apptForm) {
    // Set min date to today
    const dateInput = apptForm.querySelector('#appt-date');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.setAttribute('min', today);
    }

    apptForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearErrors(apptForm);

      const lang = (window.MahadevLang && window.MahadevLang.getLang()) || 'en';
      const name = apptForm.querySelector('#appt-name').value.trim();
      const phone = apptForm.querySelector('#appt-phone').value.trim();
      const email = apptForm.querySelector('#appt-email').value.trim();
      const date = apptForm.querySelector('#appt-date').value.trim();
      const time = apptForm.querySelector('#appt-time').value;
      const propType = apptForm.querySelector('#appt-property').value;
      const service = apptForm.querySelector('#appt-service').value;
      const location = apptForm.querySelector('#appt-location').value.trim();
      const budget = apptForm.querySelector('#appt-budget').value;
      const message = apptForm.querySelector('#appt-message').value.trim();

      let valid = true;
      if (name.length < 2) {
        setError(apptForm, 'appt-name', lang === 'hi' ? 'कृपया अपना पूरा नाम दर्ज करें।' : 'Please enter your full name.');
        valid = false;
      }
      if (!validatePhone(phone)) {
        setError(apptForm, 'appt-phone', lang === 'hi' ? 'कृपया मान्य 10 अंकों का मोबाइल नंबर दर्ज करें।' : 'Please enter a valid 10-digit mobile number.');
        valid = false;
      }
      if (email && !validateEmail(email)) {
        setError(apptForm, 'appt-email', lang === 'hi' ? 'कृपया मान्य ईमेल पता दर्ज करें।' : 'Please enter a valid email address.');
        valid = false;
      }
      if (!date) {
        setError(apptForm, 'appt-date', lang === 'hi' ? 'कृपया पसंदीदा तारीख चुनें।' : 'Please choose a preferred date.');
        valid = false;
      }
      if (!time) {
        setError(apptForm, 'appt-time', lang === 'hi' ? 'कृपया पसंदीदा समय चुनें।' : 'Please choose a preferred time slot.');
        valid = false;
      }
      if (!propType) {
        setError(apptForm, 'appt-property', lang === 'hi' ? 'कृपया प्रॉपर्टी का प्रकार चुनें।' : 'Please select a property type.');
        valid = false;
      }
      if (!service) {
        setError(apptForm, 'appt-service', lang === 'hi' ? 'कृपया आवश्यक सेवा चुनें।' : 'Please select a service.');
        valid = false;
      }
      if (location.length < 2) {
        setError(apptForm, 'appt-location', lang === 'hi' ? 'कृपया अपना स्थान या क्षेत्र दर्ज करें।' : 'Please enter your location or area.');
        valid = false;
      }

      if (!valid) {
        const firstErr = apptForm.querySelector('.is-invalid');
        if (firstErr) firstErr.focus();
        return;
      }

      const lines = [
        'Hello Mahadev Interior Decorator,',
        'I would like to request an interior design appointment (preference slot):',
        '',
        `*Full Name:* ${name}`,
        `*Mobile:* ${phone}`,
        email ? `*Email:* ${email}` : null,
        `*Preferred Date:* ${date}`,
        `*Preferred Time:* ${time}`,
        `*Property Type:* ${propType}`,
        `*Service Required:* ${service}`,
        `*Location:* ${location}`,
        budget ? `*Approximate Budget:* ${budget}` : null,
        message ? `*Additional Details:* ${message}` : null,
        '',
        'Please review and confirm availability.'
      ].filter((line) => line !== null);

      const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      const statusBox = document.querySelector('#appt-status');
      const waLink = document.querySelector('#appt-wa-link');
      if (waLink) waLink.href = waUrl;
      if (statusBox) {
        statusBox.classList.add('is-visible');
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Contact Form
     ------------------------------------------------------------------------ */
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearErrors(contactForm);

      const lang = (window.MahadevLang && window.MahadevLang.getLang()) || 'en';
      const name = contactForm.querySelector('#contact-name').value.trim();
      const phone = contactForm.querySelector('#contact-phone').value.trim();
      const email = contactForm.querySelector('#contact-email').value.trim();
      const service = contactForm.querySelector('#contact-service').value;
      const message = contactForm.querySelector('#contact-message').value.trim();

      let valid = true;
      if (name.length < 2) {
        setError(contactForm, 'contact-name', lang === 'hi' ? 'कृपया अपना नाम दर्ज करें।' : 'Please enter your full name.');
        valid = false;
      }
      if (!validatePhone(phone)) {
        setError(contactForm, 'contact-phone', lang === 'hi' ? 'कृपया मान्य मोबाइल नंबर दर्ज करें।' : 'Please enter a valid mobile number.');
        valid = false;
      }
      if (email && !validateEmail(email)) {
        setError(contactForm, 'contact-email', lang === 'hi' ? 'कृपया मान्य ईमेल पता दर्ज करें।' : 'Please enter a valid email address.');
        valid = false;
      }
      if (!service) {
        setError(contactForm, 'contact-service', lang === 'hi' ? 'कृपया सेवा चुनें।' : 'Please select a service.');
        valid = false;
      }
      if (message.length < 5) {
        setError(contactForm, 'contact-message', lang === 'hi' ? 'कृपया अपना संदेश लिखें।' : 'Please write a brief message.');
        valid = false;
      }

      if (!valid) {
        const firstErr = contactForm.querySelector('.is-invalid');
        if (firstErr) firstErr.focus();
        return;
      }

      const lines = [
        'Hello Mahadev Interior Decorator,',
        'New enquiry from website Contact Page:',
        '',
        `*Full Name:* ${name}`,
        `*Phone:* ${phone}`,
        email ? `*Email:* ${email}` : null,
        `*Service Required:* ${service}`,
        `*Message:* ${message}`
      ].filter((line) => line !== null);

      const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      const statusBox = document.querySelector('#contact-status');
      const waLink = document.querySelector('#contact-wa-link');
      if (waLink) waLink.href = waUrl;
      if (statusBox) {
        statusBox.classList.add('is-visible');
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }
})();
