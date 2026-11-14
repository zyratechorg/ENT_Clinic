/**
 * MERIDIAN ENT CLINIC — PUBLIC MAIN JAVASCRIPT
 * Consolidates: Theme switcher, RTL switcher, Mobile drawer, Global modal system,
 * Page interactive filters (Home, Services, Doctors, Pricing, Contact, Auth).
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Core Systems
  initThemeSystem();
  initRtlSystem();
  initNavigation();
  initGlobalModal();
  initPageInteractiveElements();
  initRoutineSimulator();
  initAuthForms();
  initBackToTop();
  initStatsCounter();
  initTimelineAnimation();
  initScrollAnimations();
  initClinicTopbar();
  initDoctorSpotlight();
  initWorkflowStepper();
  initPillarsEditorial();
  initPortalPreviewTabs();
  initTestimonialSlider();
  initSafetyProtocolList();
  initProcedureFilmstrip();
});

/* ==========================================================================
   BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  const path = window.location.pathname.toLowerCase();
  if (path.includes('login.html') || path.includes('register.html') || path.includes('dashboard.html')) {
    return;
  }

  let btn = document.getElementById('backToTop');
  if (!btn) {
    btn = document.createElement('button');
    btn.id = 'backToTop';
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to Top');
    btn.setAttribute('title', 'Scroll to Top');
    btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></svg>`;
    document.body.appendChild(btn);
  }

  const toggleVisibility = () => {
    if (window.scrollY > 250) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', toggleVisibility);
  toggleVisibility();
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==========================================================================
   01. THEME ENGINE (Light / Dark)
   ========================================================================== */
function initThemeSystem() {
  const savedTheme = localStorage.getItem('meridian_theme') || 'light';
  setTheme(savedTheme);

  document.querySelectorAll('.js-theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      document.documentElement.classList.add('theme-transitioning');
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
      setTheme(nextTheme);
      setTimeout(() => {
        document.documentElement.classList.remove('theme-transitioning');
      }, 400);
    });
  });
}

function initRtlSystem() {
  const savedDir = localStorage.getItem('meridian_dir') || 'ltr';
  setDirection(savedDir);

  document.querySelectorAll('.js-rtl-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const currentDir = document.documentElement.getAttribute('dir') || 'ltr';
      const nextDir = currentDir === 'ltr' ? 'rtl' : 'ltr';
      setDirection(nextDir);
    });
  });
}

const sunSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
const moonSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const rtlSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>`;

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('meridian_theme', theme);
  
  document.querySelectorAll('.js-theme-toggle').forEach(btn => {
    btn.innerHTML = theme === 'dark' ? sunSvg : moonSvg;
    btn.setAttribute('title', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
  });
}

function setDirection(dir) {
  document.documentElement.setAttribute('dir', dir);
  document.documentElement.setAttribute('lang', dir === 'rtl' ? 'ar' : 'en');
  localStorage.setItem('meridian_dir', dir);

  document.querySelectorAll('.js-rtl-toggle').forEach(btn => {
    btn.innerHTML = rtlSvg;
    btn.setAttribute('title', dir === 'rtl' ? 'Switch to LTR' : 'Switch to RTL');
  });
}

/* ==========================================================================
   03. MOBILE DRAWER NAVIGATION
   ========================================================================== */
function initNavigation() {
  const drawer = document.getElementById('mobileDrawer');
  const openBtn = document.getElementById('menuToggle');
  const closeBtn = document.getElementById('drawerClose');
  const backdrop = document.getElementById('drawerBackdrop');

  if (!drawer || !openBtn) return;

  const openDrawer = () => {
    drawer.classList.add('active');
    openBtn.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('active');
    openBtn.classList.remove('active');
    document.body.style.overflow = '';
  };

  const toggleDrawer = () => {
    if (drawer.classList.contains('active')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  };

  openBtn.addEventListener('click', toggleDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('active')) {
      closeDrawer();
    }
  });

  // Highlight active link in navbar and mobile drawer
  let currentFile = window.location.pathname.split('/').pop().split('#')[0].split('?')[0];
  if (!currentFile) currentFile = 'index.html';

  document.querySelectorAll('.nav-link, .drawer-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href) {
      const linkFile = href.split('/').pop().split('#')[0].split('?')[0];
      if (linkFile === currentFile || (currentFile === 'index.html' && (linkFile === 'index.html' || linkFile === ''))) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
}

/* ==========================================================================
   04. REUSABLE GLOBAL MODAL SYSTEM
   ========================================================================== */
function initGlobalModal() {
  const overlay = document.getElementById('globalModal');
  if (!overlay) return;

  const closeBtns = overlay.querySelectorAll('.js-modal-close');
  const modalTitle = document.getElementById('modalTitle');
  const modalContent = document.getElementById('modalBody');

  window.openModal = function(title, contentHtml) {
    if (modalTitle) modalTitle.textContent = title;
    if (modalContent) modalContent.innerHTML = contentHtml;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closeModal = function() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  closeBtns.forEach(btn => btn.addEventListener('click', window.closeModal));
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) window.closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      window.closeModal();
    }
  });

  // Attach appointment trigger buttons
  document.body.addEventListener('click', (e) => {
    const trigger = e.target.closest('.js-book-trigger');
    if (trigger) {
      e.preventDefault();
      const sessionType = trigger.dataset.session || 'ENT Specialist Consultation';
      const ctaFormHtml = `
        <form id="modalSessionForm" class="modal-form">
          <p style="margin-bottom:20px; color:var(--text-muted);">Complete your details below to request an appointment with our ENT care team.</p>
          <div class="form-group">
            <label class="form-label">Patient Full Name</label>
            <input type="text" class="form-input" required placeholder="e.g. Sarah Morgan" />
          </div>
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" class="form-input" required placeholder="patient@example.com" />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">ENT Specialty</label>
              <select class="form-input" required>
                <option value="">Select Specialty</option>
                <option value="Ear">Ear &amp; Hearing (Otology)</option>
                <option value="Nose">Nose &amp; Sinus (Rhinology)</option>
                <option value="Throat">Throat &amp; Voice (Laryngology)</option>
                <option value="Pediatric">Pediatric ENT Care</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Preferred Visit Type</label>
              <select class="form-input">
                <option value="In-Clinic">In-Clinic Consultation</option>
                <option value="Diagnostic">Diagnostic &amp; Endoscopy</option>
                <option value="Follow-Up">Follow-Up Review</option>
                <option value="Telehealth">Video Consultation</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Symptoms / Reason for Visit</label>
            <textarea class="form-input" rows="3" placeholder="Briefly describe your ear, nose, or throat symptoms..."></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%; margin-top:10px;">Confirm Appointment Request →</button>
        </form>
      `;
      window.openModal(`Book Appointment — ${sessionType}`, ctaFormHtml);

      setTimeout(() => {
        const form = document.getElementById('modalSessionForm');
        if (form) {
          form.addEventListener('submit', (evt) => {
            evt.preventDefault();
            form.innerHTML = `
              <div style="text-align:center; padding: 20px 0;">
                <div style="width:60px; height:60px; background:#10B981; color:white; border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 16px; font-size:1.8rem;">✓</div>
                <h3 style="font-family:var(--font-heading); font-size:1.6rem; margin-bottom:8px;">Appointment Request Received!</h3>
                <p style="color:var(--text-muted); margin-bottom:20px;">Thank you for choosing Meridian ENT Clinic. Our clinical coordinator will confirm your slot within 2 hours.</p>
                <button type="button" class="btn btn-navy" onclick="window.closeModal()">Done</button>
              </div>
            `;
          });
        }
      }, 50);
    }
  });
}

/* ==========================================================================
   05. PAGE INTERACTIVE FILTERS & TOOLS
   ========================================================================== */
function initPageInteractiveElements() {
  // Grade Pathways Filter (Home & Programs)
  const filterTabs = document.querySelectorAll('.js-pathway-tab');
  const pathwayCards = document.querySelectorAll('.js-pathway-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.dataset.category;
      pathwayCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Doctor Matcher Interactive Tool (Doctors Page)
  const matchForm = document.getElementById('doctorMatchForm');
  if (matchForm) {
    matchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const ageGroup = document.getElementById('matchAgeGroup').value;
      const concern = document.getElementById('matchConcern').value;

      const resultBox = document.getElementById('matchResult');
      let matchedName = "Dr. Maya Chen, MD";
      let matchedSub = "Otology & Audiology Specialist";
      let matchedImg = "assets/newimage/15.jpg";

      if (concern === 'Sinus' || concern === 'Allergy') {
        matchedName = "Dr. Daniel Brooks, MD";
        matchedSub = "Rhinology & Sinus Surgery Specialist";
        matchedImg = "assets/newimage/12.jpg";
      } else if (concern === 'Throat' || concern === 'Voice') {
        matchedName = "Dr. Priya Shah, MD";
        matchedSub = "Laryngology & Voice Care Specialist";
        matchedImg = "assets/newimage/19.jpg";
      } else if (concern === 'Pediatric') {
        matchedName = "Dr. Ethan Lewis, MD";
        matchedSub = "Pediatric ENT & Airway Specialist";
        matchedImg = "assets/newimage/13.jpg";
      }

      if (resultBox) {
        resultBox.style.display = 'block';
        resultBox.innerHTML = `
          <div class="card" style="border: 2px solid var(--coral-500); background: var(--bg-card);">
            <div style="display:flex; gap:20px; align-items:center; flex-wrap:wrap;">
              <img src="${matchedImg}" alt="${matchedName}" style="width:80px; height:80px; border-radius:50%; object-fit:cover;" />
              <div>
                <span style="font-size:0.75rem; font-weight: 550; color:var(--coral-500); text-transform:uppercase;">Recommended ENT Specialist</span>
                <h4 style="font-family:var(--font-heading); font-size:1.4rem; margin:2px 0;">${matchedName}</h4>
                <p style="font-size:0.9rem; color:var(--text-muted);">${matchedSub} • Suitable for ${ageGroup}</p>
              </div>
              <button class="btn btn-primary js-book-trigger" data-session="${matchedName}" style="margin-inline-start:auto;">Book with ${matchedName.replace('Dr. ', '').split(' ')[0]} →</button>
            </div>
          </div>
        `;
      }
    });
  }

  // Accordion FAQ Toggles (Pricing & Contact)
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      item.classList.toggle('active');
    });
  });
}

/* ==========================================================================
   06. AUTH FORM HANDLING & DEMO REDIRECTS (LOGIN & REGISTER)
   ========================================================================== */
function initAuthForms() {
  const eyeOpenSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
  const eyeOffSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;

  // Initialize eye icons
  document.querySelectorAll('.js-password-toggle').forEach(btn => {
    btn.innerHTML = eyeOpenSvg;
  });

  // Password Visibility Toggle via Event Delegation
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.js-password-toggle');
    if (btn) {
      e.preventDefault();
      const wrapper = btn.closest('.input-wrapper');
      const input = wrapper ? wrapper.querySelector('input') : btn.previousElementSibling;
      if (input) {
        if (input.type === 'password') {
          input.type = 'text';
          btn.innerHTML = eyeOffSvg;
          btn.setAttribute('aria-label', 'Hide Password');
        } else {
          input.type = 'password';
          btn.innerHTML = eyeOpenSvg;
          btn.setAttribute('aria-label', 'Show Password');
        }
      }
    }
  });

  // Login Form Demo Submit
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value.trim();
      const errorBox = document.getElementById('loginError');

      if (!email || !password) {
        if (errorBox) {
          errorBox.style.display = 'block';
          errorBox.textContent = 'Please enter both email and password.';
        }
        return;
      }

      // Demo validation (patient@example.com / demo123 or any valid credentials)
      if (email === 'patient@example.com' && password !== 'demo123') {
        if (errorBox) {
          errorBox.style.display = 'block';
          errorBox.textContent = 'Invalid password. Try demo password: demo123';
        }
        return;
      }

      // Success
      if (errorBox) errorBox.style.display = 'none';
      const btn = loginForm.querySelector('button[type="submit"]');
      if (btn) btn.textContent = 'Signing in...';

      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 600);
    });
  }

  // Register Form Demo Submit
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pass = document.getElementById('regPassword').value;
      const confirm = document.getElementById('regConfirmPassword').value;
      const errorBox = document.getElementById('registerError');

      if (pass !== confirm) {
        if (errorBox) {
          errorBox.style.display = 'block';
          errorBox.textContent = 'Passwords do not match. Please check again.';
        }
        return;
      }

      if (errorBox) errorBox.style.display = 'none';
      const btn = registerForm.querySelector('button[type="submit"]');
      if (btn) btn.textContent = 'Creating Account...';

      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 600);
    });
  }
}

/* ==========================================================================
   ENT CARE PATHWAY EXPLORER INTERACTIVE TABS (HOME)
   ========================================================================== */
function initRoutineSimulator() {
  const tabs = document.querySelectorAll('#routineTabs .sim-tab-btn');
  if (!tabs.length) return;

  const data = {
    ear: {
      badge: "Otology & Audiology Care",
      title: "Ear & Hearing Diagnostic Pathway",
      steps: [
        { time: "Step 01", title: "Digital Video Otoscopy", desc: "High-definition visualization of the ear canal and tympanic membrane." },
        { time: "Step 02", title: "Comprehensive Pure-Tone Audiometry", desc: "Soundproof booth hearing threshold evaluation and tympanometry." },
        { time: "Step 03", title: "Balance & Tinnitus Assessment", desc: "Targeted vestibular screening for vertigo, ringing, or ear fullness." },
        { time: "Step 04", title: "Tailored Treatment & Report Sync", desc: "Clear diagnosis, prescriptions, and audiogram uploaded to your patient portal." }
      ],
      time: "30 Mins",
      score: "98%",
      ratio: "HD Digital",
      check: "Same Day",
      highlight: '"Early audiological screening and gentle microsuction restore clarity and prevent chronic ear complications."'
    },
    nose: {
      badge: "Rhinology & Sinus Care",
      title: "Nasal & Sinus Relief Pathway",
      steps: [
        { time: "Step 01", title: "Nasal Airway & Allergy Review", desc: "Detailed evaluation of chronic congestion, facial pressure, and triggers." },
        { time: "Step 02", title: "Flexible Nasal Endoscopy", desc: "Painless, office-based fiberoptic exam to inspect sinus drainage pathways." },
        { time: "Step 03", title: "Targeted Imaging & Allergy Panel", desc: "Low-dose sinus CT review or skin-prick testing when clinically indicated." },
        { time: "Step 04", title: "Medical or Minimally Invasive Plan", desc: "Targeted nasal sprays, biologics, or balloon sinuplasty options." }
      ],
      time: "35 Mins",
      score: "96%",
      ratio: "Fiberoptic",
      check: "24 Hours",
      highlight: '"Precision nasal endoscopy identifies the root cause of recurring sinusitis, polyps, and nasal obstruction."'
    },
    throat: {
      badge: "Laryngology & Voice Care",
      title: "Throat, Swallowing & Voice Pathway",
      steps: [
        { time: "Step 01", title: "Vocal & Throat Symptom Intake", desc: "Assessment of hoarseness, sore throat, tonsil issues, or swallowing difficulty." },
        { time: "Step 02", title: "Videostroboscopy & Laryngoscopy", desc: "Real-time imaging of vocal fold vibration and pharyngeal structures." },
        { time: "Step 03", title: "Sleep Apnea & Airway Screening", desc: "Evaluation of snoring, enlarged tonsils, or airway narrowing." },
        { time: "Step 04", title: "Prescription & Voice Therapy Plan", desc: "Immediate digital prescriptions, care instructions, and follow-up schedule." }
      ],
      time: "40 Mins",
      score: "97%",
      ratio: "4K Scope",
      check: "Portal Sync",
      highlight: '"Advanced laryngoscopy gives patients immediate visual clarity on vocal cord health and throat conditions."'
    }
  };

  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      btn.classList.add('active');

      const specialty = btn.getAttribute('data-grade');
      const item = data[specialty];
      if (!item) return;

      const badgeEl = document.getElementById('simGradeBadge');
      const titleEl = document.getElementById('simTitle');
      const timeEl = document.getElementById('metricTime');
      const scoreEl = document.getElementById('metricScore');
      const ratioEl = document.getElementById('metricRatio');
      const checkEl = document.getElementById('metricCheck');
      const highlightEl = document.getElementById('simHighlightText');
      const stepsList = document.getElementById('simStepsList');

      if (badgeEl) badgeEl.textContent = item.badge;
      if (titleEl) titleEl.textContent = item.title;
      if (timeEl) timeEl.textContent = item.time;
      if (scoreEl) scoreEl.textContent = item.score;
      if (ratioEl) ratioEl.textContent = item.ratio;
      if (checkEl) checkEl.textContent = item.check;
      if (highlightEl) highlightEl.textContent = item.highlight;

      if (stepsList) {
        stepsList.innerHTML = item.steps.map((s, idx) => `
          <div class="sim-step-item ${idx === 1 ? 'active-step' : ''}">
            <div class="sim-step-time">${s.time}</div>
            <div class="sim-step-dot"></div>
            <div class="sim-step-info">
              <h4>${s.title}</h4>
              <p>${s.desc}</p>
            </div>
          </div>
        `).join('');
      }
    });
  });
}

/* ==========================================================================
   10. ANIMATED STATS COUNTER (INCREASES FROM 0)
   ========================================================================== */
function initStatsCounter() {
  const statElements = document.querySelectorAll('.js-stat-counter');
  if (!statElements.length) return;

  const animateElement = (el) => {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    const target = parseFloat(el.getAttribute('data-target') || '0');
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const isComma = el.getAttribute('data-format') === 'comma';
    const duration = 1800;
    const startTime = performance.now();

    const frame = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth ease-out cubic curve
      const ease = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.round(ease * target);

      const formatted = isComma ? currentVal.toLocaleString('en-US') : currentVal;
      el.textContent = `${prefix}${formatted}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        const finalFormatted = isComma ? target.toLocaleString('en-US') : target;
        el.textContent = `${prefix}${finalFormatted}${suffix}`;
      }
    };

    requestAnimationFrame(frame);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          statElements.forEach(el => animateElement(el));
          obs.disconnect();
        }
      });
    }, { threshold: 0.15 });

    const container = document.getElementById('aboutStatsSection') || statElements[0].closest('section');
    if (container) {
      observer.observe(container);
    } else {
      statElements.forEach(el => animateElement(el));
    }
  } else {
    statElements.forEach(el => animateElement(el));
  }
}

