/* ════════════════════════════════════════════════════
   RWANDAIR — MAIN JAVASCRIPT
   All interactions, animations, and dynamic behaviour
   ════════════════════════════════════════════════════ */

'use strict';

/* ─── INIT LUCIDE ICONS ─── */
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();

  initNavbar();
  initMobileMenu();
  initBookingTabs();
  initTripTypeToggle();
  initCitySwap();
  initPromoToggle();
  initOffersCarousel();
  initScrollReveal();
  initDestinationPills();
  initMapTooltips();
  initRegionTabs();
  initAircraftDuplication();
  initParallax();
  setTodayAsMinDate();
  initActiveNavLink();
});

/* ════════════════════════════════════════════════════
   NAVBAR — scroll solid + active state
   ════════════════════════════════════════════════════ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initActiveNavLink() {
  const links = document.querySelectorAll('.nav-link');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href && href.includes(current.replace('.html', ''))) {
      link.closest('.nav-item')?.classList.add('active');
    }
  });
}

/* ════════════════════════════════════════════════════
   MOBILE MENU
   ════════════════════════════════════════════════════ */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileClose = document.getElementById('mobile-close');
  if (!hamburger || !mobileMenu) return;

  const open = () => {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
    hamburger.setAttribute('aria-expanded', 'true');
    if (window.lucide) lucide.createIcons();
  };

  const close = () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
    hamburger.setAttribute('aria-expanded', 'false');
  };

  hamburger.addEventListener('click', open);
  mobileClose?.addEventListener('click', close);

  // Close on overlay click
  mobileMenu.addEventListener('click', e => {
    if (e.target === mobileMenu) close();
  });

  // Close on ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });
}

/* ════════════════════════════════════════════════════
   BOOKING TABS
   ════════════════════════════════════════════════════ */
function initBookingTabs() {
  const tabs = document.querySelectorAll('.booking-tab');
  const panels = document.querySelectorAll('.booking-panel');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      panels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const panel = document.querySelector(`.booking-panel[data-panel="${target}"]`);
      if (panel) panel.classList.add('active');
    });
  });
}

/* ════════════════════════════════════════════════════
   TRIP TYPE TOGGLE — show/hide return date
   ════════════════════════════════════════════════════ */
function initTripTypeToggle() {
  const radios = document.querySelectorAll('input[name="trip"]');
  const returnGroup = document.getElementById('return-date-group');
  if (!radios.length) return;

  radios.forEach(radio => {
    radio.addEventListener('change', () => {
      if (returnGroup) {
        returnGroup.style.display = radio.value === 'oneway' ? 'none' : '';
      }
    });
  });
}

/* ════════════════════════════════════════════════════
   CITY SWAP
   ════════════════════════════════════════════════════ */
function initCitySwap() {
  const swapBtn = document.getElementById('swap-cities');
  const fromInput = document.getElementById('from-city');
  const toInput = document.getElementById('to-city');
  if (!swapBtn || !fromInput || !toInput) return;

  swapBtn.addEventListener('click', () => {
    const temp = fromInput.value;
    fromInput.value = toInput.value;
    toInput.value = temp;

    swapBtn.style.transform = 'rotate(180deg)';
    setTimeout(() => swapBtn.style.transform = '', 300);
  });
}

/* ════════════════════════════════════════════════════
   PROMO CODE TOGGLE
   ════════════════════════════════════════════════════ */
function initPromoToggle() {
  const toggle = document.getElementById('promo-toggle');
  const row = document.getElementById('promo-row');
  if (!toggle || !row) return;

  toggle.addEventListener('click', () => {
    row.classList.toggle('hidden');
    toggle.textContent = row.classList.contains('hidden')
      ? 'Have a promo code?'
      : 'Hide promo code';
  });
}

/* ════════════════════════════════════════════════════
   OFFERS CAROUSEL
   ════════════════════════════════════════════════════ */
function initOffersCarousel() {
  const track = document.getElementById('offers-track');
  const prevBtn = document.getElementById('offers-prev');
  const nextBtn = document.getElementById('offers-next');
  const dotsContainer = document.getElementById('offers-dots');
  if (!track) return;

  const cards = track.querySelectorAll('.offer-card');
  let currentIndex = 0;
  const cardWidth = () => {
    const card = cards[0];
    if (!card) return 0;
    return card.offsetWidth + 24; // gap
  };

  // Build dots
  if (dotsContainer) {
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });
  }

  function updateDots() {
    dotsContainer?.querySelectorAll('.carousel-dot').forEach((d, i) => {
      d.classList.toggle('active', i === currentIndex);
    });
  }

  function goTo(index) {
    currentIndex = Math.max(0, Math.min(index, cards.length - 1));
    track.scrollTo({ left: currentIndex * cardWidth(), behavior: 'smooth' });
    updateDots();
  }

  prevBtn?.addEventListener('click', () => goTo(currentIndex - 1));
  nextBtn?.addEventListener('click', () => goTo(currentIndex + 1));

  // Auto-advance
  let autoPlay = setInterval(() => goTo((currentIndex + 1) % cards.length), 5000);

  track.addEventListener('mouseenter', () => clearInterval(autoPlay));
  track.addEventListener('mouseleave', () => {
    autoPlay = setInterval(() => goTo((currentIndex + 1) % cards.length), 5000);
  });

  // Sync dots on manual scroll
  track.addEventListener('scroll', () => {
    const idx = Math.round(track.scrollLeft / cardWidth());
    if (idx !== currentIndex) {
      currentIndex = idx;
      updateDots();
    }
  }, { passive: true });
}

