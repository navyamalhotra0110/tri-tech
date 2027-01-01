/* ==========================================================================
   TRI-TECH 2027 — INSTITUTIONAL NAVIGATION, EVENT SWITCHER & UI ENGINE
   Restrained, accessible, zero decorative particle/glow scripts.
   ========================================================================== */

(function (window, document) {
  'use strict';

  function getRoot() { return document.body.getAttribute('data-root') || ''; }
  function getSite() { return document.body.getAttribute('data-site') || 'portal'; }
  function getPage() {
    return document.body.getAttribute('data-page') ||
      (window.location.pathname.split('/').pop() || 'index.html').replace(/\.html$/i, '').toLowerCase();
  }

  function renderNavbar() {
    const mount = document.getElementById('navbar-mount');
    if (!mount) return;

    const root = getRoot();
    const site = getSite();
    const page = getPage();
    const cfg = window.TriTechStorage ? window.TriTechStorage.getConfig() : null;
    const deadlineText = (cfg && cfg.registrationDeadlineText) ? cfg.registrationDeadlineText : '15 January 2027';

    const siteLabels = {
      portal: 'Main Portal',
      aiml: 'AI/ML · IIT Roorkee',
      cybersecurity: 'Cyber · Doon Univ.',
      datascience: 'Data Sci · NIT UK'
    };

    const switcherHtml = `
      <div class="site-switcher" id="site-switcher">
        <button type="button" class="switcher-btn" id="switcher-toggle" aria-expanded="false" aria-label="Switch Event Website">
          <span class="switcher-dot"></span>
          <span class="sw-text">${siteLabels[site] || 'Switch Event'}</span>
          <i class="fa-solid fa-chevron-down" style="font-size:0.6rem;"></i>
        </button>
        <ul class="switcher-menu">
          <li><a class="${site === 'portal' ? 'current' : ''}" href="${root}index.html"><span class="sw-badge sw-portal"></span><span><strong>TRI-TECH 2027 Portal</strong><small>30 January – 2 February 2027</small></span></a></li>
          <li><a class="${site === 'aiml' ? 'current' : ''}" href="${root}events/aiml/index.html"><span class="sw-badge sw-aiml"></span><span><strong>AI/ML Hackathon</strong><small>IIT Roorkee · 30 Jan 2027</small></span></a></li>
          <li><a class="${site === 'cybersecurity' ? 'current' : ''}" href="${root}events/cybersecurity/index.html"><span class="sw-badge sw-cyber"></span><span><strong>Cybersecurity Hackathon</strong><small>Doon University · 31 Jan – 1 Feb</small></span></a></li>
          <li><a class="${site === 'datascience' ? 'current' : ''}" href="${root}events/datascience/index.html"><span class="sw-badge sw-ds"></span><span><strong>Data Science Hackathon</strong><small>NIT Uttarakhand · 1–2 Feb 2027</small></span></a></li>
        </ul>
      </div>
    `;

    let navItemsHtml = '';
    let regHref = `${root}registration.html`;

    if (site === 'portal') {
      const active = function (p) { return page === p ? 'active' : ''; };
      navItemsHtml = `
        <li><a class="nav-link ${active('index')}" href="${root}index.html">Home</a></li>
        <li><a class="nav-link ${active('about')}" href="${root}about.html">About TRI-TECH</a></li>
        <li class="nav-dropdown" id="events-dropdown">
          <a class="nav-link" href="#" id="events-dropdown-toggle" aria-expanded="false">
            Events <i class="fa-solid fa-chevron-down" style="font-size:0.62rem;"></i>
          </a>
          <ul class="nav-dropdown-menu">
            <li><a href="${root}events/aiml/index.html"><span><strong>AI/ML Hackathon</strong><span class="dd-sub">IIT Roorkee · 30 Jan 2027</span></span><small>Open</small></a></li>
            <li><a href="${root}events/cybersecurity/index.html"><span><strong>Cybersecurity Hackathon</strong><span class="dd-sub">Doon University · 31 Jan – 1 Feb</span></span><small>24 Hrs</small></a></li>
            <li><a href="${root}events/datascience/index.html"><span><strong>Data Science Hackathon</strong><span class="dd-sub">NIT Uttarakhand · 1–2 Feb 2027</span></span><small>Open</small></a></li>
          </ul>
        </li>
        <li><a class="nav-link ${active('grand-finale')}" href="${root}grand-finale.html">Grand Finale</a></li>
        <li><a class="nav-link ${active('faq')}" href="${root}faq.html">FAQ</a></li>
        <li><a class="nav-link ${active('contact')}" href="${root}contact.html">Contact/Enquiry</a></li>
      `;
    } else {
      regHref = `registration.html`;
      const sData = window.TriTechData && window.TriTechData.SITES[site];
      const ddItems = sData ? sData.dropdown : [];
      navItemsHtml = `
        <li><a class="nav-link ${page === 'index' ? 'active' : ''}" href="index.html">Home</a></li>
        <li class="nav-dropdown" id="events-dropdown">
          <a class="nav-link ${page !== 'index' && page !== 'registration' ? 'active' : ''}" href="#" id="events-dropdown-toggle" aria-expanded="false">
            Event Details <i class="fa-solid fa-chevron-down" style="font-size:0.62rem;"></i>
          </a>
          <ul class="nav-dropdown-menu dd-two-col">
            ${ddItems.map(function (item) {
              return `<li><a class="${page === item.page ? 'active' : ''}" href="${item.href}"><span><i class="fa-solid ${item.icon}" style="width:16px;color:var(--accent);margin-right:6px;"></i><strong>${item.label}</strong></span></a></li>`;
            }).join('')}
          </ul>
        </li>
      `;
    }

    const identityChip = site !== 'portal' && window.TriTechData && window.TriTechData.SITES[site]
      ? `<span class="nav-event-chip">${window.TriTechData.SITES[site].shortName} · ${window.TriTechData.SITES[site].institution.replace(', Dehradun', '')}</span>`
      : '';

    mount.innerHTML = `
      <div class="urgency-ribbon" id="urgency-ribbon" role="region" aria-label="Event Notice">
        <span><strong>TRI-TECH 2027</strong> — 30 January – 2 February 2027</span>
        <span class="rib-sep">|</span>
        <span>Registration Window: Open till <strong>${deadlineText}</strong> (first-come, first-served where applicable)</span>
      </div>

      <header class="site-header" id="site-header">
        <div class="container navbar">
          <div class="brand-group">
            <a href="${root}index.html" class="brand-link" aria-label="TRI-TECH 2027 Central Portal">
              <img src="${root}assets/logos/tritech-logo.svg" alt="TRI-TECH 2027" class="brand-logo" />
              <span class="brand-text">
                <span class="brand-name">TRI-TECH <span>2027</span></span>
                <span class="brand-sub">Think · Code · Innovate</span>
              </span>
            </a>
            ${identityChip}
          </div>

          <nav aria-label="Primary navigation">
            <ul class="nav-links" id="nav-links">
              ${navItemsHtml}
              <li class="mobile-only-item">${switcherHtml.replace('id="site-switcher"', 'class="site-switcher"').replace('id="switcher-toggle"', '')}</li>
            </ul>
          </nav>

          <div class="nav-actions">
            <div class="desktop-switcher-wrap">${switcherHtml}</div>
            <a href="${regHref}" class="btn btn-primary btn-sm">Register</a>
            <button class="nav-toggle" id="nav-toggle" aria-label="Toggle navigation menu" aria-expanded="false">
              <i class="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>
      </header>
    `;

    const header = document.getElementById('site-header');
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');
    const ddToggle = document.getElementById('events-dropdown-toggle');
    const ddParent = document.getElementById('events-dropdown');
    const swToggle = document.getElementById('switcher-toggle');
    const swParent = document.getElementById('site-switcher');

    function syncBannerHeight() {
      const rib = document.getElementById('urgency-ribbon');
      if (rib) document.documentElement.style.setProperty('--banner-height', rib.offsetHeight + 'px');
    }
    syncBannerHeight();
    window.addEventListener('resize', syncBannerHeight, { passive: true });

    window.addEventListener('scroll', function () {
      if (header) header.classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });

    if (toggle && links) {
      toggle.addEventListener('click', function () {
        const isOpen = links.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
      });
    }
    if (ddToggle && ddParent) {
      ddToggle.addEventListener('click', function (e) {
        e.preventDefault();
        const isOpen = ddParent.classList.toggle('open');
        ddToggle.setAttribute('aria-expanded', String(isOpen));
      });
    }
    if (swToggle && swParent) {
      swToggle.addEventListener('click', function (e) {
        e.preventDefault();
        const isOpen = swParent.classList.toggle('open');
        swToggle.setAttribute('aria-expanded', String(isOpen));
      });
    }
    document.addEventListener('click', function (e) {
      if (ddParent && !ddParent.contains(e.target)) { ddParent.classList.remove('open'); if (ddToggle) ddToggle.setAttribute('aria-expanded', 'false'); }
      if (swParent && !swParent.contains(e.target)) { swParent.classList.remove('open'); if (swToggle) swToggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  function renderFooter() {
    const mount = document.getElementById('footer-mount');
    if (!mount) return;
    const root = getRoot();

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <a href="${root}index.html" class="brand-link mb-3">
                <img src="${root}assets/logos/tritech-logo.svg" alt="TRI-TECH 2027" class="brand-logo" />
                <span class="brand-text">
                  <span class="brand-name">TRI-TECH <span>2027</span></span>
                  <span class="brand-sub">Think · Code · Innovate</span>
                </span>
              </a>
              <p class="text-sm text-muted mt-3" style="max-width:340px;">
                Three independent university hackathons across IIT Roorkee, Doon University, and NIT Uttarakhand.
              </p>
              <p class="text-xs text-muted mt-3">30 January – 2 February 2027 · Uttarakhand, India</p>
            </div>

            <div class="footer-col">
              <h4>Hackathons</h4>
              <ul class="footer-links">
                <li><a href="${root}events/aiml/index.html">AI/ML — IIT Roorkee</a></li>
                <li><a href="${root}events/cybersecurity/index.html">Cybersecurity — Doon University</a></li>
                <li><a href="${root}events/datascience/index.html">Data Science — NIT Uttarakhand</a></li>
                <li><a href="${root}grand-finale.html">Grand Finale</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Portal</h4>
              <ul class="footer-links">
                <li><a href="${root}index.html">Home</a></li>
                <li><a href="${root}about.html">About TRI-TECH</a></li>
                <li><a href="${root}faq.html">Common FAQs</a></li>
                <li><a href="${root}contact.html">Contact / Enquiry</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Registration</h4>
              <ul class="footer-links">
                <li><a href="${root}registration.html">Register for an Event</a></li>
                <li><a href="${root}payment.html">Payment Submission</a></li>
                <li><a href="${root}confirmation.html">Acknowledgement &amp; PDF</a></li>
                <li><a href="${root}faq.html#policies">Policies &amp; Conduct</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; 2027 TRI-TECH 2027. All rights reserved.</span>
            <span>Organising Unit: Tech Innovation Club, Doon University</span>
          </div>
        </div>
      </footer>
    `;
  }

  function renderSponsorsDirectory() {
    const mount = document.getElementById('confirmed-sponsors-mount');
    if (!mount || !window.TriTechData || !window.TriTechData.ALL_SPONSORS) return;

    const root = getRoot();
    const esc = window.TriTechStorage ? window.TriTechStorage.escapeHtml : function (x) { return x; };
    mount.innerHTML = `
      <div class="sponsors-logo-grid">
        ${window.TriTechData.ALL_SPONSORS.map(function (s) {
          return `
            <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" class="sponsor-logo-card" aria-label="${esc(s.name)} — ${esc(s.category)}">
              <div class="logo-stage">
                <img src="${root}${esc(s.logo)}" alt="${esc(s.name)} official logo" loading="lazy" />
              </div>
              <div class="sponsor-meta">
                <span class="sponsor-brand-name">${esc(s.name)}</span>
                <span class="sponsor-category-badge">${esc(s.category)}</span>
              </div>
            </a>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderHostInstitutions() {
    const mount = document.getElementById('host-institutions-mount');
    if (!mount || !window.TriTechData || !window.TriTechData.HOST_INSTITUTIONS) return;

    const root = getRoot();
    const esc = window.TriTechStorage ? window.TriTechStorage.escapeHtml : function (x) { return x; };
    mount.innerHTML = `
      <div class="institutions-logo-grid">
        ${window.TriTechData.HOST_INSTITUTIONS.map(function (u) {
          return `
            <article class="institution-card">
              <a href="${esc(u.url)}" target="_blank" rel="noopener noreferrer" class="univ-logo-stage" aria-label="${esc(u.fullName)}">
                <img src="${root}${esc(u.logo)}" alt="${esc(u.name)} logo" loading="lazy" />
              </a>
              <div>
                <h3 style="font-size:1.15rem;">${esc(u.name)}</h3>
                <p class="text-xs text-muted mt-1">${esc(u.fullName)}</p>
              </div>
              <p class="text-sm" style="color:var(--accent);font-weight:500;">${esc(u.eventName)} · ${esc(u.dates)}</p>
              <div class="flex flex-wrap justify-center gap-2 mt-1">
                <a href="${root}${esc(u.eventHref)}" class="btn btn-outline btn-sm">Event Page</a>
                <a href="${esc(u.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Official Site</a>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  function initCountdown() {
    const d = document.getElementById('cd-days');
    const h = document.getElementById('cd-hours');
    const m = document.getElementById('cd-mins');
    const s = document.getElementById('cd-secs');
    if (!d || !h || !m || !s) return;
    const target = new Date(d.getAttribute('data-target') || '2027-01-30T09:00:00+05:30').getTime();
    function pad(n) { return String(Math.max(0, n)).padStart(2, '0'); }
    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) { d.textContent = h.textContent = m.textContent = s.textContent = '00'; return; }
      d.textContent = pad(Math.floor(diff / 86400000));
      h.textContent = pad(Math.floor((diff % 86400000) / 3600000));
      m.textContent = pad(Math.floor((diff % 3600000) / 60000));
      s.textContent = pad(Math.floor((diff % 60000) / 1000));
    }
    tick(); setInterval(tick, 1000);
  }

  function initAccordions() {
    document.querySelectorAll('.faq-question').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const item = btn.closest('.faq-item');
        const ans = item.querySelector('.faq-answer');
        const isOpen = item.classList.contains('open');
        const list = item.closest('.faq-list');
        if (list) {
          list.querySelectorAll('.faq-item.open').forEach(function (o) {
            if (o !== item) { o.classList.remove('open'); o.querySelector('.faq-answer').style.maxHeight = null; }
          });
        }
        if (isOpen) { item.classList.remove('open'); ans.style.maxHeight = null; }
        else { item.classList.add('open'); ans.style.maxHeight = ans.scrollHeight + 'px'; }
      });
    });
  }

  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (group) {
      const buttons = group.querySelectorAll('.tab-btn');
      const scope = group.closest('section') || document;
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const targetId = btn.getAttribute('data-tab-target');
          buttons.forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          scope.querySelectorAll('.tab-panel').forEach(function (p) { p.classList.toggle('active', p.id === targetId); });
        });
      });
    });
  }

  function initBackToTop() {
    let btt = document.getElementById('back-to-top');
    if (!btt) {
      btt = document.createElement('button');
      btt.id = 'back-to-top';
      btt.setAttribute('aria-label', 'Scroll to top');
      btt.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
      btt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
      document.body.appendChild(btt);
    }
    window.addEventListener('scroll', function () {
      btt.classList.toggle('visible', window.scrollY > 420);
    }, { passive: true });
  }

  function showToast(message, type) {
    let container = document.getElementById('toast-container');
    if (!container) { container = document.createElement('div'); container.id = 'toast-container'; document.body.appendChild(container); }
    const toast = document.createElement('div');
    toast.className = 'toast ' + (type || 'info');
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function () { toast.style.opacity = '0'; setTimeout(function () { toast.remove(); }, 250); }, 3600);
  }

  function hydrateDynamicPrizes() {
    if (!window.TriTechStorage) return;
    const prizes = window.TriTechStorage.getPrizes();
    const total = prizes.reduce(function (s, p) { return s + (Number(p.amount) || 0); }, 0);
    document.querySelectorAll('[data-prize-total]').forEach(function (el) { el.textContent = window.TriTechStorage.formatINR(total) + '+'; });
    const mount = document.getElementById('dynamic-prizes-grid');
    if (!mount) return;
    const esc = window.TriTechStorage.escapeHtml;
    mount.innerHTML = prizes.map(function (p) {
      return `<article class="glass-card prize-card"><span class="prize-rank">${esc(p.position)}</span><h3>${esc(p.title)}</h3><div class="prize-amount">${window.TriTechStorage.formatINR(p.amount)}</div><p class="text-xs text-muted mt-2">${esc(p.perks)}</p></article>`;
    }).join('');
  }

  function hydrateDynamicSchedule() {
    if (!window.TriTechStorage) return;
    const mount = document.getElementById('dynamic-schedule-body');
    if (!mount) return;
    const list = window.TriTechStorage.getSchedule();
    const esc = window.TriTechStorage.escapeHtml;
    function render(filter) {
      const items = filter && filter !== 'all' ? list.filter(function (s) { return s.track === filter; }) : list;
      mount.innerHTML = items.map(function (s) {
        return `<tr><td><strong>${esc(s.day)}</strong><div class="text-xs text-muted">${esc(s.date)}</div></td><td class="font-mono text-sm" style="white-space:nowrap;">${esc(s.time)}</td><td><strong>${esc(s.title)}</strong></td><td class="text-muted">${esc(s.venue)}</td><td><span class="status-pill">${esc(s.status)}</span></td></tr>`;
      }).join('');
    }
    render('all');
    document.querySelectorAll('[data-schedule-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-schedule-filter]').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        render(btn.getAttribute('data-schedule-filter'));
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderNavbar();
    renderFooter();
    renderHostInstitutions();
    renderSponsorsDirectory();
    initCountdown();
    initBackToTop();
    initAccordions();
    initTabs();
    hydrateDynamicPrizes();
    hydrateDynamicSchedule();
  });

  window.TriTechUI = {
    showToast: showToast,
    hydrateDynamicPrizes: hydrateDynamicPrizes,
    hydrateDynamicSchedule: hydrateDynamicSchedule,
    initAccordions: initAccordions
  };
})(window, document);