/* ==========================================================================
   11. INTERACTIVE TIMELINE ANIMATION (CENTER LINE WITH 2 SIDES)
   ========================================================================== */
function initTimelineAnimation() {
  const timelineItems = document.querySelectorAll('[data-timeline-item]');
  if (!timelineItems.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });

    timelineItems.forEach(item => observer.observe(item));
  } else {
    timelineItems.forEach(item => item.classList.add('in-view'));
  }
}

/* ==========================================================================
   12. GLOBAL SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const targets = document.querySelectorAll(
    '.section-header, .card, .program-card, .tutor-card, .pathway-row-card, .doctor-dossier-card, .quality-anchor-card, .quality-item-card, .consult-step-card, .pricing-card, ' +
    '.testimonial-card, .lab-card, .bento-card, .stat-card, .faq-item, .split-grid > *'
  );
  if (!targets.length) return;

  targets.forEach((el) => {
    // Skip elements inside hero sections that already have dedicated hero animations
    if (el.closest('.hero, .hero-fullscreen, .page-hero')) return;

    el.classList.add('ent-reveal');

    // Stagger siblings inside grids
    const parent = el.parentElement;
    if (parent && /grid|matrix|cards|list/i.test(parent.className)) {
      const siblings = Array.from(parent.children).filter(c => c.matches(
        '.card, .program-card, .tutor-card, .pathway-row-card, .doctor-dossier-card, .quality-item-card, .consult-step-card, .pricing-card, .testimonial-card, .lab-card, .bento-card, .stat-card'
      ));
      const idx = siblings.indexOf(el);
      if (idx > 0) {
        el.style.setProperty('--reveal-delay', `${Math.min(idx * 75, 375)}ms`);
      }
    }
  });

  const revealEls = document.querySelectorAll('.ent-reveal');
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('ent-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('ent-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  revealEls.forEach(el => observer.observe(el));
}

/* ==========================================================================
   13. TWO-TIER CLINICAL HOSPITAL TOPBAR
   ========================================================================== */