/* ════════════════════════════════════════════════════
   SCROLL REVEAL — IntersectionObserver
   ════════════════════════════════════════════════════ */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* ════════════════════════════════════════════════════
   DESTINATION PILLS
   ════════════════════════════════════════════════════ */
const DESTINATIONS = {
  africa: [
    { city: 'Abuja', slug: 'abuja' },
    { city: 'Accra', slug: 'accra' },
    { city: 'Bangui', slug: 'bangui' },
    { city: 'Brazzaville', slug: 'brazzaville' },
    { city: 'Bujumbura', slug: 'bujumbura' },
    { city: 'Cotonou', slug: 'cotonou' },
    { city: 'Dar Es Salaam', slug: 'dar-es-salaam' },
    { city: 'Douala', slug: 'douala' },
    { city: 'Entebbe', slug: 'entebbe' },
    { city: 'Harare', slug: 'harare' },
    { city: 'Johannesburg', slug: 'johannesburg' },
    { city: 'Nairobi', slug: 'nairobi' },
    { city: 'Lagos', slug: 'lagos' },
    { city: 'Lusaka', slug: 'lusaka' },
    { city: 'Kilimanjaro', slug: 'kilimanjaro' },
    { city: 'Libreville', slug: 'libreville' },
  ],
  europe: [
    { city: 'Brussels', slug: 'brussels' },
    { city: 'London', slug: 'london' },
    { city: 'Paris', slug: 'paris' },
  ],
  asia: [
    { city: 'Dubai', slug: 'dubai' },
    { city: 'Doha', slug: 'doha' },
  ]
};

function initDestinationPills() {
  const container = document.getElementById('dest-pills');
  if (!container) return;

  renderPills('all');
}

function renderPills(region) {
  const container = document.getElementById('dest-pills');
  if (!container) return;

  container.innerHTML = '';
  const dests = region === 'all'
    ? [...DESTINATIONS.africa, ...DESTINATIONS.europe, ...DESTINATIONS.asia]
    : DESTINATIONS[region] || [];

  dests.forEach(d => {
    const a = document.createElement('a');
    a.href = `https://flights.rwandair.com/en/flights-to-${d.slug}/`;
    a.target = '_blank';
    a.className = 'dest-pill';
    a.textContent = d.city;
    container.appendChild(a);
  });
}

/* ════════════════════════════════════════════════════
   REGION TABS
   ════════════════════════════════════════════════════ */
function initRegionTabs() {
  const tabs = document.querySelectorAll('.region-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderPills(tab.dataset.region);

      // Filter map dots if on homepage
      const region = tab.dataset.region;
      document.querySelectorAll('.dest-dot-group').forEach(dot => {
        const dotRegion = dot.dataset.region;
        dot.style.opacity = (region === 'all' || dotRegion === region) ? '1' : '0.2';
      });
    });
  });
}

/* ════════════════════════════════════════════════════
   MAP TOOLTIPS
   ════════════════════════════════════════════════════ */
function initMapTooltips() {
  const dots = document.querySelectorAll('.dest-dot-group');
  const tooltip = document.getElementById('map-tooltip');
  if (!dots.length || !tooltip) return;

  dots.forEach(dot => {
    dot.addEventListener('mouseenter', e => {
      const city = dot.dataset.city;
      const region = dot.dataset.region;
      tooltip.textContent = `${city} — ${region.charAt(0).toUpperCase() + region.slice(1)}`;
      tooltip.classList.add('visible');
    });

    dot.addEventListener('mousemove', e => {
      const rect = dot.closest('svg').getBoundingClientRect();
      const x = e.clientX - rect.left + 10;
      const y = e.clientY - rect.top - 30;
      tooltip.style.left = x + 'px';
      tooltip.style.top = y + 'px';
    });

    dot.addEventListener('mouseleave', () => {
      tooltip.classList.remove('visible');
    });

    dot.addEventListener('click', () => {
      const slug = dot.dataset.city?.toLowerCase().replace(/\s+/g, '-');
      window.open(`https://flights.rwandair.com/en/flights-to-${slug}/`, '_blank');
    });
  });
}

