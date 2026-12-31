/* ==========================================================================
   MAHADEV INTERIOR DECORATOR — Gallery Page (26 Images, JSON + Lightbox)
   ========================================================================== */
(function () {
  'use strict';

  const FALLBACK_GALLERY = [
  {
    "id": "gal-01",
    "category": "living-room",
    "categoryLabel": {
      "en": "Living Room",
      "hi": "लिविंग रूम"
    },
    "caption": {
      "en": "Contemporary living room with geometric cove ceiling & botanical feature wall",
      "hi": "जियोमेट्रिक कोव सीलिंग और बोटैनिकल फीचर वॉल के साथ आधुनिक लिविंग रूम"
    },
    "image": "images/living-room.webp",
    "thumb": "images/living-room-sm.webp",
    "width": 1344,
    "height": 756,
    "size": "wide",
    "showcaseType": "showcase"
  },
  {
    "id": "gal-02",
    "category": "bedroom",
    "categoryLabel": {
      "en": "Bedroom",
      "hi": "बेडरूम"
    },
    "caption": {
      "en": "Master bedroom with upholstered geometric headboard & warm recessed ceiling",
      "hi": "जियोमेट्रिक हेडबोर्ड और वॉर्म रिसेस्ड सीलिंग के साथ मास्टर बेडरूम"
    },
    "image": "images/master-bedroom.webp",
    "thumb": "images/master-bedroom-sm.webp",
    "width": 756,
    "height": 1344,
    "size": "tall",
    "showcaseType": "showcase"
  },
  {
    "id": "gal-03",
    "category": "kitchen",
    "categoryLabel": {
      "en": "Kitchen",
      "hi": "किचन"
    },
    "caption": {
      "en": "Sleek taupe modular kitchen with dark granite backsplash and under-cabinet LEDs",
      "hi": "डार्क ग्रेनाइट बैकस्प्लैश और अंडर-कैबिनेट एलईडी के साथ मॉड्यूलर किचन"
    },
    "image": "images/kitchen.webp",
    "thumb": "images/kitchen-sm.webp",
    "width": 1344,
    "height": 756,
    "size": "wide",
    "showcaseType": "showcase"
  },
  {
    "id": "gal-04",
    "category": "ceiling",
    "categoryLabel": {
      "en": "Ceiling",
      "hi": "सीलिंग"
    },
    "caption": {
      "en": "Textured PVC false ceiling with circular wooden fan medallion and warm cove light",
      "hi": "सर्कुलर वुडन फैन डिज़ाइन और वॉर्म कोव लाइट के साथ पीवीसी फॉल्स सीलिंग"
    },
    "image": "images/pvc-circular-wooden-ceiling.webp",
    "thumb": "images/pvc-circular-wooden-ceiling-sm.webp",
    "width": 756,
    "height": 1344,
    "size": "tall",
    "showcaseType": "showcase"
  },
  {
    "id": "gal-05",
    "category": "living-room",
    "categoryLabel": {
      "en": "Living Room",
      "hi": "लिविंग रूम"
    },
    "caption": {
      "en": "Floating walnut LED TV unit with white framing and dual pendant lights",
      "hi": "व्हाइट फ्रेमिंग और पेंडेंट लाइट्स के साथ फ्लोटिंग वॉलनट एलईडी टीवी यूनिट"
    },
    "image": "images/led-tv-panel.webp",
    "thumb": "images/led-tv-panel-sm.webp",
    "width": 756,
    "height": 1344,
    "size": "tall",
    "showcaseType": "showcase"
  },
  {
    "id": "gal-06",
    "category": "pop-design",
    "categoryLabel": {
      "en": "POP Design",
      "hi": "पीओपी डिज़ाइन"
    },
    "caption": {
      "en": "Sculpted POP chandelier ceiling paired with vibrant 3D floral wall mural",
      "hi": "क्रिस्टल झूमर वाली पीओपी सीलिंग और 3डी फ्लोरल वॉल म्यूरल"
    },
    "image": "images/floral-chandelier-ceiling.webp",
    "thumb": "images/floral-chandelier-ceiling-sm.webp",
    "width": 756,
    "height": 1344,
    "size": "tall",
    "showcaseType": "showcase"
  },
  {
    "id": "gal-07",
    "category": "living-room",
    "categoryLabel": {
      "en": "Living Room",
      "hi": "लिविंग रूम"
    },
    "caption": {
      "en": "Backlit CNC-cut Om & lotus jaali home mandir with carved wooden doors",
      "hi": "बैकलिट सीएनसी ॐ और कमल जाली के साथ सुंदर होम मंदिर"
    },
    "image": "images/home-mandir.webp",
    "thumb": "images/home-mandir-sm.webp",
    "width": 756,
    "height": 1344,
    "size": "tall",
    "showcaseType": "showcase"
  },
  {
    "id": "gal-08",
    "category": "ceiling",
    "categoryLabel": {
      "en": "Ceiling",
      "hi": "सीलिंग"
    },
    "caption": {
      "en": "Layered wooden & PVC false ceiling with warm glass hanging lights",
      "hi": "हैंगिंग लाइट्स के साथ लेयर्ड वुडन और पीवीसी फॉल्स सीलिंग"
    },
    "image": "images/wooden-pvc-hanging-lights.webp",
    "thumb": "images/wooden-pvc-hanging-lights-sm.webp",
    "width": 756,
    "height": 1344,
    "size": "tall",
    "showcaseType": "showcase"
  },
  {
    "id": "gal-09",
    "category": "ceiling",
    "categoryLabel": {
      "en": "Ceiling",
      "hi": "सीलिंग"
    },
    "caption": {
      "en": "Decorative PVC ceiling with backlit floral jaali centrepiece & matching wall panels",
      "hi": "बैकलिट फ्लोरल जाली सेंटरपीस और मैचिंग वॉल पैनल के साथ पीवीसी सीलिंग"
    },
    "image": "images/pvc-ceiling-wall-panel.webp",
    "thumb": "images/pvc-ceiling-wall-panel-sm.webp",
    "width": 756,
    "height": 1344,
    "size": "tall",
    "showcaseType": "showcase"
  },
  {
    "id": "gal-10",
    "category": "bedroom",
    "categoryLabel": {
      "en": "Bedroom",
      "hi": "बेडरूम"
    },
    "caption": {
      "en": "Bedroom & dining suite featuring custom 3D relief mural and chandelier",
      "hi": "कस्टम 3डी म्यूरल वॉल और झूमर के साथ बेडरूम और डाइनिंग सुइट"
    },
    "image": "images/bedroom-dining-mural.webp",
    "thumb": "images/bedroom-dining-mural-sm.webp",
    "width": 1344,
    "height": 756,
    "size": "wide",
    "showcaseType": "showcase"
  },
  {
    "id": "gal-11",
    "category": "living-room",
    "categoryLabel": {
      "en": "Living Room",
      "hi": "लिविंग रूम"
    },
    "caption": {
      "en": "Executive cabin with stone-textured wall cladding and illuminated green accent wall",
      "hi": "स्टोन क्लैडिंग और एलईडी ग्रीन वॉल के साथ एग्जीक्यूटिव केबिन"
    },
    "image": "images/office-cabin.webp",
    "thumb": "images/office-cabin-sm.webp",
    "width": 756,
    "height": 1344,
    "size": "tall",
    "showcaseType": "showcase"
  },
  {
    "id": "gal-12",
    "category": "pop-design",
    "categoryLabel": {
      "en": "POP Design",
      "hi": "पीओपी डिज़ाइन"
    },
    "caption": {
      "en": "Commercial fitness space with decorative POP ceiling border and brick cladding",
      "hi": "पीओपी सीलिंग बॉर्डर और ब्रिक क्लैडिंग के साथ कमर्शियल फिटनेस स्पेस"
    },
    "image": "images/commercial-gym.webp",
    "thumb": "images/commercial-gym-sm.webp",
    "width": 1344,
    "height": 756,
    "size": "wide",
    "showcaseType": "showcase"
  },
  {
    "id": "gal-13",
    "category": "living-room",
    "categoryLabel": {
      "en": "Living Room",
      "hi": "लिविंग रूम"
    },
    "caption": {
      "en": "Illustrative concept: Minimalist warm neutral living lounge with layered lighting",
      "hi": "उदाहरण अवधारणा: वॉर्म न्यूट्रल टोन और लेयर्ड लाइटिंग के साथ मिनिमलिस्ट लिविंग रूम"
    },
    "image": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80&fm=webp",
    "thumb": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=680&q=75&fm=webp",
    "width": 1200,
    "height": 800,
    "size": "wide",
    "showcaseType": "concept"
  },
  {
    "id": "gal-14",
    "category": "bedroom",
    "categoryLabel": {
      "en": "Bedroom",
      "hi": "बेडरूम"
    },
    "caption": {
      "en": "Illustrative concept: Serene contemporary bedroom with fluted wood wall panels",
      "hi": "उदाहरण अवधारणा: फ्लूटेड वुड वॉल पैनल के साथ शांत समकालीन बेडरूम"
    },
    "image": "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80&fm=webp",
    "thumb": "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=680&q=75&fm=webp",
    "width": 1200,
    "height": 800,
    "size": "normal",
    "showcaseType": "concept"
  },
  {
    "id": "gal-15",
    "category": "kitchen",
    "categoryLabel": {
      "en": "Kitchen",
      "hi": "किचन"
    },
    "caption": {
      "en": "Illustrative concept: Modern L-shaped modular kitchen with island counter & pendant lights",
      "hi": "उदाहरण अवधारणा: आइलैंड काउंटर और पेंडेंट लाइट्स के साथ आधुनिक मॉड्यूलर किचन"
    },
    "image": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80&fm=webp",
    "thumb": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=680&q=75&fm=webp",
    "width": 1200,
    "height": 800,
    "size": "normal",
    "showcaseType": "concept"
  },
  {
    "id": "gal-16",
    "category": "kitchen",
    "categoryLabel": {
      "en": "Kitchen",
      "hi": "किचन"
    },
    "caption": {
      "en": "Illustrative concept: Matte wood & marble finish parallel modular kitchen",
      "hi": "उदाहरण अवधारणा: मैट वुड और मार्बल फिनिश के साथ पैरेलल मॉड्यूलर किचन"
    },
    "image": "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80&fm=webp",
    "thumb": "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=680&q=75&fm=webp",
    "width": 1200,
    "height": 800,
    "size": "normal",
    "showcaseType": "concept"
  },
  {
    "id": "gal-17",
    "category": "ceiling",
    "categoryLabel": {
      "en": "Ceiling",
      "hi": "सीलिंग"
    },
    "caption": {
      "en": "Illustrative concept: Recessed perimeter false ceiling with warm architectural lighting",
      "hi": "उदाहरण अवधारणा: वॉर्म आर्किटेक्चरल लाइटिंग के साथ रिसेस्ड फॉल्स सीलिंग"
    },
    "image": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80&fm=webp",
    "thumb": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=680&q=75&fm=webp",
    "width": 1200,
    "height": 800,
    "size": "wide",
    "showcaseType": "concept"
  },
  {
    "id": "gal-18",
    "category": "pop-design",
    "categoryLabel": {
      "en": "POP Design",
      "hi": "पीओपी डिज़ाइन"
    },
    "caption": {
      "en": "Illustrative concept: Refined POP ceiling moulding with contemporary chandelier",
      "hi": "उदाहरण अवधारणा: समकालीन झूमर के साथ रिफाइंड पीओपी सीलिंग मोल्डिंग"
    },
    "image": "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=80&fm=webp",
    "thumb": "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=680&q=75&fm=webp",
    "width": 1200,
    "height": 800,
    "size": "normal",
    "showcaseType": "concept"
  },
  {
    "id": "gal-19",
    "category": "glass-work",
    "categoryLabel": {
      "en": "Glass Work",
      "hi": "ग्लास वर्क"
    },
    "caption": {
      "en": "Illustrative concept: Frameless & slim-frame toughened glass office partition",
      "hi": "उदाहरण अवधारणा: स्लिम-फ्रेम टफन्ड ग्लास ऑफिस पार्टीशन"
    },
    "image": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80&fm=webp",
    "thumb": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=680&q=75&fm=webp",
    "width": 1200,
    "height": 800,
    "size": "wide",
    "showcaseType": "concept"
  },
  {
    "id": "gal-20",
    "category": "glass-work",
    "categoryLabel": {
      "en": "Glass Work",
      "hi": "ग्लास वर्क"
    },
    "caption": {
      "en": "Illustrative concept: Architectural glass staircase railing & interior daylighting",
      "hi": "उदाहरण अवधारणा: आर्किटेक्चरल ग्लास रेलिंग और नेचुरल लाइटिंग"
    },
    "image": "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80&fm=webp",
    "thumb": "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=680&q=75&fm=webp",
    "width": 1200,
    "height": 800,
    "size": "normal",
    "showcaseType": "concept"
  },
  {
    "id": "gal-21",
    "category": "glass-work",
    "categoryLabel": {
      "en": "Glass Work",
      "hi": "ग्लास वर्क"
    },
    "caption": {
      "en": "Illustrative concept: Modern frosted & clear glass shower enclosure",
      "hi": "उदाहरण अवधारणा: आधुनिक फ्रॉस्टेड और क्लियर ग्लास एनक्लोज़र"
    },
    "image": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80&fm=webp",
    "thumb": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=75&fm=webp",
    "width": 900,
    "height": 1125,
    "size": "tall",
    "showcaseType": "concept"
  },
  {
    "id": "gal-22",
    "category": "aluminium-work",
    "categoryLabel": {
      "en": "Aluminium Work",
      "hi": "एल्यूमिनियम वर्क"
    },
    "caption": {
      "en": "Illustrative concept: Floor-to-ceiling black powder-coated aluminium sliding doors",
      "hi": "उदाहरण अवधारणा: ब्लैक पाउडर-कोटेड एल्यूमिनियम स्लाइडिंग डोर"
    },
    "image": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80&fm=webp",
    "thumb": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=680&q=75&fm=webp",
    "width": 1200,
    "height": 800,
    "size": "wide",
    "showcaseType": "concept"
  },
  {
    "id": "gal-23",
    "category": "aluminium-work",
    "categoryLabel": {
      "en": "Aluminium Work",
      "hi": "एल्यूमिनियम वर्क"
    },
    "caption": {
      "en": "Illustrative concept: Slim aluminium window sections with double-glazed panes",
      "hi": "उदाहरण अवधारणा: डबल-ग्लेज़्ड पैन के साथ स्लिम एल्यूमिनियम विंडो सेक्शन"
    },
    "image": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80&fm=webp",
    "thumb": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=680&q=75&fm=webp",
    "width": 1200,
    "height": 800,
    "size": "normal",
    "showcaseType": "concept"
  },
  {
    "id": "gal-24",
    "category": "exterior",
    "categoryLabel": {
      "en": "Exterior",
      "hi": "एक्सटीरियर"
    },
    "caption": {
      "en": "Illustrative concept: Contemporary residence facade with stone cladding & warm uplights",
      "hi": "उदाहरण अवधारणा: स्टोन क्लैडिंग और वॉर्म लाइटिंग के साथ समकालीन बाहरी एलिवेशन"
    },
    "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80&fm=webp",
    "thumb": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=680&q=75&fm=webp",
    "width": 1200,
    "height": 800,
    "size": "wide",
    "showcaseType": "concept"
  },
  {
    "id": "gal-25",
    "category": "exterior",
    "categoryLabel": {
      "en": "Exterior",
      "hi": "एक्सटीरियर"
    },
    "caption": {
      "en": "Illustrative concept: Architectural wood-tone exterior louvers and balcony glass",
      "hi": "उदाहरण अवधारणा: वुड-टोन एक्सटीरियर लूवर्स और बालकनी ग्लास"
    },
    "image": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80&fm=webp",
    "thumb": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=680&q=75&fm=webp",
    "width": 1200,
    "height": 800,
    "size": "normal",
    "showcaseType": "concept"
  },
  {
    "id": "gal-26",
    "category": "bedroom",
    "categoryLabel": {
      "en": "Bedroom",
      "hi": "बेडरूम"
    },
    "caption": {
      "en": "Illustrative concept: Soft champagne & ivory guest suite with tailored drapery",
      "hi": "उदाहरण अवधारणा: शैम्पेन और आइवरी टोन के साथ शांत गेस्ट बेडरूम"
    },
    "image": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80&fm=webp",
    "thumb": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=600&q=75&fm=webp",
    "width": 900,
    "height": 1125,
    "size": "tall",
    "showcaseType": "concept"
  }
];

  const gridEl = document.querySelector('#gallery-masonry');
  const filterBtns = Array.from(document.querySelectorAll('[data-gallery-filter]'));
  const lightbox = document.querySelector('#gallery-lightbox');
  const featureBtn = document.querySelector('#gallery-featured-open');
  if (!gridEl) return;

  let allImages = [];
  let filtered = [];
  let activeCategory = 'all';
  let currentIndex = 0;

  function getLang() {
    return (window.MahadevLang && window.MahadevLang.getLang()) || 'en';
  }

  function render() {
    const lang = getLang();
    filtered = activeCategory === 'all'
      ? allImages
      : allImages.filter((g) => g.category === activeCategory);

    gridEl.innerHTML = filtered.map((item, idx) => `
      <figure class="gallery-tile" data-idx="${idx}" tabindex="0" role="button" aria-label="${item.caption[lang]}">
        <img src="${item.image}" srcset="${item.thumb} 600w, ${item.image} 1200w" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" alt="${item.caption[lang]}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async">
        <figcaption class="gallery-tile__overlay">
          <span class="gallery-tile__cat">${item.categoryLabel[lang]}</span>
          <span class="gallery-tile__cap">${item.caption[lang]}</span>
        </figcaption>
      </figure>
    `).join('');

    gridEl.querySelectorAll('.gallery-tile').forEach((tile) => {
      const open = () => openLightbox(Number(tile.getAttribute('data-idx')));
      tile.addEventListener('click', open);
      tile.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
  }

  function openLightbox(idx) {
    if (!lightbox || !filtered.length) return;
    currentIndex = (idx + filtered.length) % filtered.length;
    const item = filtered[currentIndex];
    const lang = getLang();

    lightbox.querySelector('#glb-img').src = item.image;
    lightbox.querySelector('#glb-img').alt = item.caption[lang];
    lightbox.querySelector('#glb-cat').textContent = item.categoryLabel[lang];
    lightbox.querySelector('#glb-caption').textContent = item.caption[lang];
    lightbox.querySelector('#glb-counter').textContent = `${currentIndex + 1} / ${filtered.length}`;

    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  if (lightbox) {
    lightbox.querySelector('#glb-close').addEventListener('click', closeLightbox);
    lightbox.querySelector('#glb-prev').addEventListener('click', () => openLightbox(currentIndex - 1));
    lightbox.querySelector('#glb-next').addEventListener('click', () => openLightbox(currentIndex + 1));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
    });
  }

  if (featureBtn) {
    featureBtn.addEventListener('click', () => {
      setCategory('all');
      openLightbox(0);
    });
  }

  function setCategory(cat) {
    activeCategory = cat;
    filterBtns.forEach((b) => {
      const match = b.getAttribute('data-gallery-filter') === cat;
      b.classList.toggle('is-active', match);
      b.setAttribute('aria-pressed', String(match));
    });
    render();
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => setCategory(btn.getAttribute('data-gallery-filter')));
  });

  fetch('assets/data/gallery.json')
    .then((r) => { if (!r.ok) throw new Error('HTTP'); return r.json(); })
    .then((data) => { allImages = data; })
    .catch(() => { allImages = FALLBACK_GALLERY; })
    .finally(() => setCategory('all'));

  document.addEventListener('mahadev:langchange', render);
})();