function initClinicTopbar() {
  const header = document.querySelector('header.header');
  if (!header || header.querySelector('.clinic-topbar')) return;

  const topbar = document.createElement('div');
  topbar.className = 'clinic-topbar';
  topbar.innerHTML = `
    <div class="container clinic-topbar-inner">
      <div class="clinic-topbar-left">
        <span class="clinic-topbar-item">
          <span class="clinic-topbar-dot"></span>
          Same-Day ENT Consults Open
        </span>
        <span class="clinic-topbar-item">Mon–Sat: 8:00 AM – 7:00 PM</span>
        <span class="clinic-topbar-item">24/7 ENT Triage: (555) 234-8910</span>
      </div>
      <div class="clinic-topbar-right">
        <span class="clinic-topbar-item">420 Meridian Medical Plaza</span>
        <button type="button" class="clinic-topbar-link js-topbar-book">Book ENT Visit →</button>
      </div>
      <div class="clinic-topbar-dup" aria-hidden="true">
        <span class="clinic-topbar-item">
          <span class="clinic-topbar-dot"></span>
          Same-Day ENT Consults Open
        </span>
        <span class="clinic-topbar-item">Mon–Sat: 8:00 AM – 7:00 PM</span>
        <span class="clinic-topbar-item">24/7 ENT Triage: (555) 234-8910</span>
        <span class="clinic-topbar-item">420 Meridian Medical Plaza</span>
        <button type="button" class="clinic-topbar-link js-topbar-book" tabindex="-1">Book ENT Visit →</button>
      </div>
    </div>
  `;

  header.insertBefore(topbar, header.firstChild);

  topbar.querySelectorAll('.js-topbar-book').forEach((bookLink) => {
    bookLink.addEventListener('click', () => {
      const existingBookBtn = document.querySelector('.js-book-btn');
      if (existingBookBtn) {
        existingBookBtn.click();
      } else {
        window.location.href = 'contact.html';
      }
    });
  });
}

