/* ==========================================================================
   DevCraft Hub — Plain ES6+ Interactivity
   - Theme switcher with localStorage persistence
   - Accessible mobile navigation drawer (Escape + focus restore)
   - Dynamic Cohort cards + filter + syllabus modal
   - Resources & Community Hub filtering + search + empty state
   - Client-side newsletter validation
   - Scroll reveal respecting prefers-reduced-motion
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   Editable Content Data
   -------------------------------------------------------------------------- */

const COHORTS = [
  {
    id: 'fullstack-production',
    title: 'Full-Stack Web Engineering Cohort',
    format: 'Live Cohort',
    level: 'Intermediate',
    duration: '12 Weeks · Live',
    status: 'Enrolling Now',
    isFree: false,
    price: '$149',
    priceNote: 'One-time · lifetime access',
    image: 'assets/course-fullstack.jpg',
    imageAlt: 'Minimalist dark geometric graphic representing full-stack web architecture layers',
    summary:
      'Go from UI components to production deployments with authentication, relational databases, testing, and CI/CD pipelines.',
    highlights: [
      'REST API design, auth sessions & role-based access',
      'PostgreSQL schema modeling, indexing & migrations',
      'Dockerized deployments, logging & monitoring basics'
    ],
    syllabus: [
      { week: 'W01–02', topic: 'Modern HTML, CSS architecture & TypeScript foundations' },
      { week: 'W03–05', topic: 'Component engineering, accessible forms & client state' },
      { week: 'W06–08', topic: 'Node.js APIs, validation, auth flows & rate limiting' },
      { week: 'W09–10', topic: 'PostgreSQL transactions, caching with Redis & background jobs' },
      { week: 'W11–12', topic: 'Testing, Docker builds, CI/CD & live capstone demo day' }
    ]
  },
  {
    id: 'ai-backend-systems',
    title: 'AI Engineering & Backend Systems',
    format: 'Self-Paced',
    level: 'Mid to Senior',
    duration: '10 Modules · 42 hrs',
    status: 'New Release',
    isFree: false,
    price: '$119',
    priceNote: 'Includes starter repos',
    image: 'assets/course-ai-backend.jpg',
    imageAlt: 'Dark 3D glass nodes connected by warm amber lines representing backend pipelines and AI systems',
    summary:
      'Design dependable LLM features backed by queues, structured outputs, retrieval pipelines, evals, and cost guardrails.',
    highlights: [
      'Streaming responses, retries & structured JSON schemas',
      'Vector search, hybrid RAG & evaluation harnesses',
      'Queue-based workers, observability & token budgets'
    ],
    syllabus: [
      { week: 'M01–02', topic: 'Model APIs, prompt versioning & strict schema validation' },
      { week: 'M03–04', topic: 'Streaming UX patterns, timeouts & graceful fallbacks' },
      { week: 'M05–06', topic: 'Chunking strategies, embeddings & hybrid retrieval pipelines' },
      { week: 'M07–08', topic: 'Automated evaluation datasets & regression testing' },
      { week: 'M09–10', topic: 'Background workers, caching & production cost dashboards' }
    ]
  },
  {
    id: 'js-git-foundations',
    title: 'JavaScript, Git & Open-Source Track',
    format: 'Free Track',
    level: 'Beginner Friendly',
    duration: '60+ Lessons · Free',
    status: 'Free on YouTube',
    isFree: true,
    price: 'Free',
    priceNote: 'Open access + GitHub labs',
    image: 'assets/course-foundations.jpg',
    imageAlt: 'Dark anodized geometric blocks with warm amber edge light symbolizing software foundations',
    summary:
      'Build rock-solid fundamentals in ES6+ JavaScript, DOM mechanics, Git workflows, and contributing to open-source repos.',
    highlights: [
      'Closures, prototypes, async/await & event loop visuals',
      'Branching, rebasing, pull requests & code reviews',
      '12 guided mini-projects with clean HTML, CSS & JS'
    ],
    syllabus: [
      { week: 'P01', topic: 'Memory model, scope, closures & modern ES6+ syntax' },
      { week: 'P02', topic: 'DOM manipulation, event delegation & accessible widgets' },
      { week: 'P03', topic: 'Promises, async/await, Fetch API & error handling' },
      { week: 'P04', topic: 'Git internals, conflict resolution & PR etiquette' },
      { week: 'P05', topic: 'Publishing your first open-source utility & docs' }
    ]
  }
];

