/* ==========================================================================
   MAHADEV INTERIOR DECORATOR — Core Site Interactions (Vanilla JS)
   ========================================================================== */
(function () {
  'use strict';

  const LANG_KEY = 'mahadev_lang';

  /* ------------------------------------------------------------------------
     1. Language Switcher (EN / HI with LocalStorage, No Page Reload)
     ------------------------------------------------------------------------ */
  function getLang() {
    const saved = localStorage.getItem(LANG_KEY);
    return (saved === 'hi' || saved === 'en') ? saved : 'en';
  }

  function applyLanguage(lang) {
    const dict = (window.MAHADEV_I18N && window.MAHADEV_I18N[lang]) || {};
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });

    // Elements with inline bilingual attributes (data-en / data-hi)
    document.querySelectorAll('[data-en][data-hi]').forEach((el) => {
      el.textContent = lang === 'hi' ? el.getAttribute('data-hi') : el.getAttribute('data-en');
    });

    // Sync active state on language buttons
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    localStorage.setItem(LANG_KEY, lang);
    document.dispatchEvent(new CustomEvent('mahadev:langchange', { detail: { lang } }));
  }

  window.MahadevLang = { getLang, applyLanguage };

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-lang');
      if (target) applyLanguage(target);
    });
  });

  applyLanguage(getLang());

  /* ------------------------------------------------------------------------
     2. Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     3. Desktop Services Mega Menu
     ------------------------------------------------------------------------ */
  const megaItem = document.querySelector('.nav-item--mega');
  const megaTrigger = document.querySelector('#services-mega-trigger');
  if (megaItem && megaTrigger) {
    let closeTimer = null;

    const openMega = () => {
      clearTimeout(closeTimer);
      megaItem.classList.add('is-open');
      megaTrigger.setAttribute('aria-expanded', 'true');
    };

    const closeMega = () => {
      megaItem.classList.remove('is-open');
      megaTrigger.setAttribute('aria-expanded', 'false');
    };

    megaItem.addEventListener('mouseenter', openMega);
    megaItem.addEventListener('mouseleave', () => {
      closeTimer = setTimeout(closeMega, 140);
    });

    megaTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      if (megaItem.classList.contains('is-open')) closeMega();
      else openMega();
    });

    document.addEventListener('click', (e) => {
      if (!megaItem.contains(e.target)) closeMega();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMega();
    });
  }

  /* ------------------------------------------------------------------------
     4. Mobile Drawer & Expandable Services Accordion
     ------------------------------------------------------------------------ */
  const hamburger = document.querySelector('#mobile-menu-toggle');
  const mobileDrawer = document.querySelector('#mobile-drawer');
  if (hamburger && mobileDrawer) {
    const setDrawer = (open) => {
      hamburger.classList.toggle('is-open', open);
      mobileDrawer.classList.toggle('is-open', open);
      hamburger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    hamburger.addEventListener('click', () => {
      setDrawer(!mobileDrawer.classList.contains('is-open'));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });
  }

  const mobAccBtn = document.querySelector('#mobile-services-toggle');
  const mobAccPanel = document.querySelector('#mobile-services-panel');
  if (mobAccBtn && mobAccPanel) {
    mobAccBtn.addEventListener('click', () => {
      const expanded = mobAccBtn.getAttribute('aria-expanded') === 'true';
      mobAccBtn.setAttribute('aria-expanded', String(!expanded));
      mobAccPanel.classList.toggle('is-open', !expanded);
    });
  }

  /* ------------------------------------------------------------------------
     5. Search Overlay (Pages, Services, Project Categories)
     ------------------------------------------------------------------------ */
  const searchIndex = [
    { type: { en: 'Page', hi: 'पेज' }, title: { en: 'Home — Mahadev Interior Decorator', hi: 'होम — महादेव इंटीरियर डेकोरेटर' }, url: 'index.html', keywords: 'home studio kathua interior decorator' },
    { type: { en: 'Page', hi: 'पेज' }, title: { en: 'About Us — Design Philosophy & Studio', hi: 'हमारे बारे में — डिज़ाइन सोच' }, url: 'about.html', keywords: 'about philosophy team studio kathua' },
    { type: { en: 'Page', hi: 'पेज' }, title: { en: 'Projects — Interior Design Showcases', hi: 'प्रोजेक्ट्स — इंटीरियर शोकेस' }, url: 'projects.html', keywords: 'projects portfolio work showcases' },
    { type: { en: 'Page', hi: 'पेज' }, title: { en: 'Gallery — Architectural Visual Gallery', hi: 'गैलरी — फोटो गैलरी' }, url: 'gallery.html', keywords: 'gallery photos images pictures' },
    { type: { en: 'Page', hi: 'पेज' }, title: { en: 'Book an Appointment — Consultation', hi: 'अपॉइंटमेंट बुक करें — परामर्श' }, url: 'appointment.html', keywords: 'book appointment consultation visit slot whatsapp' },
    { type: { en: 'Page', hi: 'पेज' }, title: { en: 'Contact Us — Pathania Market, Kathua', hi: 'संपर्क करें — पठानिया मार्केट, कठुआ' }, url: 'contact.html', keywords: 'contact phone address map hours canara bank' },
    { type: { en: 'Service', hi: 'सेवा' }, title: { en: 'Interior Decoration & Wall Finishes', hi: 'इंटीरियर डेकोरेशन और वॉल फिनिश' }, url: 'index.html#services', keywords: 'interior decoration wallpaper mural wall panel' },
    { type: { en: 'Service', hi: 'सेवा' }, title: { en: 'Residential Interiors', hi: 'रेजिडेंशियल इंटीरियर' }, url: 'projects.html?category=living-room', keywords: 'residential home house interior' },
    { type: { en: 'Category', hi: 'श्रेणी' }, title: { en: 'Living Room Design & LED TV Panels', hi: 'लिविंग रूम डिज़ाइन और एलईडी टीवी पैनल' }, url: 'projects.html?category=living-room', keywords: 'living room tv unit panel mandir hall' },
    { type: { en: 'Category', hi: 'श्रेणी' }, title: { en: 'Bedroom Interiors & Wardrobes', hi: 'बेडरूम इंटीरियर और वॉर्डरोब' }, url: 'projects.html?category=bedroom', keywords: 'bedroom master bed wardrobe headboard' },
    { type: { en: 'Category', hi: 'श्रेणी' }, title: { en: 'Modular Kitchen Design', hi: 'मॉड्यूलर किचन डिज़ाइन' }, url: 'projects.html?category=modular-kitchen', keywords: 'modular kitchen cabinet granite chimney' },
    { type: { en: 'Category', hi: 'श्रेणी' }, title: { en: 'False Ceiling & PVC Ceiling Work', hi: 'फॉल्स सीलिंग और पीवीसी सीलिंग वर्क' }, url: 'projects.html?category=false-ceiling', keywords: 'false ceiling pvc wooden fan lights' },
    { type: { en: 'Category', hi: 'श्रेणी' }, title: { en: 'POP Ceiling Design', hi: 'पीओपी सीलिंग डिज़ाइन' }, url: 'projects.html?category=pop-design', keywords: 'pop ceiling plaster chandelier cornice' },
    { type: { en: 'Category', hi: 'श्रेणी' }, title: { en: 'Aluminium Work — Doors & Windows', hi: 'एल्यूमिनियम वर्क — दरवाजे और खिड़कियां' }, url: 'projects.html?category=aluminium-work', keywords: 'aluminium sliding door window partition' },
    { type: { en: 'Category', hi: 'श्रेणी' }, title: { en: 'Glass Work — Partitions & Railings', hi: 'ग्लास वर्क — पार्टीशन और रेलिंग' }, url: 'projects.html?category=glass-work', keywords: 'glass toughened partition railing shower' },
    { type: { en: 'Category', hi: 'श्रेणी' }, title: { en: 'Commercial Interiors — Offices & Studios', hi: 'कमर्शियल इंटीरियर — ऑफिस और स्टूडियो' }, url: 'projects.html?category=commercial-interiors', keywords: 'commercial office cabin gym shop showroom' },
    { type: { en: 'Service', hi: 'सेवा' }, title: { en: 'Space Planning & Functional Layouts', hi: 'स्पेस प्लानिंग और लेआउट' }, url: 'about.html#approach', keywords: 'space planning layout ergonomics' },
    { type: { en: 'Category', hi: 'श्रेणी' }, title: { en: 'Exterior Decoration & Elevations', hi: 'एक्सटीरियर डेकोरेशन और एलिवेशन' }, url: 'projects.html?category=exterior-decoration', keywords: 'exterior elevation facade louvers cladding' }
  ];

  const searchOverlay = document.querySelector('#search-overlay');
  const searchInput = document.querySelector('#search-input');
  const searchResults = document.querySelector('#search-results');
  const searchClose = document.querySelector('#search-close');

  function renderSearch(query) {
    if (!searchResults) return;
    const lang = getLang();
    const q = (query || '').trim().toLowerCase();
    const matches = searchIndex.filter((item) => {
      if (!q) return true;
      return (
        item.title.en.toLowerCase().includes(q) ||
        item.title.hi.toLowerCase().includes(q) ||
        item.keywords.includes(q)
      );
    }).slice(0, 8);

    if (!matches.length) {
      const msg = (window.MAHADEV_I18N && window.MAHADEV_I18N[lang]['nav.noResults']) || 'No results found.';
      searchResults.innerHTML = `<p style="padding:1rem;color:var(--warm-grey-dark);font-size:0.9rem;">${msg}</p>`;
      return;
    }

    searchResults.innerHTML = matches.map((item) => `
      <a class="search-result-item" href="${item.url}">
        <div>
          <span class="search-result-type">${item.type[lang]}</span>
          <span class="search-result-title">${item.title[lang]}</span>
        </div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
      </a>
    `).join('');
  }

  function openSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    renderSearch('');
    setTimeout(() => searchInput && searchInput.focus(), 60);
  }

  function closeSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-search]').forEach((btn) => {
    btn.addEventListener('click', openSearch);
  });
  if (searchClose) searchClose.addEventListener('click', closeSearch);
  if (searchOverlay) {
    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) closeSearch();
    });
  }
  if (searchInput) {
    searchInput.addEventListener('input', (e) => renderSearch(e.target.value));
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay && searchOverlay.classList.contains('is-open')) {
      closeSearch();
    }
  });

  /* ------------------------------------------------------------------------
     6. Hero Banner Slider (4 Slides, Auto, Pause on Hover, Touch Swipe)
     ------------------------------------------------------------------------ */
  const heroSlider = document.querySelector('#hero-slider');
  if (heroSlider) {
    const slides = Array.from(heroSlider.querySelectorAll('.hero-slide'));
    const dots = Array.from(heroSlider.querySelectorAll('.hero-dot'));
    const prevBtn = heroSlider.querySelector('.hero-arrow--prev');
    const nextBtn = heroSlider.querySelector('.hero-arrow--next');
    let current = 0;
    let timer = null;
    const INTERVAL = 5500;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => {
        s.classList.toggle('is-active', i === current);
        s.setAttribute('aria-hidden', String(i !== current));
      });
      dots.forEach((d, i) => {
        d.classList.toggle('is-active', i === current);
        d.setAttribute('aria-selected', String(i === current));
      });
    }

    function startAuto() {
      stopAuto();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      timer = setInterval(() => goTo(current + 1), INTERVAL);
    }

    function stopAuto() {
      if (timer) clearInterval(timer);
      timer = null;
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); startAuto(); });
    dots.forEach((dot, idx) => dot.addEventListener('click', () => { goTo(idx); startAuto(); }));

    heroSlider.addEventListener('mouseenter', stopAuto);
    heroSlider.addEventListener('mouseleave', startAuto);

    // Touch swipe support
    let touchStartX = 0;
    heroSlider.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAuto();
    }, { passive: true });
    heroSlider.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        goTo(diff < 0 ? current + 1 : current - 1);
      }
      startAuto();
    }, { passive: true });

    goTo(0);
    startAuto();
  }

  /* ------------------------------------------------------------------------
     7. Instagram Auto-Sliding Carousel (8 Portrait 9:16 Frames)
     ------------------------------------------------------------------------ */
  const instaTrack = document.querySelector('#insta-track');
  if (instaTrack) {
    const cards = Array.from(instaTrack.querySelectorAll('.insta-card'));
    const prevBtn = document.querySelector('#insta-prev');
    const nextBtn = document.querySelector('#insta-next');
    let offset = 0;
    let timer = null;

    function visibleCount() {
      if (window.innerWidth <= 480) return 1;
      if (window.innerWidth <= 768) return 2;
      if (window.innerWidth <= 1180) return 3;
      return 4;
    }

    function updateInsta() {
      const maxIndex = Math.max(0, cards.length - visibleCount());
      if (offset > maxIndex) offset = 0;
      if (offset < 0) offset = maxIndex;
      const cardWidth = cards[0].getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(instaTrack).gap) || 20;
      instaTrack.style.transform = `translateX(-${offset * (cardWidth + gap)}px)`;
    }

    function startInsta() {
      stopInsta();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      timer = setInterval(() => {
        offset++;
        updateInsta();
      }, 3800);
    }

    function stopInsta() {
      if (timer) clearInterval(timer);
      timer = null;
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { offset--; updateInsta(); startInsta(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { offset++; updateInsta(); startInsta(); });

    const viewport = instaTrack.parentElement;
    if (viewport) {
      viewport.addEventListener('mouseenter', stopInsta);
      viewport.addEventListener('mouseleave', startInsta);
    }
    window.addEventListener('resize', updateInsta);
    updateInsta();
    startInsta();
  }

  /* ------------------------------------------------------------------------
     8. Split-Layout FAQ (Desktop Panel + Mobile Accordion)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-faq-component]').forEach((faqWrap) => {
    const rows = Array.from(faqWrap.querySelectorAll('.faq-row'));
    const panelNum = faqWrap.querySelector('.faq-answer-panel__num');
    const panelQ = faqWrap.querySelector('.faq-answer-panel__q');
    const panelA = faqWrap.querySelector('.faq-answer-panel__a');

    function activateRow(row) {
      rows.forEach((r) => {
        const isTarget = r === row;
        r.classList.toggle('is-active', isTarget);
        const btn = r.querySelector('.faq-q-btn');
        if (btn) btn.setAttribute('aria-expanded', String(isTarget));
      });
      const num = row.querySelector('.faq-q-num')?.textContent || '01';
      const q = row.querySelector('.faq-q-text')?.textContent || '';
      const a = row.querySelector('.faq-mobile-ans')?.textContent || '';
      if (panelNum) panelNum.textContent = num;
      if (panelQ) panelQ.textContent = q;
      if (panelA) panelA.textContent = a;
    }

    rows.forEach((row) => {
      const btn = row.querySelector('.faq-q-btn');
      if (btn) {
        btn.addEventListener('click', () => activateRow(row));
      }
    });

    if (rows.length) activateRow(rows[0]);

    // Sync right panel when language changes
    document.addEventListener('mahadev:langchange', () => {
      const active = faqWrap.querySelector('.faq-row.is-active') || rows[0];
      if (active) activateRow(active);
    });
  });

  /* ------------------------------------------------------------------------
     9. IntersectionObserver Scroll Reveals
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     10. Back to Top
     ------------------------------------------------------------------------ */
  const btt = document.querySelector('#back-to-top');
  if (btt) {
    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
