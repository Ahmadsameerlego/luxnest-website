/**
 * LUXTNEST - Main Interactive Script
 * Header Scroll, Language Toggle (EN/AR), Lightbox, Counters, Filters & Form Validation
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Language State Management
  initLanguageSystem();

  // 2. Navigation Header & Mobile Drawer
  initNavigation();

  // 3. Animated Counters (Intersection Observer)
  initCounters();

  // 4. Project Filters (Projects Page)
  initProjectFilters();

  // 5. Dynamic Project Details Page Loader
  initProjectDetailsPage();

  // 6. Gallery Lightbox Modal
  initLightbox();

  // 7. Contact Form & Toast Notification
  initContactForm();

  // 8. Highlight Active Page Nav Link
  highlightActiveNav();
});

/* --------------------------------------------------------------------------
   1. Language Switcher (EN / AR) & Translation Engine
   -------------------------------------------------------------------------- */
let currentLang = localStorage.getItem('luxtnest_lang') || 'en';

function initLanguageSystem() {
  const langToggleBtn = document.getElementById('langToggle');
  const langToggleMobile = document.getElementById('langToggleMobile');

  applyLanguage(currentLang);

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'ar' : 'en';
      localStorage.setItem('luxtnest_lang', currentLang);
      applyLanguage(currentLang);
    });
  }

  if (langToggleMobile) {
    langToggleMobile.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'ar' : 'en';
      localStorage.setItem('luxtnest_lang', currentLang);
      applyLanguage(currentLang);
    });
  }
}

function applyLanguage(lang) {
  const html = document.documentElement;
  const t = LUXTNEST_DATA.translations[lang];

  if (lang === 'ar') {
    html.setAttribute('dir', 'rtl');
    html.setAttribute('lang', 'ar');
    html.classList.add('rtl-mode');
  } else {
    html.setAttribute('dir', 'ltr');
    html.setAttribute('lang', 'en');
    html.classList.remove('rtl-mode');
  }

  // Update language toggle button label
  const toggleBtns = document.querySelectorAll('.lang-switch-text');
  toggleBtns.forEach(btn => {
    btn.textContent = lang === 'en' ? 'AR' : 'EN';
  });

  // Translate elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = t[key];
      } else {
        // Handle newlines if needed
        el.innerHTML = t[key].replace(/\n/g, '<br>');
      }
    }
  });

  // Translate custom elements with data-en / data-ar attributes
  document.querySelectorAll('[data-en][data-ar]').forEach(el => {
    const text = lang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    el.innerHTML = text.replace(/\n/g, '<br>');
  });

  // Re-render dynamic pages if applicable (e.g. project details or project grid)
  if (document.getElementById('pdContent')) {
    renderProjectDetails(currentLang);
  }

  if (document.getElementById('projectsMasonryGrid')) {
    renderProjectsCatalog(currentLang);
  }
}

/* --------------------------------------------------------------------------
   2. Navigation Header & Mobile Drawer
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.querySelector('.header');
  const hamburger = document.querySelector('.hamburger');
  const mobileOverlay = document.querySelector('.mobile-nav-overlay');

  // Sticky transparent to solid header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (hamburger && mobileOverlay) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileOverlay.classList.toggle('active');
      document.body.style.overflow = mobileOverlay.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile overlay on nav link click
    mobileOverlay.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }
}

function highlightActiveNav() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* --------------------------------------------------------------------------
   3. Animated Counters (Intersection Observer)
   -------------------------------------------------------------------------- */
function initCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  let animated = false;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statNumbers.forEach(numEl => {
          const target = parseInt(numEl.getAttribute('data-target') || '0');
          const suffix = numEl.getAttribute('data-suffix') || '';
          animateSingleCounter(numEl, target, suffix);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    observer.observe(statsSection);
  }
}

function animateSingleCounter(el, target, suffix) {
  let count = 0;
  const duration = 1800; // ms
  const stepTime = 30;
  const increment = Math.ceil(target / (duration / stepTime));

  const timer = setInterval(() => {
    count += increment;
    if (count >= target) {
      count = target;
      clearInterval(timer);
    }
    el.textContent = count + suffix;
  }, stepTime);
}