/* ==========================================================================
   14. INTERACTIVE DOCTOR SPOTLIGHT (DOCTORS PAGE)
   ========================================================================== */
function initDoctorSpotlight() {
  const wrap = document.getElementById('doctorSpotlight');
  if (!wrap) return;

  const items = wrap.querySelectorAll('.doctor-selector-item');
  const card = document.getElementById('doctorSpotlightCard');
  const img = document.getElementById('spotlightImg');
  const exp = document.getElementById('spotlightExp');
  const spec = document.getElementById('spotlightSpec');
  const nameEl = document.getElementById('spotlightName');
  const bio = document.getElementById('spotlightBio');
  const tags = document.getElementById('spotlightTags');
  const bookBtn = document.getElementById('spotlightBookBtn');

  items.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('active')) return;
      items.forEach(i => {
        i.classList.remove('active');
        i.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      if (card) card.classList.add('is-switching');
      setTimeout(() => {
        if (img) {
          img.src = btn.dataset.img || '';
          img.alt = btn.dataset.name || '';
        }
        if (exp) exp.textContent = btn.dataset.exp || '';
        if (spec) spec.textContent = btn.dataset.spec || '';
        if (nameEl) nameEl.textContent = btn.dataset.name || '';
        if (bio) bio.textContent = btn.dataset.bio || '';
        if (tags) {
          const list = (btn.dataset.tags || '').split(',').filter(Boolean);
          tags.innerHTML = list.map(t => `<span>${t.trim()}</span>`).join('');
        }
        if (bookBtn) {
          bookBtn.setAttribute('data-session', btn.dataset.name || '');
          bookBtn.textContent = btn.dataset.btn || 'Book Appointment →';
        }
        if (card) card.classList.remove('is-switching');
      }, 140);
    });
  });
}

