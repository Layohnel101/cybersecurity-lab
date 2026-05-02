/* ============================================================
   SwiftRoute Logistics — Main JavaScript
   ============================================================ */

'use strict';

/* ============================================================
   Navbar: Scroll + Mobile Toggle
   ============================================================ */
(function initNavbar() {
  const navbar     = document.getElementById('navbar');
  const navToggle  = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (!navbar) return;

  // Scroll behavior — add .navbar--scrolled class
  function onScroll() {
    const scrolled = window.scrollY > 20;
    navbar.classList.toggle('navbar--scrolled', scrolled);
    navbar.classList.toggle('navbar--transparent', !scrolled);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run on load

  // Mobile toggle
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);

      // Animate hamburger → X
      const spans = navToggle.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'translateY(7px) rotate(45deg)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity   = '';
        spans[2].style.transform = '';
      }
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        mobileMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.querySelectorAll('span').forEach(s => {
          s.style.transform = '';
          s.style.opacity   = '';
        });
      }
    });
  }
})();

/* ============================================================
   Scroll-triggered Animations (AOS-lite)
   ============================================================ */
(function initAOS() {
  const elements = document.querySelectorAll('[data-aos]');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.aosDelay || '0', 10);
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
})();

/* ============================================================
   Animated Counters
   ============================================================ */
(function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseFloat(el.dataset.target);
      const isFloat = !Number.isInteger(target);
      const duration = 1800;
      const start    = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const ease     = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
        const current  = target * ease;
        el.textContent = isFloat ? current.toFixed(1) : Math.floor(current).toLocaleString();
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = isFloat ? target.toFixed(1) : target.toLocaleString();
      }

      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

/* ============================================================
   Hero Tracking Form redirect
   ============================================================ */
function handleHeroTrack(e) {
  e.preventDefault();
  const input = document.getElementById('heroTrackInput');
  const val   = input ? input.value.trim() : '';
  if (!val) {
    input.focus();
    input.style.borderColor = 'var(--clr-accent)';
    return;
  }
  // Redirect to tracker page with tracking number in URL
  const basePath = window.location.pathname.includes('/pages/') ? 'tracker.html' : 'pages/tracker.html';
  window.location.href = `${basePath}?track=${encodeURIComponent(val)}`;
}

/* ============================================================
   Newsletter Form
   ============================================================ */
function handleNewsletter(e) {
  e.preventDefault();
  const form  = e.target;
  const input = form.querySelector('input[type="email"]');
  const btn   = form.querySelector('button');
  const origIcon = btn.innerHTML;

  btn.innerHTML = '<i class="fa-solid fa-check"></i>';
  btn.style.background = 'var(--clr-teal)';
  input.value = '';
  input.placeholder = 'Subscribed! Thank you.';

  setTimeout(() => {
    btn.innerHTML = origIcon;
    btn.style.background = '';
    input.placeholder = 'your@email.com';
  }, 3000);
}

/* ============================================================
   Demo tracking loader (tracker page)
   ============================================================ */
function loadDemo(trackingId) {
  const input = document.getElementById('trackingInput');
  if (input) {
    input.value = trackingId;
    input.focus();
    // Auto-submit
    const form = document.getElementById('trackerForm');
    if (form) form.dispatchEvent(new Event('submit', { cancelable: true }));
  }
}

/* ============================================================
   Shipment Tracking Engine
   ============================================================ */