/* --------------------------------------------------------------------------
   4. Project Filters (Projects Page)
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const masonryContainer = document.getElementById('projectsMasonryGrid');
  if (!masonryContainer) return;

  renderProjectsCatalog(currentLang, 'all');

  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filterKey = btn.getAttribute('data-filter');
      renderProjectsCatalog(currentLang, filterKey);
    });
  });
}

function renderProjectsCatalog(lang, filter = 'all') {
  const container = document.getElementById('projectsMasonryGrid');
  if (!container) return;

  let list = LUXTNEST_DATA.projects;
  if (filter !== 'all') {
    list = list.filter(p => p.categoryKey === filter);
  }

  container.innerHTML = list.map(project => {
    const name = lang === 'ar' ? project.nameAr : project.nameEn;
    const category = lang === 'ar' ? project.categoryAr : project.categoryEn;
    const location = lang === 'ar' ? project.locationAr : project.locationEn;
    const viewText = lang === 'ar' ? LUXTNEST_DATA.translations.ar.viewProject : LUXTNEST_DATA.translations.en.viewProject;

    return `
      <a href="project-details.html?id=${project.id}" class="project-card">
        <div class="project-card-image">
          <img src="${project.thumbnail}" alt="${name}" loading="lazy" />
        </div>
        <div class="project-card-info">
          <div>
            <h3 class="project-card-name">${name}</h3>
            <div class="project-card-meta">
              <span>${category}</span>
              <span>${location}</span>
            </div>
          </div>
          <span class="project-card-year">${project.year}</span>
        </div>
      </a>
    `;
  }).join('');
}

/* --------------------------------------------------------------------------
   5. Dynamic Project Details Page Renderer
   -------------------------------------------------------------------------- */
function initProjectDetailsPage() {
  const pdContainer = document.getElementById('pdContent');
  if (!pdContainer) return;
  renderProjectDetails(currentLang);
}