/* ==========================================================================
   15. INTERACTIVE 5-STEP CLINICAL WORKFLOW STEPPER (HOME PAGE)
   ========================================================================== */
function initWorkflowStepper() {
  const wrap = document.getElementById('clinicalWorkflow');
  if (!wrap) return;

  const btns = Array.from(wrap.querySelectorAll('.workflow-step-btn'));
  const fill = document.getElementById('workflowRailFill');
  const card = document.getElementById('workflowDetailCard');
  const img = document.getElementById('workflowImg');
  const stepBadge = document.getElementById('workflowStepBadge');
  const timeBadge = document.getElementById('workflowTimeBadge');
  const kicker = document.getElementById('workflowKicker');
  const title = document.getElementById('workflowTitle');
  const desc = document.getElementById('workflowDesc');
  const points = document.getElementById('workflowPoints');
  const prevBtn = document.getElementById('workflowPrevBtn');
  const nextBtn = document.getElementById('workflowNextBtn');

  let current = 0;

  const setStep = (idx) => {
    if (idx < 0 || idx >= btns.length) return;
    current = idx;
    const btn = btns[idx];

    btns.forEach((b, i) => {
      b.classList.toggle('active', i === idx);
      b.classList.toggle('completed', i < idx);
      b.setAttribute('aria-selected', i === idx ? 'true' : 'false');
    });

    if (fill) {
      fill.style.width = `${(idx / (btns.length - 1)) * 100}%`;
    }
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) nextBtn.disabled = idx === btns.length - 1;

    if (card) card.classList.add('is-switching');
    setTimeout(() => {
      if (img) {
        img.src = btn.dataset.img || '';
        img.alt = btn.dataset.title || '';
      }
      if (stepBadge) stepBadge.textContent = `Step 0${idx + 1} of 0${btns.length}`;
      if (timeBadge) timeBadge.textContent = btn.dataset.time || '';
      if (kicker) kicker.textContent = btn.dataset.kicker || '';
      if (title) title.textContent = btn.dataset.title || '';
      if (desc) desc.textContent = btn.dataset.desc || '';
      if (points) {
        const list = (btn.dataset.points || '').split(',').filter(Boolean);
        points.innerHTML = list.map(p => `<li>${p.trim()}</li>`).join('');
      }
      if (card) card.classList.remove('is-switching');
    }, 140);
  };

  btns.forEach((btn, idx) => btn.addEventListener('click', () => setStep(idx)));
  if (prevBtn) prevBtn.addEventListener('click', () => setStep(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => setStep(current + 1));
}