// Demo shipment data — simulates real API responses
const DEMO_SHIPMENTS = {
  'SWR2024001234': {
    status: 'transit',
    statusText: 'In Transit',
    carrier: 'SwiftRoute Air Express',
    origin: 'Shanghai, CN',
    destination: 'Miami, USA',
    eta: 'May 5, 2026',
    service: 'Air Freight — Express',
    stage: 2, // 0=placed,1=pickup,2=transit,3=customs,4=delivered
    events: [
      { time: 'May 2, 2026 — 09:41 EST', title: 'Departed Origin Airport', location: 'Shanghai Pudong Int\'l (PVG)', type: 'active' },
      { time: 'May 2, 2026 — 06:15 EST', title: 'Customs Cleared — Export', location: 'Shanghai, China', type: 'completed' },
      { time: 'May 2, 2026 — 03:30 EST', title: 'Cargo Accepted at Airport', location: 'Shanghai Pudong Int\'l (PVG)', type: 'completed' },
      { time: 'May 1, 2026 — 18:00 EST', title: 'Picked Up from Sender', location: 'Shenzhen, China', type: 'completed' },
      { time: 'May 1, 2026 — 14:22 EST', title: 'Shipment Booked', location: 'SwiftRoute Platform', type: 'completed' },
    ]
  },
  'SWR2024005678': {
    status: 'delivered',
    statusText: 'Delivered',
    carrier: 'SwiftRoute Ocean Freight',
    origin: 'Rotterdam, NL',
    destination: 'New York, USA',
    eta: 'April 28, 2026',
    service: 'Ocean Freight — FCL',
    stage: 4,
    events: [
      { time: 'Apr 28, 2026 — 14:30 EST', title: 'Delivered to Recipient', location: 'New York, NY, USA', type: 'active' },
      { time: 'Apr 28, 2026 — 09:00 EST', title: 'Out for Delivery', location: 'New York, NY, USA', type: 'completed' },
      { time: 'Apr 27, 2026 — 11:20 EST', title: 'Customs Cleared — Import', location: 'Port of New York', type: 'completed' },
      { time: 'Apr 26, 2026 — 07:45 EST', title: 'Arrived at Destination Port', location: 'Port Newark, NJ, USA', type: 'completed' },
      { time: 'Apr 15, 2026 — 08:00 EST', title: 'Departed Origin Port', location: 'Port of Rotterdam, Netherlands', type: 'completed' },
      { time: 'Apr 14, 2026 — 16:00 EST', title: 'Container Loaded', location: 'Rotterdam, Netherlands', type: 'completed' },
    ]
  },
  'SWR2024009999': {
    status: 'pending',
    statusText: 'Processing',
    carrier: 'SwiftRoute Express',
    origin: 'Los Angeles, USA',
    destination: 'Toronto, Canada',
    eta: 'May 6, 2026',
    service: 'Express Road Freight',
    stage: 0,
    events: [
      { time: 'May 2, 2026 — 10:00 EST', title: 'Shipment Booked & Processing', location: 'SwiftRoute Platform', type: 'active' },
    ]
  }
};

function handleTrack(e) {
  e.preventDefault();
  const input = document.getElementById('trackingInput');
  const val   = (input ? input.value.trim() : '').toUpperCase();

  const results  = document.getElementById('trackerResults');
  const loading  = document.getElementById('trackerLoading');
  const error    = document.getElementById('trackerError');

  if (!val) {
    if (input) { input.focus(); input.style.borderColor = 'var(--clr-accent)'; }
    return;
  }

  // Reset states
  if (results)  results.classList.remove('active');
  if (error)    error.style.display = 'none';
  if (loading)  loading.classList.add('active');

  // Simulate network delay
  setTimeout(() => {
    if (loading) loading.classList.remove('active');

    const shipment = DEMO_SHIPMENTS[val];

    if (!shipment) {
      if (error) error.style.display = 'block';
      return;
    }

    renderTrackingResults(val, shipment);
    if (results) results.classList.add('active');

    // Smooth scroll to results
    setTimeout(() => {
      if (results) results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);

  }, 1400);
}

function renderTrackingResults(trackingId, data) {
  // Populate summary
  setText('resultTrackingId', trackingId);
  setText('resultCarrier', `Carrier: ${data.carrier}`);
  setText('resultStatusText', data.statusText);
  setText('resultOrigin', data.origin);
  setText('resultDestination', data.destination);
  setText('resultETA', data.eta);
  setText('resultService', data.service);

  // Status badge class
  const badge = document.getElementById('resultStatusBadge');
  if (badge) {
    badge.className = 'status-badge';
    badge.classList.add(
      data.status === 'delivered' ? 'status-badge--delivered' :
      data.status === 'transit'   ? 'status-badge--transit'   :
                                    'status-badge--pending'
    );
  }

  // Progress steps
  updateProgressSteps(data.stage);

  // Timeline
  renderTimeline(data.events);
}

function updateProgressSteps(stage) {
  // stage: 0=placed,1=pickup,2=transit,3=customs,4=delivered
  const transitStep   = document.getElementById('transitStep');
  const clearanceStep = document.getElementById('clearanceStep');
  const deliveredStep = document.getElementById('deliveredStep');
  const line2         = document.getElementById('line2');
  const line3         = document.getElementById('line3');
  const line4         = document.getElementById('line4');

  function setStepState(el, state) {
    if (!el) return;
    el.classList.remove('completed', 'active');
    if (state) el.classList.add(state);
  }

  function setLineState(el, state) {
    if (!el) return;
    el.classList.remove('filled', 'partial');
    if (state) el.classList.add(state);
  }

  if (stage >= 2) {
    setStepState(transitStep, 'completed');
    setLineState(line2, 'filled');
    const icon = document.getElementById('transitIcon');
    if (icon) { icon.className = 'fa-solid fa-check'; }
  } else if (stage === 2) {
    setStepState(transitStep, 'active');
    setLineState(line2, 'partial');
  }

  if (stage > 2) setLineState(line2, 'filled');

  if (stage >= 3) {
    setStepState(clearanceStep, stage > 3 ? 'completed' : 'active');
    setLineState(line3, stage > 3 ? 'filled' : 'partial');
  }

  if (stage >= 4) {
    setStepState(deliveredStep, 'active');
    setLineState(line4, 'filled');
  }
}

function renderTimeline(events) {
  const container = document.getElementById('timelineContainer');
  if (!container) return;

  container.innerHTML = events.map((ev, i) => `
    <div class="timeline-event ${ev.type}" role="listitem">
      <div class="timeline-event__dot" aria-hidden="true"></div>
      <div class="timeline-event__time">${escHtml(ev.time)}</div>
      <div class="timeline-event__title">${escHtml(ev.title)}</div>
      <div class="timeline-event__location">
        <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
        ${escHtml(ev.location)}
      </div>
    </div>
  `).join('');
}

/* ============================================================
   Quote Form
   ============================================================ */
function handleQuote(e) {
  e.preventDefault();
  const form    = document.getElementById('quoteForm');
  const success = document.getElementById('quoteSuccess');

  if (!validateForm(e.target)) return;

  // Show success
  if (form)    form.style.display = 'none';
  if (success) success.style.display = 'block';
}

/* ============================================================
   Contact Form
   ============================================================ */
function handleContact(e) {
  e.preventDefault();
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('contactSuccess');

  if (!validateForm(e.target)) return;

  if (form)    form.style.display = 'none';
  if (success) success.style.display = 'block';
}

function resetContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('contactSuccess');
  if (form)    { form.reset(); form.style.display = 'block'; }
  if (success) { success.style.display = 'none'; }
}