function renderProjectDetails(lang) {
  const pdContainer = document.getElementById('pdContent');
  if (!pdContainer) return;

  // Get project ID from URL query param `?id=...` or default to `villa-noura`
  const params = new URLSearchParams(window.location.search);
  const projectId = params.get('id') || 'villa-noura';
  const project = LUXTNEST_DATA.projects.find(p => p.id === projectId) || LUXTNEST_DATA.projects[0];
  const t = LUXTNEST_DATA.translations[lang];

  const name = lang === 'ar' ? project.nameAr : project.nameEn;
  const category = lang === 'ar' ? project.categoryAr : project.categoryEn;
  const location = lang === 'ar' ? project.locationAr : project.locationEn;
  const scope = lang === 'ar' ? project.scopeAr : project.scopeEn;
  const client = lang === 'ar' ? project.clientAr : project.clientEn;
  const tagline = lang === 'ar' ? project.taglineAr : project.taglineEn;
  const overview = lang === 'ar' ? project.overviewAr : project.overviewEn;
  const concept = lang === 'ar' ? project.conceptAr : project.conceptEn;
  const materials = lang === 'ar' ? project.materialsAr : project.materialsEn;

  // Next Project logic
  const currentIndex = LUXTNEST_DATA.projects.findIndex(p => p.id === project.id);
  const nextProj = LUXTNEST_DATA.projects[(currentIndex + 1) % LUXTNEST_DATA.projects.length];
  const nextName = lang === 'ar' ? nextProj.nameAr : nextProj.nameEn;

  pdContainer.innerHTML = `
    <!-- Hero Title Header -->
    <div class="inner-hero">
      <div class="container">
        <span class="badge-tag">${category} • ${location}</span>
        <h1 class="inner-hero-title">${name}</h1>
        <p class="inner-hero-subtitle">${tagline}</p>
      </div>
    </div>

    <!-- Main Project Hero Cover Image -->
    <div class="container" style="margin-top: 2rem;">
      <div class="pd-hero-img">
        <img src="${project.heroImage}" alt="${name}" />
      </div>

      <!-- Meta Info & Overview Grid -->
      <div class="pd-meta-grid">
        <div>
          <h2 class="pd-overview-heading">${t.projectOverview}</h2>
          <p class="pd-overview-text">${overview}</p>
          <div style="margin-top: 2.5rem;">
            <h3 style="font-size: 1.4rem; margin-bottom: 1rem;">${t.conceptTitle}</h3>
            <p style="font-size: 1.05rem; color: var(--text-secondary); line-height: 1.8;">${concept}</p>
          </div>
        </div>

        <div class="pd-info-card">
          <h3 class="pd-info-card-title">${t.projectInfo}</h3>
          <div class="pd-info-row">
            <span class="pd-info-label">${t.client}</span>
            <span class="pd-info-val">${client}</span>
          </div>
          <div class="pd-info-row">
            <span class="pd-info-label">${t.location}</span>
            <span class="pd-info-val">${location}</span>
          </div>
          <div class="pd-info-row">
            <span class="pd-info-label">${t.area}</span>
            <span class="pd-info-val">${project.area}</span>
          </div>
          <div class="pd-info-row">
            <span class="pd-info-label">${t.scope}</span>
            <span class="pd-info-val">${scope}</span>
          </div>
          <div class="pd-info-row">
            <span class="pd-info-label">${t.year}</span>
            <span class="pd-info-val">${project.year}</span>
          </div>
        </div>
      </div>

      <!-- Gallery Grid -->
      <div style="margin-bottom: 4rem;">
        <h2 class="section-title" style="margin-bottom: 2rem;">${t.galleryTitle}</h2>
        <div class="pd-gallery-grid">
          ${project.gallery.map(item => `
            <div class="gallery-item" data-lightbox="${item.url}" data-caption="${lang === 'ar' ? item.titleAr : item.titleEn}">
              <img src="${item.url}" alt="${lang === 'ar' ? item.titleAr : item.titleEn}" />
              <div class="gallery-caption">${lang === 'ar' ? item.titleAr : item.titleEn}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Materials Palette -->
      <div style="margin-bottom: 6rem; background: var(--bg-card); padding: 3rem; border-radius: var(--radius-sm); border: 1px solid var(--border-dark);">
        <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">${t.materialsTitle}</h3>
        <p style="font-size: 0.95rem; color: var(--text-secondary);">Curated tactile finishes specified for this project.</p>
        <div class="materials-wrap">
          ${materials.map(m => `<span class="material-chip">${m}</span>`).join('')}
        </div>
      </div>

      <!-- Next Project Link -->
      <div style="border-top: 1px solid var(--border-dark); padding-top: 3rem; display: flex; align-items: center; justify-content: space-between; margin-bottom: 5rem;">
        <div>
          <span style="font-size: 0.85rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.1em;">${t.nextProject}</span>
          <h4 style="font-size: 1.8rem; margin-top: 0.25rem;">${nextName}</h4>
        </div>
        <a href="project-details.html?id=${nextProj.id}" class="btn btn-outline">
          ${t.nextProject} →
        </a>
      </div>
    </div>
  `;

  // Re-attach lightbox event listeners
  initLightbox();
}

/* --------------------------------------------------------------------------
   6. Gallery Lightbox Modal
   -------------------------------------------------------------------------- */
function initLightbox() {
  const lightboxItems = document.querySelectorAll('[data-lightbox]');
  const modal = document.getElementById('lightboxModal');
  if (!modal) return;

  const modalImg = modal.querySelector('.lightbox-img');
  const closeBtn = modal.querySelector('.lightbox-close');

  lightboxItems.forEach(item => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-lightbox');
      modalImg.src = src;
      modal.classList.add('active');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
}

/* --------------------------------------------------------------------------
   7. Contact Form & Toast Notification
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toastMsg');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate submission success
    form.reset();
    
    if (toast) {
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 4000);
    }
  });
}