/* ==========================================================================
   16. EDITORIAL NO-CARD PILLARS INTERACTION (HOME 2)
   ========================================================================== */
function initPillarsEditorial() {
  const wrap = document.getElementById('pillarsEditorial');
  if (!wrap) return;

  const rows = wrap.querySelectorAll('.pillar-editorial-row');
  const stage = document.getElementById('pillarStage');
  const img = document.getElementById('pillarStageImg');
  const num = document.getElementById('pillarStageNum');
  const caption = document.getElementById('pillarStageCaption');
  const points = document.getElementById('pillarStagePoints');

  const activate = (row) => {
    if (row.classList.contains('active')) return;
    rows.forEach(r => r.classList.remove('active'));
    row.classList.add('active');

    if (stage) stage.classList.add('is-switching');
    setTimeout(() => {
      if (img) {
        img.src = row.dataset.img || '';
        img.alt = row.dataset.title || '';
      }
      if (num) num.textContent = `Pillar ${row.dataset.num || ''}`;
      if (caption) caption.textContent = row.dataset.caption || '';
      if (points) points.textContent = row.dataset.points || '';
      if (stage) stage.classList.remove('is-switching');
    }, 120);
  };

  rows.forEach((row) => {
    row.addEventListener('mouseenter', () => activate(row));
    row.addEventListener('click', () => activate(row));
  });
}

/* ==========================================================================
   17. INTERACTIVE PATIENT PORTAL PREVIEW TABS (HOME 1)
   ========================================================================== */
function initPortalPreviewTabs() {
  const card = document.getElementById('portalPreviewCard');
  if (!card) return;

  const tabs = card.querySelectorAll('.portal-tab-btn');
  const panes = card.querySelectorAll('.portal-preview-pane');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.portalTab;
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      panes.forEach(p => {
        p.classList.toggle('active', p.dataset.portalPane === target);
      });
    });
  });
}

/* ==========================================================================
   18. EDITORIAL PATIENT TESTIMONIAL SLIDER (HOME 2)
   ========================================================================== */