/* ============================================================
   Share Tracking
   ============================================================ */
function shareTracking() {
  const trackingId = document.getElementById('resultTrackingId');
  const id = trackingId ? trackingId.textContent : '';
  const url = `${window.location.origin}${window.location.pathname}?track=${encodeURIComponent(id)}`;

  if (navigator.share) {
    navigator.share({ title: `Track Shipment ${id}`, url });
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => {
      showToast('Tracking link copied to clipboard!');
    });
  }
}

/* ============================================================
   Toast Notification
   ============================================================ */
function showToast(msg) {
  const existing = document.getElementById('swrToast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'swrToast';
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'polite');
  Object.assign(toast.style, {
    position:     'fixed',
    bottom:       '2rem',
    left:         '50%',
    transform:    'translateX(-50%) translateY(20px)',
    background:   'var(--clr-primary)',
    color:        '#fff',
    padding:      '0.75rem 1.5rem',
    borderRadius: '999px',
    fontFamily:   'var(--font-body)',
    fontSize:     '0.9rem',
    fontWeight:   '500',
    boxShadow:    '0 8px 32px rgba(10,37,64,0.3)',
    zIndex:       '9999',
    opacity:      '0',
    transition:   'all 0.3s ease',
  });
  toast.textContent = msg;
  document.body.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    toast.style.opacity   = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity   = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ============================================================
   URL Parameter Auto-track
   ============================================================ */
(function autoTrackFromURL() {
  const params      = new URLSearchParams(window.location.search);
  const trackParam  = params.get('track');
  const trackerForm = document.getElementById('trackerForm');

  if (trackParam && trackerForm) {
    const input = document.getElementById('trackingInput');
    if (input) {
      input.value = trackParam;
      // Small delay to let DOM settle
      setTimeout(() => {
        trackerForm.dispatchEvent(new Event('submit', { cancelable: true }));
      }, 300);
    }
  }
})();

/* ============================================================
   Smooth Scroll for anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ============================================================
   Utility Helpers
   ============================================================ */
function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function escHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function validateForm(form) {
  let valid = true;
  const required = form.querySelectorAll('[required]');

  required.forEach(field => {
    field.style.borderColor = '';
    const isEmpty = field.type === 'checkbox' ? !field.checked : !field.value.trim();
    if (isEmpty) {
      field.style.borderColor = '#e74c3c';
      if (valid) field.focus();
      valid = false;
    }
  });

  return valid;
}

/* ============================================================
   Service URL param pre-select on Services page
   ============================================================ */
(function preSelectService() {
  const params  = new URLSearchParams(window.location.search);
  const service = params.get('service');
  const select  = document.getElementById('qService');
  if (service && select) select.value = service;
})();

/* ============================================================
   Keyboard accessibility: close mobile menu on Escape
   ============================================================ */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const mobileMenu = document.getElementById('mobileMenu');
    const navToggle  = document.getElementById('navToggle');
    if (mobileMenu && mobileMenu.classList.contains('open')) {
      mobileMenu.classList.remove('open');
      if (navToggle) {
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.querySelectorAll('span').forEach(s => {
          s.style.transform = '';
          s.style.opacity   = '';
        });
        navToggle.focus();
      }
    }
  }
});
