/* ==========================================================================
   TRI-TECH 2027 — DISTINCT EVENT MICROSITE PAGE RENDERER
   Each of the three event websites has its own editorial layout order,
   matching host university logo, allocated sponsors only, and zero leakage.
   ========================================================================== */

(function (window, document) {
  'use strict';

  function render() {
    const mount = document.getElementById('microsite-mount');
    if (!mount || !window.TriTechData) return;

    const siteId = document.body.getAttribute('data-site');
    const pageId = document.body.getAttribute('data-page');
    const root = document.body.getAttribute('data-root') || '../../';
    const site = window.TriTechData.SITES[siteId];
    if (!site) return;

    const esc = window.TriTechStorage.escapeHtml;
    const isCyber = siteId === 'cybersecurity';
    const isAiml = siteId === 'aiml';
    const isDs = siteId === 'datascience';
    const juryForSite = window.TriTechData.JURY_PROFILES.filter(function (j) { return j.tracks.includes(siteId); });
    const hostUniv = (window.TriTechData.HOST_INSTITUTIONS || []).find(function (u) { return u.id === siteId; });
    const eventSponsors = (window.TriTechData.ALL_SPONSORS || []).filter(function (s) { return s.event === siteId; });

    function univBadgeHtml() {
      if (!hostUniv) return '';
      return `
        <a href="${esc(hostUniv.url)}" target="_blank" rel="noopener noreferrer" class="microsite-univ-badge" aria-label="${esc(hostUniv.fullName)}">
          <span class="microsite-univ-logo">
            <img src="${root}${esc(hostUniv.logo)}" alt="${esc(hostUniv.name)} official logo" />
          </span>
          <span>
            <strong>${esc(hostUniv.name)}</strong>
            <span>Host Institution</span>
          </span>
        </a>
      `;
    }

    function pageHero(eyebrow, title, subtitle) {
      return `
        <section class="page-hero">
          <div class="container page-hero-inner">
            <div class="breadcrumb">
              <a href="${root}index.html">TRI-TECH 2027</a> <span>/</span>
              <a href="index.html">${esc(site.shortName)} — ${esc(site.institution)}</a> <span>/</span>
              <span>${esc(eyebrow)}</span>
            </div>
            ${univBadgeHtml()}
            <h1>${title}</h1>
            <p>${subtitle}</p>
          </div>
        </section>
      `;
    }

    function expandableRoundsHtml(openFirst) {
      const rounds = site.rounds || [];
      return `
        <div class="notice-box ${isCyber ? 'danger' : 'warning'} mb-6">
          <i class="fa-solid ${isCyber ? 'fa-shield-halved' : 'fa-circle-info'}"></i>
          <div><strong>${esc(site.stagesLabel)}:</strong> ${esc(site.stagesNote)}</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:14px;">
          ${rounds.map(function (r, idx) {
            return `
              <details class="stage-card" ${(openFirst && idx === 0) ? 'open' : ''}>
                <summary>
                  <div class="round-badge-col">
                    <div class="round-number">${esc(r.num)}</div>
                    <div class="round-time">${esc(r.time)}</div>
                    <div class="round-duration">${esc(r.day)}</div>
                  </div>
                  <div>
                    <div class="flex flex-wrap items-center gap-2 mb-1">
                      <h3 style="font-size:1.15rem;">${esc(r.name)}</h3>
                      <span class="status-pill ${isCyber ? 'status-accent' : 'status-gold'}">${esc(r.badge)}</span>
                    </div>
                    <p class="text-sm text-muted">${esc(r.desc)}</p>
                  </div>
                  <span class="stage-chevron" aria-hidden="true"><i class="fa-solid fa-chevron-down"></i></span>
                </summary>
                <div class="stage-body">
                  <div class="stage-meta-grid">
                    <div class="stage-info-box"><strong class="box-title">Objective</strong>${esc(r.objective)}</div>
                    <div class="stage-info-box"><strong class="box-title">Skills Involved</strong>${esc(r.skills)}</div>
                    <div class="stage-info-box">
                      <strong class="box-title">What Participants Will Do</strong>
                      <ul>${(r.activities || []).map(function (a) { return `<li>${esc(a)}</li>`; }).join('')}</ul>
                    </div>
                    <div class="stage-info-box">
                      <strong class="box-title">Expected Outcome</strong>
                      <p class="mb-3">${esc(r.outcome)}</p>
                      <strong class="box-title">Submission / Presentation</strong>
                      <p>${esc(r.submission)}</p>
                    </div>
                    <div class="stage-info-box" style="grid-column:1 / -1;">
                      <strong class="box-title">Evaluation Process</strong>
                      <p>${esc(r.evaluation)}</p>
                    </div>
                  </div>
                </div>
              </details>
            `;
          }).join('')}
        </div>
      `;
    }

    function scheduleTableHtml() {
      return site.scheduleGroups.map(function (group) {
        return `
          <div class="mb-8">
            <h3 class="mb-3">${esc(group.heading)}</h3>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th style="width:230px;">Time</th><th style="width:280px;">Session</th><th>Details</th></tr></thead>
                <tbody>
                  ${group.items.map(function (item) {
                    return `<tr><td class="font-mono text-sm" style="color:var(--accent);white-space:nowrap;">${esc(item.time)}</td><td><strong>${esc(item.title)}</strong></td><td class="text-muted">${esc(item.detail)}</td></tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      }).join('');
    }

    function scheduleTabbedHtml() {
      return `
        <div class="tabs-bar" data-tabs>
          ${site.scheduleGroups.map(function (g, i) {
            return `<button type="button" class="tab-btn ${i === 0 ? 'active' : ''}" data-tab-target="ds-day-${i}">${esc(g.heading)}</button>`;
          }).join('')}
        </div>
        ${site.scheduleGroups.map(function (g, i) {
          return `
            <div class="tab-panel ${i === 0 ? 'active' : ''}" id="ds-day-${i}">
              <div class="timeline">
                ${g.items.map(function (item) {
                  return `<div class="timeline-item"><span class="timeline-dot"></span><div class="glass-card"><div class="timeline-header"><h4>${esc(item.title)}</h4><span class="timeline-time">${esc(item.time)}</span></div><p class="text-sm text-muted">${esc(item.detail)}</p></div></div>`;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      `;
    }

    function cyberActivitiesHtml() {
      if (!isCyber || !site.activities) return '';
      return `
        <div class="section-header" style="margin-top:52px;margin-bottom:24px;">
          <span class="section-eyebrow">Additional Activities</span>
          <h2 class="section-title">Beyond the Five Rounds</h2>
        </div>
        <div class="grid-3">
          ${site.activities.map(function (a) {
            return `<article class="glass-card"><div class="icon-box"><i class="fa-solid ${esc(a.icon)}"></i></div><h4 class="mb-1">${esc(a.title)}</h4><p class="text-sm text-muted">${esc(a.desc)}</p></article>`;
          }).join('')}
        </div>
      `;
    }

    function juryHtml() {
      return `
        <div class="grid-2">
          ${juryForSite.map(function (j) {
            return `
              <article class="glass-card jury-card-pro">
                <div class="jury-card-head">
                  <div class="jury-avatar-pro">${esc(j.initials)}</div>
                  <div>
                    <h3 style="font-size:1.1rem;">${esc(j.name)}</h3>
                    <div class="text-sm" style="color:var(--accent);font-weight:500;">${esc(j.designation)}</div>
                    <div class="text-xs text-muted">${esc(j.institution)} · ${esc(j.roleNote)}</div>
                  </div>
                </div>
                <ul class="jury-meta-list">
                  <li><i class="fa-solid fa-microchip"></i> <span><strong>Areas of Expertise:</strong> ${esc(j.expertise)}</span></li>
                  ${j.profileUrl ? `<li><i class="fa-solid fa-globe"></i> <a href="${esc(j.profileUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);text-decoration:underline;">Official Institutional Profile</a></li>` : ''}
                </ul>
                <div class="jury-card-foot">
                  <span class="status-pill status-accent">${esc(site.shortName)} Domain Profile</span>
                  <span class="text-xs text-muted">${esc(j.institution)}</span>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `;
    }

    function sponsorHtml() {
      const gridClass = eventSponsors.length === 3 ? 'count-3' : 'count-4';
      return `
        <div class="sponsors-logo-grid ${gridClass}">
          ${eventSponsors.map(function (s) {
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

    let html = '';

    // =========================================================================
    // DISTINCT HOMEPAGE LAYOUTS PER EVENT (No copy-pasted template clone!)
    // =========================================================================
    if (pageId === 'index' && isAiml) {
      // AI/ML — Academic Split Hero + Themes & Schedule Table + Expandable Stages
      html = `
        <section class="hero">
          <div class="hero-bg"><img src="${root}${site.banner}" alt="AI/ML Hackathon at IIT Roorkee" /></div>
          <div class="container hero-grid">
            <div>
              ${univBadgeHtml()}
              <h1 class="hero-title">${esc(site.name)}</h1>
              <p class="hero-subtitle">${esc(site.description)}</p>
              <div class="hero-meta-row">
                <span class="meta-chip"><i class="fa-regular fa-calendar"></i> ${esc(site.dates)}</span>
                <span class="meta-chip"><i class="fa-regular fa-clock"></i> ${esc(site.timing)}</span>
                <span class="meta-chip"><i class="fa-solid fa-location-dot"></i> ${esc(site.institution)}</span>
              </div>
              <div class="hero-cta">
                <a href="registration.html" class="btn btn-primary btn-lg">Register for AI/ML</a>
                <a href="#schedule" class="btn btn-outline btn-lg">View Day Schedule</a>
              </div>
            </div>
            <div class="hero-panel">
              <h3>Key Event Information</h3>
              <ul class="check-list">
                <li><i class="fa-solid fa-building-columns"></i> <span><strong>Venue:</strong> IIT Roorkee, Uttarakhand</span></li>
                <li><i class="fa-regular fa-calendar"></i> <span><strong>Date:</strong> 30 January 2027</span></li>
                <li><i class="fa-solid fa-layer-group"></i> <span><strong>Themes:</strong> 8 AI/ML focus domains</span></li>
                <li><i class="fa-solid fa-diagram-project"></i> <span><strong>Format:</strong> 3 proposed competition stages</span></li>
                <li><i class="fa-solid fa-trophy"></i> <span><strong>Grand Finale:</strong> 2 February 2027</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section class="section" id="schedule">
          <div class="container">
            <div class="section-header">
              <span class="section-eyebrow">30 January 2027</span>
              <h2 class="section-title">Schedule Overview</h2>
              <p class="section-subtitle">Complete single-day schedule from check-in through jury interaction and results.</p>
            </div>
            ${scheduleTableHtml()}
          </div>
        </section>

        <section class="section section-alt" id="stages">
          <div class="container">
            <div class="section-header">
              <span class="section-eyebrow">${esc(site.stagesLabel)}</span>
              <h2 class="section-title">Three-Stage Structure</h2>
              <p class="section-subtitle">Expand each stage to inspect its objective, participant activities, expected outcome, and evaluation approach.</p>
            </div>
            ${expandableRoundsHtml(true)}
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="section-header">
              <span class="section-eyebrow">Research &amp; Application Areas</span>
              <h2 class="section-title">Eight AI/ML Themes</h2>
            </div>
            <div class="grid-4">${site.themes.map(function (t) { return `<div class="theme-card"><span class="theme-num">${esc(t.num)}</span><div><h4>${esc(t.title)}</h4><p>${esc(t.desc)}</p></div></div>`; }).join('')}</div>
          </div>
        </section>

        <section class="section section-alt">
          <div class="container">
            <div class="section-header">
              <span class="section-eyebrow">Allocated Partners</span>
              <h2 class="section-title">AI/ML Sponsors &amp; Partners</h2>
            </div>
            ${sponsorHtml()}
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="section-header">
              <span class="section-eyebrow">Faculty Profiles</span>
              <h2 class="section-title">AI/ML Domain Jury Information</h2>
            </div>
            ${juryHtml()}
          </div>
        </section>
      `;
    }
    else if (pageId === 'index' && isCyber) {
      // Cybersecurity — Tactical Navy Hero + 5 Rounds Front & Center + Activities + Exclusive Hostel/Device Band
      html = `
        <section class="hero">
          <div class="hero-bg"><img src="${root}${site.banner}" alt="Cybersecurity Hackathon at Doon University" /></div>
          <div class="container hero-grid">
            <div>
              ${univBadgeHtml()}
              <h1 class="hero-title">${esc(site.name)}</h1>
              <p class="hero-subtitle">${esc(site.description)}</p>
              <div class="hero-meta-row">
                <span class="meta-chip"><i class="fa-regular fa-calendar"></i> ${esc(site.dates)}</span>
                <span class="meta-chip"><i class="fa-regular fa-clock"></i> 24 Hours (10 AM – 10 AM)</span>
                <span class="meta-chip"><i class="fa-solid fa-users"></i> 4 Participants / Team</span>
              </div>
              <div class="hero-cta">
                <a href="registration.html" class="btn btn-primary btn-lg">Register 4-Member Team</a>
                <a href="#rounds" class="btn btn-outline btn-lg">Inspect Five Rounds</a>
              </div>
            </div>
            <div class="hero-panel">
              <h3>Cybersecurity Key Details</h3>
              <ul class="check-list">
                <li><i class="fa-solid fa-indian-rupee-sign"></i> <span><strong>Registration Fee:</strong> ₹199/participant + tax</span></li>
                <li><i class="fa-solid fa-bed"></i> <span><strong>Hostel (31 Jan – 1 Feb):</strong> ₹1,000/person, incl. mess</span></li>
                <li><i class="fa-solid fa-award"></i> <span><strong>Top 10 Teams:</strong> Free hostel extension (1–2 Feb)</span></li>
                <li><i class="fa-solid fa-lock"></i> <span><strong>Devices:</strong> No phones during rounds; locker room available</span></li>
                <li><i class="fa-solid fa-shield-halved"></i> <span><strong>Scope:</strong> Authorised sandbox environments only</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section class="section" id="rounds">
          <div class="container">
            <div class="section-header">
              <span class="section-eyebrow">24-Hour Competition</span>
              <h2 class="section-title">Five Competition Rounds</h2>
              <p class="section-subtitle">Click any round to read objectives, hands-on activities, skills involved, deliverables, and evaluation criteria.</p>
            </div>
            ${expandableRoundsHtml(true)}
            <div class="glass-card showcase-banner mt-8">
              <span class="status-pill mb-2" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.28);color:var(--accent-dark);">Finalist Showcase</span>
              <h3 class="mb-2">Top 10 Finalist Selection &amp; Showcase</h3>
              <p class="text-sm text-muted">Following Round 5, the Top 10 selected teams proceed to the final showcase, live project demonstrations, and judges’ questioning on 1–2 February 2027, with complimentary hostel extension for 1–2 February at Doon University.</p>
            </div>
            ${cyberActivitiesHtml()}
          </div>
        </section>

        <section class="section section-alt">
          <div class="container">
            <div class="section-header">
              <span class="section-eyebrow">Allocated Partners</span>
              <h2 class="section-title">Cybersecurity Sponsors &amp; Partners</h2>
            </div>
            ${sponsorHtml()}
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="section-header">
              <span class="section-eyebrow">24-Hour Timeline</span>
              <h2 class="section-title">Schedule &amp; Breaks</h2>
            </div>
            ${scheduleTableHtml()}
          </div>
        </section>

        <section class="section section-alt">
          <div class="container">
            <div class="section-header">
              <span class="section-eyebrow">Faculty Profiles</span>
              <h2 class="section-title">Cybersecurity Domain Jury Information</h2>
            </div>
            ${juryHtml()}
          </div>
        </section>
      `;
    }
    else if (pageId === 'index' && isDs) {
      // Data Science — Clean Editorial Hero + Tabbed Two-Day Schedule + 5 Proposed Stages + Compact Themes Grid
      html = `
        <section class="hero">
          <div class="hero-bg"><img src="${root}${site.banner}" alt="Data Science Hackathon at NIT Uttarakhand" /></div>
          <div class="container hero-grid">
            <div>
              ${univBadgeHtml()}
              <h1 class="hero-title">${esc(site.name)}</h1>
              <p class="hero-subtitle">${esc(site.description)}</p>
              <div class="hero-meta-row">
                <span class="meta-chip"><i class="fa-regular fa-calendar"></i> ${esc(site.dates)}</span>
                <span class="meta-chip"><i class="fa-regular fa-clock"></i> Two-Day Programme</span>
                <span class="meta-chip"><i class="fa-solid fa-location-dot"></i> ${esc(site.institution)}</span>
              </div>
              <div class="hero-cta">
                <a href="registration.html" class="btn btn-primary btn-lg">Register for Data Science</a>
                <a href="#schedule" class="btn btn-outline btn-lg">Day 1 &amp; Day 2 Schedule</a>
              </div>
            </div>
            <div class="hero-panel">
              <h3>Event Summary</h3>
              <ul class="check-list">
                <li><i class="fa-solid fa-building-columns"></i> <span><strong>Venue:</strong> NIT Uttarakhand</span></li>
                <li><i class="fa-regular fa-calendar"></i> <span><strong>Day 1:</strong> 1 February 2027 (09:00 AM onwards)</span></li>
                <li><i class="fa-regular fa-calendar-check"></i> <span><strong>Day 2:</strong> 2 February 2027 (09:00 AM – 04:00 PM)</span></li>
                <li><i class="fa-solid fa-chart-line"></i> <span><strong>Themes:</strong> 8 data science domains</span></li>
                <li><i class="fa-solid fa-trophy"></i> <span><strong>Grand Finale:</strong> 2 February 2027</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section class="section" id="schedule">
          <div class="container" style="max-width:940px;">
            <div class="section-header">
              <span class="section-eyebrow">Two-Day Programme</span>
              <h2 class="section-title">Day 1 &amp; Day 2 Schedule</h2>
              <p class="section-subtitle">Switch tabs to inspect the confirmed schedule for 1 February and 2 February 2027.</p>
            </div>
            ${scheduleTabbedHtml()}
          </div>
        </section>

        <section class="section section-alt">
          <div class="container">
            <div class="section-header">
              <span class="section-eyebrow">Analytical Focus Areas</span>
              <h2 class="section-title">Eight Data Science Themes</h2>
            </div>
            <div class="grid-4">${site.themes.map(function (t) { return `<div class="theme-card"><span class="theme-num">${esc(t.num)}</span><div><h4>${esc(t.title)}</h4><p>${esc(t.desc)}</p></div></div>`; }).join('')}</div>
          </div>
        </section>

        <section class="section" id="stages">
          <div class="container">
            <div class="section-header">
              <span class="section-eyebrow">${esc(site.stagesLabel)}</span>
              <h2 class="section-title">Five-Stage Analytical Progression</h2>
            </div>
            ${expandableRoundsHtml(true)}
          </div>
        </section>

        <section class="section section-alt">
          <div class="container">
            <div class="section-header">
              <span class="section-eyebrow">Allocated Partners</span>
              <h2 class="section-title">Data Science Sponsors &amp; Partners</h2>
            </div>
            ${sponsorHtml()}
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="section-header">
              <span class="section-eyebrow">Faculty Profiles</span>
              <h2 class="section-title">Data Science Domain Jury Information</h2>
            </div>
            ${juryHtml()}
          </div>
        </section>
      `;
    }
    // INNER MICROSITE PAGES
    else if (pageId === 'about') {
      html = pageHero('About', `About ${esc(site.name)}`, `${esc(site.institution)} · ${esc(site.dates)}`) + `
        <section class="section"><div class="container grid-2 gap-6 items-start">
          <div class="glass-card"><h2 class="mb-3">Event Overview</h2><p class="text-muted mb-4">${esc(site.description)}</p>
          <ul class="check-list">
            <li><i class="fa-solid fa-location-dot"></i> <span><strong>Institution:</strong> ${esc(site.institution)}, ${esc(site.city)}</span></li>
            <li><i class="fa-regular fa-calendar"></i> <span><strong>Dates:</strong> ${esc(site.dates)}</span></li>
            <li><i class="fa-regular fa-clock"></i> <span><strong>Timing:</strong> ${esc(site.durationLabel)}</span></li>
            <li><i class="fa-solid fa-trophy"></i> <span><strong>Grand Finale:</strong> Common showcase on 2 February 2027</span></li>
          </ul></div>
          <div style="border-radius:10px;overflow:hidden;border:1px solid var(--slate-200);"><img src="${root}${site.banner}" alt="${esc(site.name)}" style="width:100%;aspect-ratio:16/10;object-fit:cover;" /></div>
        </div></section>`;
    }
    else if (pageId === 'themes') {
      html = pageHero('Themes', `${esc(site.shortName)} Themes`, `${esc(site.institution)} · ${esc(site.dates)}`) + `
        <section class="section"><div class="container"><div class="grid-4">${site.themes.map(function (t) { return `<div class="theme-card"><span class="theme-num">${esc(t.num)}</span><div><h4>${esc(t.title)}</h4><p>${esc(t.desc)}</p></div></div>`; }).join('')}</div></div></section>`;
    }
    else if (pageId === 'problem-statements' || pageId === 'rounds') {
      html = pageHero(isCyber ? 'Five Rounds' : 'Stages & Guidelines', `${esc(site.shortName)} ${isCyber ? 'Five Rounds' : 'Competition Stages'}`, `${esc(site.institution)} · ${esc(site.dates)}`) + `
        <section class="section"><div class="container">
          ${expandableRoundsHtml(true)}
          ${site.guidelines ? `<div class="glass-card mt-8"><h3 class="mb-3">Development &amp; Submission Guidelines</h3><ul class="check-list">${site.guidelines.map(function (g) { return `<li><i class="fa-solid fa-check"></i> <span>${esc(g)}</span></li>`; }).join('')}</ul></div>` : ''}
          ${isCyber ? cyberActivitiesHtml() : ''}
        </div></section>`;
    }
    else if (pageId === 'schedule') {
      html = pageHero('Schedule', `${esc(site.shortName)} Schedule`, `${esc(site.institution)} · ${esc(site.dates)}`) + `
        <section class="section"><div class="container" style="max-width:960px;">${isDs ? scheduleTabbedHtml() : scheduleTableHtml()}</div></section>`;
    }
    else if (pageId === 'rules' && isCyber) {
      html = pageHero('Rules & Device Policy', `Cybersecurity Rules &amp; Integrity`, `Guidelines exclusively for Doon University, Dehradun.`) + `
        <section class="section"><div class="container grid-2 gap-6">
          <div class="glass-card featured"><h3 class="mb-3">Device Policy</h3><ul class="check-list">
            <li><i class="fa-solid fa-ban" style="color:#DC2626;"></i> <span>Personal mobile phones are prohibited during designated controlled competition rounds.</span></li>
            <li><i class="fa-solid fa-laptop"></i> <span>Approved laptops are permitted with required chargers and local tools.</span></li>
            <li><i class="fa-solid fa-lock"></i> <span>Secure locker room facility available for personal belongings and prohibited devices.</span></li>
            <li><i class="fa-solid fa-id-card"></i> <span>Printed registration acknowledgement PDF and valid college ID required for entry.</span></li>
          </ul></div>
          <div class="glass-card"><h3 class="mb-3">Ethical Conduct &amp; Academic Integrity</h3><ul class="check-list danger">
            <li><i class="fa-solid fa-xmark"></i> <span>No plagiarism, impersonation, or proxy participation.</span></li>
            <li><i class="fa-solid fa-xmark"></i> <span>No cheating or unauthorised cross-team collaboration.</span></li>
            <li><i class="fa-solid fa-xmark"></i> <span>No unauthorised cyberattacks or external-system testing.</span></li>
            <li><i class="fa-solid fa-check" style="color:#059669;"></i> <span>All testing must remain strictly within authorised sandbox environments.</span></li>
          </ul></div>
        </div></section>`;
    }
    else if (pageId === 'jury') {
      html = pageHero('Jury Profiles', `${esc(site.shortName)} Jury Information`, `Verified public faculty profiles aligned with ${esc(site.shortName)}. Formal participation confirmations are issued by the organisers.`) + `<section class="section"><div class="container">${juryHtml()}</div></section>`;
    }
    else if (pageId === 'sponsors') {
      html = pageHero('Sponsors & Partners', `${esc(site.shortName)} Sponsors &amp; Partners`, `Organisations allocated exclusively to ${esc(site.name)} at ${esc(site.institution)}.`) + `<section class="section"><div class="container">${sponsorHtml()}</div></section>`;
    }
    else if (pageId === 'prizes') {
      const prizes = window.TriTechStorage.getPrizes();
      html = pageHero('Prizes & Goodies', `${esc(site.shortName)} Prizes &amp; Recognition`, `Recognised as part of the TRI-TECH 2027 prize pool.`) + `
        <section class="section"><div class="container">
          <div class="notice-box mb-6"><i class="fa-solid fa-trophy"></i><div>${esc(site.prizesNote)}</div></div>
          <div class="grid-5">${prizes.map(function (p) { return `<article class="glass-card prize-card"><span class="prize-rank">${esc(p.position)}</span><h3>${esc(p.title)}</h3><div class="prize-amount">${window.TriTechStorage.formatINR(p.amount)}</div><p class="text-xs text-muted mt-2">${esc(p.perks)}</p></article>`; }).join('')}</div>
        </div></section>`;
    }
    else if (pageId === 'accommodation') {
      if (isCyber) {
        html = pageHero('Accommodation', `Doon University Hostel &amp; Mess`, `Exclusive accommodation arrangements for Cybersecurity Hackathon participants (31 January – 1 February 2027).`) + `
          <section class="section"><div class="container">
            <div class="notice-box mb-6"><i class="fa-solid fa-envelope-open-text"></i><div>Hostel allocation details will be emailed to registered participants one week before the event.</div></div>
            <div class="grid-3">
              <article class="glass-card featured"><span class="status-pill status-accent mb-2">Standard Stay</span><h3>31 January – 1 February</h3><div class="prize-amount">₹1,000</div><p class="text-sm text-muted">Per person (₹4,000 per 4-member team), including mess.</p></article>
              <article class="glass-card"><span class="status-pill status-success mb-2">Top 10 Teams</span><h3>1–2 February Extension</h3><div class="prize-amount">Complimentary</div><p class="text-sm text-muted">Exclusively for the Top 10 Doon University Cybersecurity finalist teams.</p></article>
              <article class="glass-card"><span class="status-pill mb-2">Check-in</span><h3>Documents Required</h3><p class="text-sm text-muted mt-2">Printed registration confirmation and valid college ID card.</p></article>
            </div>
          </div></section>`;
      } else {
        html = pageHero('Accommodation', `${esc(site.institution)} Accommodation`, `Venue-specific stay guidance for ${esc(site.name)}.`) + `
          <section class="section"><div class="container" style="max-width:780px;"><div class="glass-card featured">
            <h3 class="mb-2">${esc(site.institution)} Accommodation Notice</h3>
            <p class="text-muted mb-4">${esc(site.accommodationNote)}</p>
            <a href="contact.html" class="btn btn-primary">Contact ${esc(site.shortName)} Desk</a>
          </div></div></section>`;
      }
    }
    else if (pageId === 'registration') {
      html = pageHero('Registration', `Register — ${esc(site.name)}`, `${esc(site.institution)} · ${esc(site.dates)}`) + `
        <section class="section"><div class="container" style="max-width:780px;"><div class="glass-card featured">
          <h3 class="mb-3">Registration Summary</h3>
          <ul class="check-list mb-6">
            <li><i class="fa-solid fa-location-dot"></i> <span><strong>Institution / Venue:</strong> ${esc(site.institution)}</span></li>
            <li><i class="fa-regular fa-calendar"></i> <span><strong>Dates:</strong> ${esc(site.dates)}</span></li>
            ${isCyber
              ? `<li><i class="fa-solid fa-users"></i> <span><strong>Team Size:</strong> 4 participants</span></li>
                 <li><i class="fa-solid fa-indian-rupee-sign"></i> <span><strong>Registration Fee:</strong> ₹199 per participant + applicable tax (₹796 + tax per team)</span></li>
                 <li><i class="fa-solid fa-bed"></i> <span><strong>Hostel:</strong> ₹1,000 per person for 31 January – 1 February 2027, including mess</span></li>`
              : `<li><i class="fa-solid fa-ticket"></i> <span><strong>Fee Details:</strong> ${esc(site.feeNote)}</span></li>`
            }
          </ul>
          <a href="${root}registration.html?track=${siteId}" class="btn btn-primary btn-lg w-full">Continue to ${esc(site.shortName)} Registration Form</a>
        </div></div></section>`;
    }
    else if (pageId === 'faq') {
      html = pageHero('FAQs', `${esc(site.shortName)} FAQs`, `Event-specific answers for ${esc(site.institution)}.`) + `
        <section class="section"><div class="container" style="max-width:860px;"><div class="faq-list">${site.faqs.map(function (f) { return `<div class="faq-item"><button class="faq-question"><span>${esc(f.q)}</span><i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">${esc(f.a)}</div></div></div>`; }).join('')}</div></div></section>`;
    }
    else if (pageId === 'contact') {
      html = pageHero('Contact', `${esc(site.shortName)} Contact Desk`, `${esc(site.institution)} · ${esc(site.city)}`) + `
        <section class="section"><div class="container grid-2 gap-6 items-start">
          <div class="glass-card"><h3 class="mb-3">Event Desk</h3><ul class="check-list"><li><i class="fa-solid fa-building-columns"></i> <span><strong>Institution:</strong> ${esc(site.institution)}</span></li><li><i class="fa-solid fa-location-dot"></i> <span><strong>Location:</strong> ${esc(site.city)}</span></li><li><i class="fa-regular fa-calendar"></i> <span><strong>Dates:</strong> ${esc(site.dates)}</span></li></ul></div>
          <div class="glass-card"><h3 class="mb-3">Enquiry Form</h3><form id="microsite-contact-form"><div class="form-group mb-3"><label class="form-label">Name</label><input class="form-control" required placeholder="Full name" /></div><div class="form-group mb-3"><label class="form-label">Email</label><input type="email" class="form-control" required placeholder="you@college.edu" /></div><div class="form-group mb-4"><label class="form-label">Message</label><textarea class="form-control" rows="3" required placeholder="Write your question..."></textarea></div><button type="submit" class="btn btn-primary w-full">Submit Enquiry</button></form></div>
        </div></section>`;
    }
    else if (pageId === 'my-pass') {
      html = pageHero('My Pass', `My Registration Pass`, `Access your saved registration acknowledgement PDF and entry instructions.`) + `
        <section class="section"><div class="container" style="max-width:740px;"><div class="glass-card featured text-center" style="padding:36px;"><h3 class="mb-2">Download &amp; Print Your Acknowledgement</h3><p class="text-muted mb-6">Please carry a printed copy of your registration confirmation and a valid college ID for event entry.</p><a href="${root}confirmation.html" class="btn btn-primary btn-lg">Open Registration PDF</a></div></div></section>`;
    }

    mount.innerHTML = html;
    if (window.TriTechUI && window.TriTechUI.initAccordions) window.TriTechUI.initAccordions();

    // Wire tabs created dynamically inside Data Science schedule
    mount.querySelectorAll('[data-tabs]').forEach(function (group) {
      const buttons = group.querySelectorAll('.tab-btn');
      const scope = group.closest('section') || mount;
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-tab-target');
          buttons.forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          scope.querySelectorAll('.tab-panel').forEach(function (p) { p.classList.toggle('active', p.id === id); });
        });
      });
    });

    const form = document.getElementById('microsite-contact-form');
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); window.TriTechUI.showToast('Enquiry recorded in this browser session.', 'success'); form.reset(); });
  }

  document.addEventListener('DOMContentLoaded', render);
})(window, document);
