/**
 * GYM FITNESS — Main Interactive JavaScript
 * Pure Vanilla JS (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndNavigation();
  initScrollReveal();
  initCounters();
  initServiceModal();
  initProgramFilters();
  initMembershipButtons();
  initBmiCalculator();
  initGalleryLightbox();
  initContactForm();
  initImageFallbacks();
  updateFooterYear();
});

/* ==========================================================================
   1. Sticky Header, Mobile Menu & Active Nav Highlighting
   ========================================================================== */
function initHeaderAndNavigation() {
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const navLinksContainer = document.getElementById('navLinks');
  const navLinks = document.querySelectorAll('.nav-link');

  const closeMenu = () => {
    if (!menuToggle || !navLinksContainer) return;
    menuToggle.classList.remove('open');
    navLinksContainer.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinksContainer.classList.toggle('open');
      menuToggle.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // Close mobile drawer when clicking any link inside it
  document.querySelectorAll('#navLinks a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Close mobile drawer on Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  // Header shadow on scroll
  const handleScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Active section highlight
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const href = link.getAttribute('href');
              link.classList.toggle('active', href === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
}

/* ==========================================================================
   2. Scroll Reveal Animations
   ========================================================================== */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
}

/* ==========================================================================
   3. Hero Statistics Animated Counters
   ========================================================================== */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = Number(el.dataset.target || 0);
    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(eased * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const counterObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
}

/* ==========================================================================
   4. Services "Learn More" Modal
   ========================================================================== */
const SERVICE_DETAILS = {
  'weight-training': {
    tag: 'FREE WEIGHTS & RESISTANCE',
    title: 'Weight Training',
    description:
      'Build balanced strength and muscular endurance across our expansive free-weight floor featuring calibrated Olympic barbells, dumbbells up to 60 kg, and biomechanically tuned cable stations.',
    bullets: [
      'Dedicated power racks and deadlift platforms',
      'Form coaching for squat, press, row, and hinge patterns',
      'Suitable for beginners through competitive lifters'
    ]
  },
  'personal-training': {
    tag: '1-ON-1 COACHING',
    title: 'Personal Training',
    description:
      'Partner with a certified GYM FITNESS coach who designs every session around your body, schedule, injury history, and performance milestones.',
    bullets: [
      'Comprehensive initial movement & fitness assessment',
      'Custom weekly workout split and progress tracking',
      'Habit, recovery, and nutrition accountability'
    ]
  },
  'cardio-training': {
    tag: 'AEROBIC & CONDITIONING',
    title: 'Cardio Training',
    description:
      'Boost VO2 max, stamina, and heart health in a dedicated cardio zone stocked with commercial treadmills, curved sprint trainers, rowers, and stair climbers.',
    bullets: [
      'Low-impact and high-output endurance options',
      'Heart-rate zone intervals and steady-state blocks',
      'Integrated performance tracking displays'
    ]
  },
  'muscle-building': {
    tag: 'HYPERTROPHY SPECIALIZATION',
    title: 'Muscle Building',
    description:
      'Target lean muscle growth using structured hypertrophy splits, controlled eccentric tempo, and progressive overload tailored to your frame.',
    bullets: [
      'Push/Pull/Legs and Upper/Lower split templates',
      'Plate-loaded isolation machines for peak contraction',
      'Protein & recovery guidance for consistent gains'
    ]
  },
  'weight-loss': {
    tag: 'METABOLIC FAT LOSS',
    title: 'Weight Loss',
    description:
      'Burn body fat efficiently without sacrificing hard-earned muscle through resistance circuits, metabolic conditioning, and sustainable lifestyle coaching.',
    bullets: [
      'Calorie-torching strength + cardio circuit pairings',
      'Weekly check-ins and realistic nutrition targets',
      'Joint-friendly scaling for every starting fitness level'
    ]
  },
  'strength-training': {
    tag: 'MAXIMAL POWER',
    title: 'Strength Training',
    description:
      'Increase your absolute force production and athletic resilience through periodized barbell programming and focused accessory strength work.',
    bullets: [
      'Periodized load progression on core compound lifts',
      'Core bracing, speed work, and lockout mechanics',
      'Chalk-friendly lifting bays and competition benches'
    ]
  },
  'yoga-flexibility': {
    tag: 'MOBILITY & RECOVERY',
    title: 'Yoga and Flexibility',
    description:
      'Unlock tight hips, shoulders, and thoracic spine mobility while lowering stress through guided breathwork and dynamic stretching sessions.',
    bullets: [
      'Improves squat depth, posture, and overhead stability',
      'Guided recovery sessions after heavy training days',
      'Calm, clean studio floor with mats and props provided'
    ]
  },
  'crossfit-training': {
    tag: 'FUNCTIONAL HIIT',
    title: 'CrossFit Training',
    description:
      'Push your work capacity in high-energy functional conditioning workouts combining kettlebells, battle ropes, sled pushes, box jumps, and barbell complexes.',
    bullets: [
      'Coach-led small-group intensity with scalable weights',
      'Builds agility, grit, speed, and full-body conditioning',
      'Dedicated turf lane and functional rig setup'
    ]
  }
};

function initServiceModal() {
  const modal = document.getElementById('serviceModal');
  const tagEl = document.getElementById('serviceModalTag');
  const titleEl = document.getElementById('serviceModalTitle');
  const descEl = document.getElementById('serviceModalDesc');
  const bulletsEl = document.getElementById('serviceModalBullets');
  const joinBtn = document.getElementById('serviceModalJoinBtn');

  if (!modal) return;

  const openModal = (serviceKey) => {
    const data = SERVICE_DETAILS[serviceKey];
    if (!data) return;

    tagEl.textContent = data.tag;
    titleEl.textContent = data.title;
    descEl.textContent = data.description;
    bulletsEl.innerHTML = data.bullets.map((item) => `<li>${item}</li>`).join('');

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.learn-more-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.service));
  });

  modal.querySelectorAll('[data-close-modal="serviceModal"]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  if (joinBtn) {
    joinBtn.addEventListener('click', closeModal);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

/* ==========================================================================
   5. Fitness Programs Filter Tabs
   ========================================================================== */
function initProgramFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.program-card');

  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });
}