/* ════════════════════════════════════════════════════
   AIRCRAFT — duplicate slides for infinite scroll
   ════════════════════════════════════════════════════ */
function initAircraftDuplication() {
  const track = document.getElementById('aircraft-track');
  if (!track) return;

  const slides = track.querySelectorAll('.aircraft-slide');
  // Duplicate slides for seamless loop
  slides.forEach(slide => {
    const clone = slide.cloneNode(true);
    track.appendChild(clone);
  });
}

/* ════════════════════════════════════════════════════
   PARALLAX — hero video on scroll
   ════════════════════════════════════════════════════ */
function initParallax() {
  const hero = document.getElementById('hero');
  const heroVideo = document.getElementById('hero-video');
  if (!hero || !heroVideo) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroVideo.style.transform = `translateY(${scrollY * 0.3}px)`;
    }
  }, { passive: true });
}

/* ════════════════════════════════════════════════════
   SET TODAY AS MIN DATE
   ════════════════════════════════════════════════════ */
function setTodayAsMinDate() {
  const today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach(input => {
    input.min = today;
    if (!input.value) input.value = today;
  });
}

/* ════════════════════════════════════════════════════
   SEARCH EXPAND — navbar
   ════════════════════════════════════════════════════ */
document.getElementById('search-toggle')?.addEventListener('click', () => {
  const bookingSection = document.getElementById('booking');
  if (bookingSection) {
    bookingSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      const firstInput = bookingSection.querySelector('.search-input');
      firstInput?.focus();
    }, 600);
  }
});

/* ════════════════════════════════════════════════════
   SMOOTH SECTION TRANSITIONS (staggered reveals)
   ════════════════════════════════════════════════════ */
document.querySelectorAll('.offer-card').forEach((card, i) => {
  card.style.setProperty('--delay', `${i * 0.1}s`);
});

/* ════════════════════════════════════════════════════
   FILTER BAR (destinations page)
   ════════════════════════════════════════════════════ */
function initDestinationFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const destCards = document.querySelectorAll('.dest-card');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      destCards.forEach(card => {
        const region = card.dataset.region;
        const show = filter === 'all' || region === filter;
        card.style.display = show ? '' : 'none';
        if (show) {
          card.style.animation = 'none';
          card.offsetHeight; // reflow
          card.style.animation = '';
        }
      });
    });
  });
}

// Initialize filter if on destinations page
if (document.querySelector('.dest-card')) {
  initDestinationFilter();
}

/* ════════════════════════════════════════════════════
   EXPERIENCE PAGE — Tab switching
   ════════════════════════════════════════════════════ */
function initExperienceTabs() {
  const tabs = document.querySelectorAll('.exp-tab');
  const panels = document.querySelectorAll('.exp-panel');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add('active');
    });
  });
}

if (document.querySelector('.exp-tab')) {
  initExperienceTabs();
}

/* ════════════════════════════════════════════════════
   DREAMMILES CALCULATOR
   ════════════════════════════════════════════════════ */
function initMilesCalculator() {
  const form = document.getElementById('miles-calc-form');
  const result = document.getElementById('miles-result');
  if (!form || !result) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const distance = parseInt(form.distance?.value || 0);
    const cabin = form.cabin?.value || 'economy';
    const multiplier = cabin === 'business' ? 2 : 1;
    const miles = Math.round(distance * multiplier * 1.5);
    result.textContent = `You'd earn approximately ${miles.toLocaleString()} miles`;
    result.style.display = 'block';
  });
}

if (document.getElementById('miles-calc-form')) {
  initMilesCalculator();
}

/* ════════════════════════════════════════════════════
   FOOTER ACCORDION (mobile)
   ════════════════════════════════════════════════════ */
function initFooterAccordion() {
  if (window.innerWidth > 768) return;
  const titles = document.querySelectorAll('.footer-col-title');
  titles.forEach(title => {
    title.style.cursor = 'pointer';
    const ul = title.nextElementSibling;
    if (ul) ul.style.display = 'none';

    title.addEventListener('click', () => {
      const isOpen = ul?.style.display !== 'none';
      // Close all
      document.querySelectorAll('.footer-col-title + ul').forEach(list => {
        list.style.display = 'none';
      });
      document.querySelectorAll('.footer-col-title').forEach(t => {
        t.classList.remove('open');
      });
      // Toggle clicked
      if (!isOpen) {
        ul.style.display = 'flex';
        title.classList.add('open');
      }
    });
  });
}

window.addEventListener('resize', initFooterAccordion);
initFooterAccordion();