const RESOURCES = [
  {
    id: 'yt-js-runtime',
    category: 'YouTube',
    title: 'How JavaScript Actually Executes',
    metric: '18 videos · 9.5 hrs',
    description: 'Deep visual walkthrough of call stacks, microtasks, closures, memory heaps, and asynchronous patterns.',
    linkLabel: 'Watch playlist',
    url: 'https://youtube.com'
  },
  {
    id: 'yt-backend-blueprint',
    category: 'YouTube',
    title: 'Production Backend API Series',
    metric: '24 videos · 14 hrs',
    description: 'Step-by-step backend build covering auth tokens, pagination, error contracts, logging, and deployment.',
    linkLabel: 'Watch playlist',
    url: 'https://youtube.com'
  },
  {
    id: 'notes-system-design',
    category: 'Notes',
    title: 'Practical System Design Handbook',
    metric: '32 concise guides',
    description: 'Bite-sized visual notes on caching, sharding, queues, rate limiters, idempotency, and load balancers.',
    linkLabel: 'Read notes',
    url: '#about'
  },
  {
    id: 'notes-css-layout',
    category: 'Notes',
    title: 'Modern CSS Grid & Layout Cheatsheet',
    metric: '16 interactive recipes',
    description: 'Copy-ready responsive patterns for fluid typography, sticky headers, auto-fit card grids, and dark theming.',
    linkLabel: 'Browse notes',
    url: '#cohorts'
  },
  {
    id: 'gh-api-starter',
    category: 'GitHub',
    title: 'node-ts-production-starter',
    metric: '4.2k stars · MIT',
    description: 'Opinionated TypeScript backend template with env validation, structured logging, health checks, and tests.',
    linkLabel: 'Explore repo',
    url: 'https://github.com'
  },
  {
    id: 'gh-open-projects',
    category: 'GitHub',
    title: 'build-50-vanilla-projects',
    metric: '6.8k stars · Open',
    description: 'Self-contained HTML, CSS, and ES6+ exercises with accessibility checklists and starter branches.',
    linkLabel: 'Explore repo',
    url: 'https://github.com'
  },
  {
    id: 'discord-guild',
    category: 'Discord',
    title: 'DevCraft Builder Guild',
    metric: '38,000+ members',
    description: 'Daily debugging channels, weekend build sprints, portfolio feedback threads, and live voice Q&A sessions.',
    linkLabel: 'Join community',
    url: '#contact'
  },
  {
    id: 'discord-study-groups',
    category: 'Discord',
    title: 'Accountability Study Rooms',
    metric: 'Weekly check-ins',
    description: 'Small peer groups focused on shipping one deployable feature every Sunday with constructive code reviews.',
    linkLabel: 'View schedule',
    url: '#contact'
  }
];

/* --------------------------------------------------------------------------
   SVG Helpers (no external icon library required)
   -------------------------------------------------------------------------- */

const ICONS = {
  check: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  arrowRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>`,
  YouTube: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
  Notes: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  GitHub: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  Discord: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`
};

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* --------------------------------------------------------------------------
   Theme Toggle (dark default + localStorage)
   -------------------------------------------------------------------------- */

function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const metaTheme = document.getElementById('theme-color-meta');
  if (!toggleBtn) return;

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    const isLight = theme === 'light';
    toggleBtn.setAttribute('aria-pressed', String(isLight));
    toggleBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    if (metaTheme) {
      metaTheme.setAttribute('content', isLight ? '#f8fafc' : '#0a0c10');
    }
    try {
      localStorage.setItem('devcraft-theme', theme);
    } catch {
      /* ignore storage errors in private browsing */
    }
  }

  const initial = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  applyTheme(initial);

  toggleBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

/* --------------------------------------------------------------------------
   Accessible Mobile Drawer
   -------------------------------------------------------------------------- */

function initMobileDrawer() {
  const openBtn = document.getElementById('menu-toggle');
  const closeBtn = document.getElementById('drawer-close');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  if (!openBtn || !closeBtn || !drawer || !backdrop) return;

  let lastFocused = null;
  let closeTimer = null;

  function isOpen() {
    return drawer.classList.contains('is-open');
  }

  function openDrawer() {
    if (closeTimer) clearTimeout(closeTimer);
    lastFocused = document.activeElement;
    drawer.hidden = false;
    backdrop.hidden = false;
    drawer.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');

    requestAnimationFrame(() => {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      closeBtn.focus();
    });
  }

  function closeDrawer({ restoreFocus = true } = {}) {
    if (!isOpen()) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');

    closeTimer = setTimeout(() => {
      drawer.hidden = true;
      backdrop.hidden = true;
    }, 240);

    if (restoreFocus && lastFocused instanceof HTMLElement) {
      lastFocused.focus();
    }
  }

  openBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', () => closeDrawer());
  backdrop.addEventListener('click', () => closeDrawer());

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeDrawer({ restoreFocus: false }));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      event.preventDefault();
      closeDrawer();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 900 && isOpen()) {
      closeDrawer({ restoreFocus: false });
    }
  });
}

/* --------------------------------------------------------------------------
   Featured Cohorts Rendering, Filtering & Syllabus Modal
   -------------------------------------------------------------------------- */