function initTestimonialSlider() {
  const wrap = document.getElementById('testimonialSlider');
  if (!wrap) return;

  const slides = [
    {
      tag: 'Otology & Audiology Visit',
      quote: '"Dr. Chen diagnosed my persistent ear fullness in one visit. Being able to download my audiogram and refill my prescription from the Patient Portal was seamless."',
      img: 'assets/newimage/9.jpg',
      name: 'Sarah Morgan',
      role: 'Otology Patient'
    },
    {
      tag: 'Rhinology & Sinus Care',
      quote: '"After years of chronic sinus headaches, Dr. Brooks performed a gentle nasal endoscopy and tailored a treatment plan that finally let me breathe clearly."',
      img: 'assets/newimage/18.jpg',
      name: 'Marcus Kelly',
      role: 'Sinus Care Patient'
    },
    {
      tag: 'Laryngology & Voice Lab',
      quote: '"As a teacher, losing my voice was terrifying. Dr. Shah\'s videostroboscopy exam and vocal therapy plan restored my voice within three weeks."',
      img: 'assets/newimage/12.jpg',
      name: 'Elena Rodriguez',
      role: 'Voice & Throat Patient'
    }
  ];

  const card = document.getElementById('testimonialSlideCard');
  const tag = document.getElementById('testimonialTag');
  const quote = document.getElementById('testimonialQuote');
  const avatar = document.getElementById('testimonialAvatar');
  const nameEl = document.getElementById('testimonialName');
  const role = document.getElementById('testimonialRole');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  const dots = wrap.querySelectorAll('.testimonial-dot');

  let idx = 0;

  const go = (nextIdx) => {
    idx = (nextIdx + slides.length) % slides.length;
    const s = slides[idx];
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));

    if (card) card.classList.add('is-switching');
    setTimeout(() => {
      if (tag) tag.textContent = s.tag;
      if (quote) quote.textContent = s.quote;
      if (avatar) {
        avatar.src = s.img;
        avatar.alt = s.name;
      }
      if (nameEl) nameEl.textContent = s.name;
      if (role) role.textContent = s.role;
      if (card) card.classList.remove('is-switching');
    }, 140);
  };

  if (prevBtn) prevBtn.addEventListener('click', () => go(idx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => go(idx + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
}

/* ==========================================================================
   19. SAFETY PROTOCOL INTERACTIVE LIST (ABOUT PAGE)
   ========================================================================== */
function initSafetyProtocolList() {
  const list = document.getElementById('safetyProtocolList');
  if (!list) return;

  const items = list.querySelectorAll('.safety-protocol-item');
  items.forEach((item) => {
    item.addEventListener('mouseenter', () => {
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
    item.addEventListener('click', () => {
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });
}

/* ==========================================================================
   20. SERVICES PAGE INTERACTIVE FILMSTRIP PROCEDURE EXPLORER
   ========================================================================== */
function initProcedureFilmstrip() {
  const wrap = document.getElementById('procedureFilmstrip');
  if (!wrap) return;

  const thumbs = wrap.querySelectorAll('.procedure-thumb-btn');
  const stage = document.getElementById('procedureStageCard');
  const img = document.getElementById('procStageImg');
  const pill = document.getElementById('procStagePill');
  const kicker = document.getElementById('procStageKicker');
  const title = document.getElementById('procStageTitle');
  const desc = document.getElementById('procStageDesc');
  const dur = document.getElementById('procStageDuration');
  const prep = document.getElementById('procStagePrep');
  const bookBtn = document.getElementById('procStageBookBtn');

  thumbs.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('active')) return;
      thumbs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      if (stage) stage.classList.add('is-switching');
      setTimeout(() => {
        if (img) {
          img.src = btn.dataset.img || '';
          img.alt = btn.dataset.title || '';
        }
        if (pill) pill.textContent = btn.dataset.pill || '';
        if (kicker) kicker.textContent = btn.dataset.kicker || '';
        if (title) title.textContent = btn.dataset.title || '';
        if (desc) desc.textContent = btn.dataset.desc || '';
        if (dur) dur.textContent = btn.dataset.duration || '';
        if (prep) prep.textContent = btn.dataset.prep || '';
        if (bookBtn) {
          bookBtn.setAttribute('data-session', btn.dataset.title || '');
        }
        if (stage) stage.classList.remove('is-switching');
      }, 130);
    });
  });
}