/* ==========================================================================
   6. Membership Plan Selection -> Pre-fill Contact Form
   ========================================================================== */
function initMembershipButtons() {
  const planSelect = document.getElementById('contactPlan');
  const contactSection = document.getElementById('contact');
  const nameInput = document.getElementById('contactName');

  document.querySelectorAll('.select-plan-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedPlan = btn.dataset.plan;
      if (planSelect && selectedPlan) {
        planSelect.value = selectedPlan;
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      setTimeout(() => {
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 500);
    });
  });
}

/* ==========================================================================
   7. Interactive BMI Calculator
   ========================================================================== */
function initBmiCalculator() {
  const form = document.getElementById('bmiForm');
  const heightInput = document.getElementById('bmiHeight');
  const weightInput = document.getElementById('bmiWeight');
  const errorEl = document.getElementById('bmiError');
  const valueEl = document.getElementById('bmiValue');
  const categoryEl = document.getElementById('bmiCategory');
  const markerEl = document.getElementById('bmiMarker');
  const explanationEl = document.getElementById('bmiExplanation');
  const resetBtn = document.getElementById('bmiResetBtn');

  if (!form) return;

  const getBmiSummary = (bmi) => {
    if (bmi < 18.5) {
      return {
        label: 'Underweight',
        className: 'underweight',
        explanation:
          'Your BMI is below 18.5 (Underweight). Focus on progressive strength training and a calorie-surplus nutrition plan to build healthy lean mass.'
      };
    }
    if (bmi < 25) {
      return {
        label: 'Normal weight',
        className: 'normal',
        explanation:
          'Your BMI falls between 18.5 and 24.9 (Normal weight). Maintain a balanced blend of resistance training, cardio conditioning, and recovery.'
      };
    }
    if (bmi < 30) {
      return {
        label: 'Overweight',
        className: 'overweight',
        explanation:
          'Your BMI falls between 25.0 and 29.9 (Overweight). Pairing our Fat Loss Program with consistent strength work can help improve body composition.'
      };
    }
    return {
      label: 'Obesity',
      className: 'obesity',
      explanation:
        'Your BMI is 30.0 or higher (Obesity). Starting with low-impact cardio, Beginner Fitness coaching, and steady nutrition habits is a great first step.'
    };
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    errorEl.textContent = '';

    const heightCm = parseFloat(heightInput.value);
    const weightKg = parseFloat(weightInput.value);

    if (!heightCm || heightCm < 80 || heightCm > 260) {
      errorEl.textContent = 'Please enter a valid height between 80 cm and 260 cm.';
      heightInput.focus();
      return;
    }

    if (!weightKg || weightKg < 20 || weightKg > 300) {
      errorEl.textContent = 'Please enter a valid weight between 20 kg and 300 kg.';
      weightInput.focus();
      return;
    }

    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    const rounded = bmi.toFixed(1);
    const summary = getBmiSummary(bmi);

    valueEl.textContent = rounded;
    categoryEl.textContent = summary.label;
    categoryEl.className = `bmi-category-pill ${summary.className}`;
    explanationEl.textContent = summary.explanation;

    // Map BMI (12 to 40) onto the 0% - 100% scale bar
    const clampedPercent = Math.min(Math.max(((bmi - 12) / (40 - 12)) * 100, 2), 98);
    markerEl.style.left = `${clampedPercent}%`;
    markerEl.classList.add('visible');
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      errorEl.textContent = '';
      valueEl.textContent = '--';
      categoryEl.textContent = 'Enter details above';
      categoryEl.className = 'bmi-category-pill';
      markerEl.classList.remove('visible');
      explanationEl.textContent =
        'Enter your height (cm) and weight (kg) to receive your BMI score and a simple training recommendation.';
    });
  }
}