function initCohorts() {
  const grid = document.getElementById('cohort-grid');
  const filterWrap = document.getElementById('cohort-filters');
  const modal = document.getElementById('cohort-modal');
  const modalClose = document.getElementById('modal-close');
  const modalDismiss = document.getElementById('modal-dismiss');
  const modalCta = document.getElementById('modal-cta');
  if (!grid) return;

  let activeFormat = 'All';

  function renderCohorts() {
    const items = activeFormat === 'All'
      ? COHORTS
      : COHORTS.filter((c) => c.format === activeFormat);

    grid.innerHTML = items.map((cohort) => {
      const bullets = cohort.highlights
        .map((line) => `<li>${ICONS.check}<span>${escapeHtml(line)}</span></li>`)
        .join('');

      return `
        <article class="cohort-card">
          <div class="cohort-thumb-wrap">
            <img
              src="${escapeHtml(cohort.image)}"
              alt="${escapeHtml(cohort.imageAlt)}"
              width="1344"
              height="756"
              class="cohort-thumb"
              loading="lazy"
              decoding="async"
            >
            <span class="thumb-overlay-label font-mono">${escapeHtml(cohort.format)}</span>
            <span class="thumb-status font-mono ${cohort.isFree ? 'is-free' : ''}">${escapeHtml(cohort.status)}</span>
          </div>
          <div class="cohort-body">
            <div class="cohort-meta-row font-mono">
              <span class="cohort-level">${escapeHtml(cohort.level)}</span>
              <span>${escapeHtml(cohort.duration)}</span>
            </div>
            <h3 class="cohort-title">${escapeHtml(cohort.title)}</h3>
            <p class="cohort-desc">${escapeHtml(cohort.summary)}</p>
            <ul class="syllabus-list">${bullets}</ul>
            <div class="cohort-footer">
              <div class="cohort-price">
                <span class="price-value font-mono">${escapeHtml(cohort.price)}</span>
                <span class="price-note">${escapeHtml(cohort.priceNote)}</span>
              </div>
              <button
                type="button"
                class="btn ${cohort.isFree ? 'btn-secondary' : 'btn-primary'} btn-sm"
                data-open-syllabus="${escapeHtml(cohort.id)}"
              >
                View Syllabus
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function openSyllabusModal(cohortId) {
    if (!modal) return;
    const cohort = COHORTS.find((c) => c.id === cohortId);
    if (!cohort) return;

    document.getElementById('modal-format').textContent = `${cohort.format} · ${cohort.level}`;
    document.getElementById('modal-title').textContent = cohort.title;
    document.getElementById('modal-summary').textContent = cohort.summary;
    document.getElementById('modal-price').textContent = `${cohort.price} · ${cohort.priceNote}`;

    document.getElementById('modal-meta').innerHTML = `
      <span class="meta-pill">${escapeHtml(cohort.duration)}</span>
      <span class="meta-pill">${escapeHtml(cohort.status)}</span>
      <span class="meta-pill">${escapeHtml(cohort.level)}</span>
    `;

    document.getElementById('modal-syllabus').innerHTML = cohort.syllabus
      .map(
        (row) => `
          <li>
            <span class="week-tag font-mono">${escapeHtml(row.week)}</span>
            <span>${escapeHtml(row.topic)}</span>
          </li>
        `
      )
      .join('');

    if (modalCta) {
      modalCta.textContent = cohort.isFree ? 'Start Free Track' : 'Get Early Invite';
    }

    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }
  }

  function closeModal() {
    if (!modal) return;
    if (typeof modal.close === 'function') {
      modal.close();
    } else {
      modal.removeAttribute('open');
    }
  }

  grid.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-open-syllabus]');
    if (btn) {
      openSyllabusModal(btn.getAttribute('data-open-syllabus'));
    }
  });

  if (modal && modalClose && modalDismiss) {
    modalClose.addEventListener('click', closeModal);
    modalDismiss.addEventListener('click', closeModal);
    modalCta?.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
  }

  if (filterWrap) {
    filterWrap.addEventListener('click', (event) => {
      const pill = event.target.closest('[data-cohort-filter]');
      if (!pill) return;

      activeFormat = pill.getAttribute('data-cohort-filter') || 'All';
      filterWrap.querySelectorAll('[data-cohort-filter]').forEach((btn) => {
        const active = btn === pill;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      renderCohorts();
    });
  }

  renderCohorts();
}

/* --------------------------------------------------------------------------
   Resources & Community Hub Filtering + Search + Empty State
   -------------------------------------------------------------------------- */

function initResources() {
  const grid = document.getElementById('resource-grid');
  const filterWrap = document.getElementById('resource-filters');
  const searchInput = document.getElementById('resource-search');
  const countEl = document.getElementById('resource-count');
  const emptyEl = document.getElementById('resource-empty');
  const resetBtn = document.getElementById('reset-resources');
  if (!grid || !filterWrap || !emptyEl) return;

  let activeCategory = 'All';
  let query = '';

  function setCategory(category) {
    activeCategory = category;
    filterWrap.querySelectorAll('[data-resource-filter]').forEach((tab) => {
      const active = tab.getAttribute('data-resource-filter') === category;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderResources();
  }

  function renderResources() {
    const q = query.trim().toLowerCase();
    const filtered = RESOURCES.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery = !q
        || item.title.toLowerCase().includes(q)
        || item.description.toLowerCase().includes(q)
        || item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (countEl) {
      const label = filtered.length === 1 ? 'resource' : 'resources';
      countEl.textContent = `Showing ${filtered.length} ${label}${activeCategory !== 'All' ? ` in ${activeCategory}` : ''}${q ? ` matching "${query.trim()}"` : ''}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    grid.innerHTML = filtered.map((item) => {
      const isExternal = /^https?:\/\//.test(item.url);
      const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `
        <article class="resource-card">
          <div class="resource-top">
            <span class="resource-badge font-mono">
              ${ICONS[item.category] || ''}
              <span>${escapeHtml(item.category)}</span>
            </span>
            <span class="resource-metric font-mono">${escapeHtml(item.metric)}</span>
          </div>
          <h3 class="resource-title">${escapeHtml(item.title)}</h3>
          <p class="resource-desc">${escapeHtml(item.description)}</p>
          <a href="${escapeHtml(item.url)}" class="resource-link"${attrs}>
            <span>${escapeHtml(item.linkLabel)}</span>
            ${ICONS.arrowRight}
          </a>
        </article>
      `;
    }).join('');
  }

  filterWrap.addEventListener('click', (event) => {
    const tab = event.target.closest('[data-resource-filter]');
    if (!tab) return;
    setCategory(tab.getAttribute('data-resource-filter') || 'All');
  });

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      query = event.target.value;
      renderResources();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      query = '';
      if (searchInput) searchInput.value = '';
      setCategory('All');
      searchInput?.focus();
    });
  }

  // Allow header/footer/hero links with data-jump-filter to switch the active tab
  document.querySelectorAll('[data-jump-filter]').forEach((link) => {
    link.addEventListener('click', () => {
      const target = link.getAttribute('data-jump-filter');
      if (target) setCategory(target);
    });
  });

  renderResources();
}

