/* ==========================================================================
   TRI-TECH 2027 — STORAGE & TRACK-ISOLATED CONFIGURATION
   Keeps AI/ML (IIT Roorkee), Cybersecurity (Doon University), and
   Data Science (NIT Uttarakhand) configurations strictly separate.
   ========================================================================== */

(function (window) {
  'use strict';

  const KEYS = {
    CONFIG: 'tritech2027_config_v2',
    REGISTRATIONS: 'tritech2027_registrations_v1',
    ACTIVE_REG_ID: 'tritech2027_active_reg_id_v1',
    SCHEDULE: 'tritech2027_schedule_v2',
    PRIZES: 'tritech2027_prizes_v2'
  };

  const DEFAULT_CONFIG = {
    taxPercent: 0,
    taxLabel: 'Applicable Taxes',
    paymentQrPath: 'assets/payment-qr/payment-qr.svg',
    registrationDeadlineText: '15 January 2027',
    registrationDeadlineISO: '2027-01-15T23:59:59+05:30',
    baseRegisteredTeams: 406,
    events: {
      aiml: {
        id: 'aiml',
        name: 'AI/ML Hackathon',
        shortName: 'AI/ML',
        dayLabel: 'AI/ML Track',
        dates: '30 January 2027',
        timing: '09:00 AM – 06:00 PM',
        reportingTime: '09:00 AM, 30 January 2027',
        venue: 'IIT Roorkee, Uttarakhand',
        feePublished: false,
        feeSummaryText: 'Registration fee to be communicated separately by the IIT Roorkee event desk',
        hostelSummaryText: 'Accommodation guidelines issued separately by IIT Roorkee',
        registrationFeePerPerson: 0,
        hostelFeePerPerson: 0,
        hostelDates: 'Separate IIT Roorkee accommodation guidelines',
        teamSize: null,
        teamSizeNote: 'Team size guidelines issued separately by the AI/ML Hackathon desk',
        flagship: false,
        description: 'Single-day national AI/ML hackathon at IIT Roorkee covering Generative AI, Computer Vision, Natural Language Processing, Healthcare AI, Smart Education, Sustainable AI, Responsible AI, and Intelligent Automation.'
      },
      cybersecurity: {
        id: 'cybersecurity',
        name: 'Cybersecurity Hackathon',
        shortName: 'Cybersecurity',
        dayLabel: 'Cybersecurity Track',
        dates: '31 January – 1 February 2027',
        timing: '10:00 AM (31 Jan) – 10:00 AM (1 Feb)',
        reportingTime: '08:30 AM, 31 January 2027',
        venue: 'Doon University, Dehradun, Uttarakhand',
        feePublished: true,
        feeSummaryText: '₹199 per participant + applicable taxes (₹796 + tax per 4-member team)',
        hostelSummaryText: '₹1,000 per participant (31 January – 1 February 2027, including mess)',
        registrationFeePerPerson: 199,
        hostelFeePerPerson: 1000,
        hostelDates: '31 January – 1 February 2027 (including mess)',
        finalistExtension: 'Complimentary hostel extension for Top 10 selected teams on 1–2 February 2027',
        teamSize: 4,
        teamSizeNote: 'Strictly 4 participants per team (Doon University Cybersecurity Hackathon)',
        flagship: true,
        description: '24-hour Cybersecurity Hackathon at Doon University, Dehradun across five authorised sandbox rounds: Cyber Recon, Break the Web, Digital Forensics, Blue Team: Defend the Grid, and Build the Shield. Top 10 teams qualify for the final showcase.'
      },
      datascience: {
        id: 'datascience',
        name: 'Data Science Hackathon',
        shortName: 'Data Science',
        dayLabel: 'Data Science Track',
        dates: '1–2 February 2027',
        timing: '1 Feb (09:00 AM+) – 2 Feb (04:00 PM)',
        reportingTime: '09:00 AM, 1 February 2027',
        venue: 'NIT Uttarakhand',
        feePublished: false,
        feeSummaryText: 'Registration fee to be communicated separately by the NIT Uttarakhand event desk',
        hostelSummaryText: 'Accommodation guidelines issued separately by NIT Uttarakhand',
        registrationFeePerPerson: 0,
        hostelFeePerPerson: 0,
        hostelDates: 'Separate NIT Uttarakhand accommodation guidelines',
        teamSize: null,
        teamSizeNote: 'Team size guidelines issued separately by the Data Science Hackathon desk',
        flagship: false,
        description: 'Two-day Data Science Hackathon at NIT Uttarakhand spanning Predictive Analytics, Big Data, Healthcare Analytics, Financial Analytics, Climate and Environmental Data, Smart Cities, Data Visualisation, and Data-driven Innovation.'
      }
    }
  };

  const DEFAULT_PRIZES = [
    { position: '1st Position', title: 'Champion', amount: 60000, perks: 'Cash Prize, Trophy, Certificate, Goodies & Merchandise', tier: 'gold' },
    { position: '2nd Position', title: 'First Runner-up', amount: 40000, perks: 'Cash Prize, Trophy, Certificate, Goodies & Merchandise', tier: 'silver' },
    { position: '3rd Position', title: 'Second Runner-up', amount: 25000, perks: 'Cash Prize, Trophy, Certificate, Goodies & Merchandise', tier: 'bronze' },
    { position: '4th Position', title: 'Special Recognition', amount: 15000, perks: 'Cash Prize, Recognition Plaque, Certificate & Goodies', tier: 'cyan' },
    { position: '5th Position', title: 'Special Recognition', amount: 10000, perks: 'Cash Prize, Recognition Plaque, Certificate & Goodies', tier: 'purple' }
  ];

  const DEFAULT_SCHEDULE = [
    { id: 's1', day: 'Day 1', date: '30 Jan 2027', time: '08:15 AM – 09:00 AM', title: 'Check-in & Orientation (AI/ML)', venue: 'IIT Roorkee', track: 'aiml', status: 'AI/ML' },
    { id: 's2', day: 'Day 1', date: '30 Jan 2027', time: '09:00 AM – 06:00 PM', title: 'AI/ML Hackathon Sprint & Evaluations', venue: 'IIT Roorkee', track: 'aiml', status: 'AI/ML' },
    { id: 's3', day: 'Day 2', date: '31 Jan 2027', time: '08:30 AM – 10:00 AM', title: 'Check-in, Locker Submission & Briefing', venue: 'Doon University, Dehradun', track: 'cybersecurity', status: 'Cybersecurity' },
    { id: 's4', day: 'Day 2', date: '31 Jan 2027', time: '10:00 AM – 12:00 PM', title: 'Round 1 — Cyber Recon (OSINT & Aptitude)', venue: 'Doon University', track: 'cybersecurity', status: 'Cybersecurity' },
    { id: 's5', day: 'Day 2', date: '31 Jan 2027', time: '12:30 PM – 04:00 PM', title: 'Round 2 — Break the Web (Controlled CTF)', venue: 'Doon University', track: 'cybersecurity', status: 'Cybersecurity' },
    { id: 's6', day: 'Day 2', date: '31 Jan 2027', time: '05:00 PM – 08:00 PM', title: 'Round 3 — Digital Forensics', venue: 'Doon University', track: 'cybersecurity', status: 'Cybersecurity' },
    { id: 's7', day: 'Day 2', date: '31 Jan – 1 Feb', time: '09:00 PM – 02:00 AM', title: 'Round 4 — Blue Team: Defend the Grid', venue: 'Doon University', track: 'cybersecurity', status: 'Cybersecurity' },
    { id: 's8', day: 'Day 2', date: '01 Feb 2027', time: '03:00 AM – 10:00 AM', title: 'Round 5 — Build the Shield', venue: 'Doon University', track: 'cybersecurity', status: 'Cybersecurity' },
    { id: 's9', day: 'Day 3', date: '01–02 Feb 2027', time: '10:00 AM – 04:00 PM', title: 'Data Science Hackathon & Top 10 Cyber Showcase', venue: 'NIT Uttarakhand / Doon Univ.', track: 'datascience', status: 'Data Science' },
    { id: 's10', day: 'Finale', date: '02 Feb 2027', time: 'Evening', title: 'Grand Finale: Awards for All Three Tracks & DJ Night', venue: 'Grand Finale Stage', track: 'finale', status: 'Finale' }
  ];

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }

  function safeSave(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }

  function getConfig() {
    const saved = safeParse(localStorage.getItem(KEYS.CONFIG), null);
    if (!saved) return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    return Object.assign(JSON.parse(JSON.stringify(DEFAULT_CONFIG)), saved);
  }

  function getPrizes() {
    const saved = safeParse(localStorage.getItem(KEYS.PRIZES), null);
    return Array.isArray(saved) && saved.length ? saved : JSON.parse(JSON.stringify(DEFAULT_PRIZES));
  }

  function getSchedule() {
    const saved = safeParse(localStorage.getItem(KEYS.SCHEDULE), null);
    return Array.isArray(saved) && saved.length ? saved : JSON.parse(JSON.stringify(DEFAULT_SCHEDULE));
  }

  function getRegistrations() {
    const list = safeParse(localStorage.getItem(KEYS.REGISTRATIONS), []);
    return Array.isArray(list) ? list : [];
  }

  function upsertRegistration(record) {
    const list = getRegistrations();
    const idx = list.findIndex(function (r) { return r.registrationId === record.registrationId; });
    if (idx >= 0) list[idx] = record; else list.unshift(record);
    const ok = safeSave(KEYS.REGISTRATIONS, list);
    if (ok) {
      sessionStorage.setItem(KEYS.ACTIVE_REG_ID, record.registrationId);
      localStorage.setItem(KEYS.ACTIVE_REG_ID, record.registrationId);
    }
    return ok;
  }

  function getRegistrationById(id) {
    if (!id) return null;
    return getRegistrations().find(function (r) { return r.registrationId === id; }) || null;
  }

  function getActiveRegistration() {
    const id = sessionStorage.getItem(KEYS.ACTIVE_REG_ID) || localStorage.getItem(KEYS.ACTIVE_REG_ID);
    if (id) {
      const found = getRegistrationById(id);
      if (found) return found;
    }
    const list = getRegistrations();
    return list.length ? list[0] : null;
  }

  function setActiveRegistrationId(id) {
    if (id) {
      sessionStorage.setItem(KEYS.ACTIVE_REG_ID, id);
      localStorage.setItem(KEYS.ACTIVE_REG_ID, id);
    }
  }

  function calculateFees(eventId, needsHostel, teamSize) {
    const cfg = getConfig();
    const ev = cfg.events[eventId] || cfg.events.cybersecurity;
    const count = teamSize || ev.teamSize || 4;
    const regPerPerson = ev.feePublished ? (Number(ev.registrationFeePerPerson) || 0) : 0;
    const taxPercent = ev.feePublished ? (Number(cfg.taxPercent) || 0) : 0;
    const taxPerPerson = +(regPerPerson * taxPercent / 100).toFixed(2);
    const hostelPerPerson = (ev.feePublished && needsHostel) ? (Number(ev.hostelFeePerPerson) || 0) : 0;
    const regSubtotal = +(regPerPerson * count).toFixed(2);
    const taxSubtotal = +(taxPerPerson * count).toFixed(2);
    const hostelSubtotal = +(hostelPerPerson * count).toFixed(2);
    const subtotalBeforeTax = +(regSubtotal + hostelSubtotal).toFixed(2);
    const grandTotal = +(regSubtotal + taxSubtotal + hostelSubtotal).toFixed(2);
    const perPersonTotal = +(regPerPerson + taxPerPerson + hostelPerPerson).toFixed(2);

    return {
      eventId: ev.id,
      eventName: ev.name,
      feePublished: Boolean(ev.feePublished),
      feeSummaryText: ev.feeSummaryText,
      teamSize: count,
      regPerPerson: regPerPerson,
      taxPercent: taxPercent,
      taxLabel: cfg.taxLabel,
      taxPerPerson: taxPerPerson,
      hostelPerPerson: hostelPerPerson,
      needsHostel: Boolean(needsHostel),
      regSubtotal: regSubtotal,
      taxSubtotal: taxSubtotal,
      hostelSubtotal: hostelSubtotal,
      subtotalBeforeTax: subtotalBeforeTax,
      grandTotal: grandTotal,
      perPersonTotal: perPersonTotal
    };
  }

  function formatINR(num) {
    const n = Number(num) || 0;
    const hasDecimals = Math.abs(n % 1) > 0.001;
    return '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: hasDecimals ? 2 : 0, maximumFractionDigits: hasDecimals ? 2 : 0 });
  }

  function generateRegistrationId(eventId) {
    const prefixMap = { aiml: 'AIML', cybersecurity: 'CYB', datascience: 'DSC' };
    return 'TT27-' + (prefixMap[eventId] || 'GEN') + '-' + Math.floor(100000 + Math.random() * 900000);
  }

  function generateTeamId() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    for (let i = 0; i < 6; i++) out += chars.charAt(Math.floor(Math.random() * chars.length));
    return 'TEAM-' + out;
  }

  function compressImageFile(file, maxW, maxH, quality, mimeType) {
    return new Promise(function (resolve, reject) {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('Please select a valid image file (PNG, JPG, WEBP).'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = function () { reject(new Error('Could not read the selected file.')); };
      reader.onload = function (ev) {
        const img = new Image();
        img.onerror = function () { reject(new Error('Invalid image data.')); };
        img.onload = function () {
          let w = img.width, h = img.height;
          if (w > maxW || h > maxH) {
            const ratio = Math.min(maxW / w, maxH / h);
            w = Math.max(1, Math.round(w * ratio));
            h = Math.max(1, Math.round(h * ratio));
          }
          const canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (mimeType === 'image/jpeg') {
            ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
          }
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL(mimeType || 'image/jpeg', quality || 0.78));
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function escapeHtml(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  window.TriTechStorage = {
    KEYS: KEYS,
    DEFAULT_CONFIG: DEFAULT_CONFIG,
    DEFAULT_PRIZES: DEFAULT_PRIZES,
    DEFAULT_SCHEDULE: DEFAULT_SCHEDULE,
    getConfig: getConfig,
    getPrizes: getPrizes,
    getSchedule: getSchedule,
    getRegistrations: getRegistrations,
    upsertRegistration: upsertRegistration,
    getRegistrationById: getRegistrationById,
    getActiveRegistration: getActiveRegistration,
    setActiveRegistrationId: setActiveRegistrationId,
    calculateFees: calculateFees,
    formatINR: formatINR,
    generateRegistrationId: generateRegistrationId,
    generateTeamId: generateTeamId,
    compressImageFile: compressImageFile,
    escapeHtml: escapeHtml
  };
})(window);