/* ==========================================================================
   8. Gallery Lightbox Enlargement
   ========================================================================== */
function initGalleryLightbox() {
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const modal = document.getElementById('lightboxModal');
  const imgEl = document.getElementById('lightboxImg');
  const captionEl = document.getElementById('lightboxCaption');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  if (!galleryItems.length || !modal) return;

  let currentIndex = 0;

  const showImage = (index) => {
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentIndex];
    const img = item.querySelector('img');
    const title = item.querySelector('figcaption strong')?.textContent || img.alt;
    const tag = item.querySelector('.gallery-tag')?.textContent || '';

    imgEl.src = img.src;
    imgEl.alt = img.alt;
    captionEl.textContent = tag ? `${tag} — ${title}` : title;
  };

  const openLightbox = (index) => {
    showImage(index);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
    item.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(index);
      }
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => showImage(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showImage(currentIndex + 1));

  modal.querySelectorAll('[data-close-modal="lightboxModal"]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  document.addEventListener('keydown', (event) => {
    if (modal.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
    if (event.key === 'ArrowRight') showImage(currentIndex + 1);
  });
}

/* ==========================================================================
   9. Contact Form Validation & Demo Submission
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const phoneInput = document.getElementById('contactPhone');
  const messageInput = document.getElementById('contactMessage');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const phoneError = document.getElementById('phoneError');
  const messageError = document.getElementById('messageError');
  const successBox = document.getElementById('formSuccess');

  if (!form) return;

  const clearErrors = () => {
    nameError.textContent = '';
    emailError.textContent = '';
    phoneError.textContent = '';
    messageError.textContent = '';
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();
    successBox.hidden = true;

    let isValid = true;
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const phoneVal = phoneInput.value.trim();
    const messageVal = messageInput.value.trim();

    if (nameVal.length < 2) {
      nameError.textContent = 'Please enter your full name (at least 2 characters).';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
      emailError.textContent = 'Please enter a valid email address.';
      isValid = false;
    }

    const phoneDigits = phoneVal.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      phoneError.textContent = 'Please enter a valid phone number (7–15 digits).';
      isValid = false;
    }

    if (messageVal.length < 10) {
      messageError.textContent = 'Please enter a message of at least 10 characters.';
      isValid = false;
    }

    if (!isValid) return;

    // Demo submission success feedback (no backend connected)
    successBox.hidden = false;
    form.reset();
  });
}

/* ==========================================================================
   10. Offline/Broken Image Fallback + Dynamic Year
   ========================================================================== */
function initImageFallbacks() {
  const fallbackSvg =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#141419"/>
            <stop offset="100%" stop-color="#08080a"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#g)"/>
        <rect x="0" y="488" width="800" height="12" fill="#e11d48"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-weight="bold" font-size="34" letter-spacing="4">GYM FITNESS</text>
      </svg>`
    );

  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = 'true';
      img.src = fallbackSvg;
    });
  });
}

function updateFooterYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