/* --------------------------------------------------------------------------
   Newsletter Form Validation
   -------------------------------------------------------------------------- */

function initNewsletterForm() {
  const form = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('newsletter-email');
  const feedback = document.getElementById('newsletter-feedback');
  const submitBtn = document.getElementById('newsletter-submit');
  if (!form || !emailInput || !feedback || !submitBtn) return;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFeedback(message, type) {
    feedback.textContent = message;
    feedback.classList.remove('is-error', 'is-success');
    emailInput.classList.remove('is-error', 'is-success');
    if (type === 'error') {
      feedback.classList.add('is-error');
      emailInput.classList.add('is-error');
      emailInput.setAttribute('aria-invalid', 'true');
    } else if (type === 'success') {
      feedback.classList.add('is-success');
      emailInput.classList.add('is-success');
      emailInput.setAttribute('aria-invalid', 'false');
    } else {
      emailInput.removeAttribute('aria-invalid');
    }
  }

  emailInput.addEventListener('input', () => {
    if (feedback.classList.contains('is-error')) {
      setFeedback('', 'clear');
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = emailInput.value.trim();

    if (!value) {
      setFeedback('Please enter your email address before subscribing.', 'error');
      emailInput.focus();
      return;
    }

    if (!emailPattern.test(value)) {
      setFeedback('Please enter a valid email address (for example, name@domain.com).', 'error');
      emailInput.focus();
      return;
    }

    setFeedback(`You are in! Confirmed ${value} for the Sunday engineering dispatch.`, 'success');
    emailInput.value = '';
    submitBtn.textContent = 'Subscribed';
    setTimeout(() => {
      submitBtn.textContent = 'Subscribe';
    }, 3200);
  });
}

/* --------------------------------------------------------------------------
   Scroll Reveal (respects prefers-reduced-motion)
   -------------------------------------------------------------------------- */

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Active Navigation Highlighting & Dynamic Year
   -------------------------------------------------------------------------- */

function initNavigationHighlight() {
  const links = document.querySelectorAll('.desktop-nav .nav-link[href^="#"]');
  const sections = ['about', 'cohorts', 'resources', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((link) => {
          const href = link.getAttribute('href');
          const matches = href === `#${id}`;
          link.classList.toggle('is-active', matches);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileDrawer();
  initCohorts();
  initResources();
  initNewsletterForm();
  initScrollReveal();
  initNavigationHighlight();
  initFooterYear();
});
