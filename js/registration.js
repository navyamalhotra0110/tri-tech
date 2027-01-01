/* ==========================================================================
   TRI-TECH 2027 — REGISTRATION PORTAL WIZARD
   Event-dependent team-size rules (4-person requirement strictly isolated to
   Doon University Cybersecurity), inline per-field validation, preserved state
   across steps, file validation, duplicate guard, and editable review step.
   ========================================================================== */

(function (window, document) {
  'use strict';

  const S = window.TriTechStorage;
  const UI = window.TriTechUI;
  const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
  const MAX_OPTIONAL_EXTRA = 5;

  const state = {
    currentStep: 1,
    totalSteps: 7,
    leaderPhotoDataUrl: '',
    leaderSignatureDataUrl: '',
    isSubmitting: false,
    extraMembersData: {}, // preserved values keyed by member number (2..6)
    extraMemberNumbers: [] // used for AI/ML and Data Science optional members
  };

  function getSelectedEventId() {
    const checked = document.querySelector('input[name="eventId"]:checked');
    return checked ? checked.value : 'cybersecurity';
  }

  function isFixedFourTeam() {
    const ev = S.getConfig().events[getSelectedEventId()];
    return Boolean(ev && ev.teamSize === 4);
  }

  function getActiveMemberNumbers() {
    return isFixedFourTeam() ? [2, 3, 4] : state.extraMemberNumbers.slice();
  }

  function getTotalParticipantCount() {
    return 1 + getActiveMemberNumbers().length;
  }

  function getHostelChoice() {
    if (getSelectedEventId() !== 'cybersecurity') return false;
    const checked = document.querySelector('input[name="needsHostel"]:checked');
    return checked ? checked.value === 'yes' : true;
  }

  function snapshotMemberInputs() {
    document.querySelectorAll('#participants-mount .member-card').forEach(function (card) {
      const num = Number(card.getAttribute('data-member'));
      if (!num) return;
      const fields = {};
      ['name', 'email', 'mobile', 'college', 'course', 'branch', 'year', 'emergency'].forEach(function (f) {
        const el = document.getElementById(`m${num}_${f}`);
        if (el) fields[f] = el.value;
      });
      state.extraMembersData[num] = fields;
    });
  }

  function buildMemberCardHtml(num, isRequired) {
    const d = state.extraMembersData[num] || {};
    const esc = S.escapeHtml;
    const reqMark = isRequired ? '<span class="req">*</span>' : '';
    const reqAttr = isRequired ? 'required' : '';
    const badgeHtml = isRequired
      ? '<span class="status-pill status-accent">Required</span>'
      : `<button type="button" class="btn btn-outline btn-sm" data-remove-member="${num}" style="padding:4px 10px;font-size:0.76rem;"><i class="fa-solid fa-xmark"></i> Remove</button>`;

    const years = ['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year / PG'];
    const yearOpts = '<option value="">Select year</option>' + years.map(function (y) {
      return `<option value="${y}" ${d.year === y ? 'selected' : ''}>${y}</option>`;
    }).join('');

    return `
      <div class="member-card" data-member="${num}">
        <div class="member-card-header">
          <h4 style="color:var(--navy-900);"><i class="fa-solid fa-user text-cyan"></i> Team Member ${num}</h4>
          ${badgeHtml}
        </div>
        <div class="form-grid">
          <div class="form-group"><label class="form-label" for="m${num}_name">Full Name ${reqMark}</label><input type="text" class="form-control" id="m${num}_name" ${reqAttr} value="${esc(d.name || '')}" placeholder="Full legal name" /></div>
          <div class="form-group"><label class="form-label" for="m${num}_email">Email Address ${reqMark}</label><input type="email" class="form-control" id="m${num}_email" ${reqAttr} value="${esc(d.email || '')}" placeholder="student@college.edu" /></div>
          <div class="form-group"><label class="form-label" for="m${num}_mobile">Phone Number ${reqMark}</label><input type="tel" class="form-control" id="m${num}_mobile" ${reqAttr} pattern="[0-9+\\-\\s]{10,15}" value="${esc(d.mobile || '')}" placeholder="+91 98XXXXXXXX" /></div>
          <div class="form-group"><label class="form-label" for="m${num}_college">College / Institution ${reqMark}</label><input type="text" class="form-control" id="m${num}_college" ${reqAttr} value="${esc(d.college || '')}" placeholder="Institution name" /></div>
          <div class="form-group"><label class="form-label" for="m${num}_course">Course ${reqMark}</label><input type="text" class="form-control" id="m${num}_course" ${reqAttr} value="${esc(d.course || '')}" placeholder="e.g., B.Tech, BCA, M.Sc" /></div>
          <div class="form-group"><label class="form-label" for="m${num}_branch">Branch ${reqMark}</label><input type="text" class="form-control" id="m${num}_branch" ${reqAttr} value="${esc(d.branch || '')}" placeholder="e.g., CSE, AI/ML, DS" /></div>
          <div class="form-group"><label class="form-label" for="m${num}_year">Year of Study ${reqMark}</label><select class="form-control" id="m${num}_year" ${reqAttr}>${yearOpts}</select></div>
          <div class="form-group"><label class="form-label" for="m${num}_emergency">Emergency Contact ${reqMark}</label><input type="tel" class="form-control" id="m${num}_emergency" ${reqAttr} pattern="[0-9+\\-\\s]{10,15}" value="${esc(d.emergency || '')}" placeholder="Parent / Guardian phone" /></div>
        </div>
      </div>
    `;
  }

  function renderMemberForms() {
    snapshotMemberInputs();
    const mount = document.getElementById('participants-mount');
    const controls = document.getElementById('dynamic-member-controls');
    const policyNotice = document.getElementById('members-policy-notice');
    const policyText = document.getElementById('members-policy-notice-text');
    const stepTitle = document.getElementById('members-step-title');
    const stepDesc = document.getElementById('members-step-desc');
    if (!mount) return;

    const fixedFour = isFixedFourTeam();
    const ev = S.getConfig().events[getSelectedEventId()];

    if (fixedFour) {
      stepTitle.textContent = '4. Participant Information (Members 2–4)';
      stepDesc.textContent = 'The Cybersecurity Hackathon at Doon University requires strictly 4 participants per team. Complete details for Members 2, 3, and 4 below.';
      policyNotice.classList.add('hidden');
      controls.classList.add('hidden');
      mount.innerHTML = [2, 3, 4].map(function (n) { return buildMemberCardHtml(n, true); }).join('');
    } else {
      stepTitle.textContent = '4. Additional Team Members (Optional)';
      stepDesc.textContent = `Your Team Leader details were recorded in Step 3. Add any additional co-participants for ${ev.name}, or continue directly if registering your primary entry first.`;
      policyNotice.classList.remove('hidden');
      policyText.textContent = `${ev.teamSizeNote}. Doon University's four-member team mandate does not apply to this track.`;
      controls.classList.remove('hidden');

      if (!state.extraMemberNumbers.length) {
        mount.innerHTML = '<div class="event-preview-box text-sm text-muted">No additional members added yet. Use <strong>Add Team Member</strong> below to include co-participants, or click <strong>Save and Continue</strong> to proceed.</div>';
      } else {
        mount.innerHTML = state.extraMemberNumbers.map(function (n) { return buildMemberCardHtml(n, true); }).join('');
        mount.querySelectorAll('[data-remove-member]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const num = Number(btn.getAttribute('data-remove-member'));
            snapshotMemberInputs();
            state.extraMemberNumbers = state.extraMemberNumbers.filter(function (x) { return x !== num; });
            renderMemberForms();
            updateFeeDisplays();
          });
        });
      }

      const addBtn = document.getElementById('add-member-btn');
      if (addBtn) addBtn.disabled = state.extraMemberNumbers.length >= MAX_OPTIONAL_EXTRA;
    }
  }

  function updateEventContext() {
    const cfg = S.getConfig();
    const eventId = getSelectedEventId();
    const ev = cfg.events[eventId];
    if (!ev) return;

    const teamSizeEl = document.getElementById('teamSize');
    if (teamSizeEl) {
      teamSizeEl.value = ev.teamSize === 4
        ? 'Strictly 4 Participants (Required)'
        : 'Per Host Institution Desk Guidelines';
    }

    const preview = document.getElementById('selected-event-preview');
    if (preview) {
      preview.innerHTML = `
        <div class="flex flex-wrap justify-between items-center gap-3 mb-2">
          <h4 style="color:var(--navy-900);margin:0;">${S.escapeHtml(ev.name)} — ${S.escapeHtml(ev.venue)}</h4>
          <span class="status-pill status-accent">${S.escapeHtml(ev.dates)}</span>
        </div>
        <div class="grid-2 text-sm text-muted" style="gap:8px;">
          <div><i class="fa-regular fa-clock text-cyan"></i> <strong>Timing:</strong> ${S.escapeHtml(ev.timing)}</div>
          <div><i class="fa-solid fa-ticket text-cyan"></i> <strong>Fee Policy:</strong> ${S.escapeHtml(ev.feeSummaryText)}</div>
        </div>
        <p class="text-xs text-muted mt-2">${S.escapeHtml(ev.teamSizeNote)}</p>
      `;
    }

    // Isolate Doon University hostel controls strictly to Cybersecurity
    const doonHostel = document.getElementById('doon-hostel-section');
    const otherNote = document.getElementById('other-event-hostel-note');
    const otherText = document.getElementById('other-event-hostel-text');
    if (doonHostel && otherNote) {
      const isCyber = eventId === 'cybersecurity';
      doonHostel.classList.toggle('hidden', !isCyber);
      otherNote.classList.toggle('hidden', isCyber);
      if (!isCyber && otherText) {
        otherText.textContent = `${ev.hostelSummaryText}. Doon University Cybersecurity hostel charges and complimentary Top 10 extensions do not apply to this event.`;
      }
    }

    renderMemberForms();
    updateFeeDisplays();
  }

  function getCurrentMemberNames() {
    const nums = [1].concat(getActiveMemberNumbers());
    return nums.map(function (n) {
      const el = document.getElementById(`m${n}_name`);
      const val = el ? el.value.trim() : (state.extraMembersData[n] && state.extraMembersData[n].name ? state.extraMembersData[n].name.trim() : '');
      return { num: n, label: val || (n === 1 ? 'Team Leader' : `Participant ${n}`) };
    });
  }

  function updateFeeDisplays() {
    const eventId = getSelectedEventId();
    const needsHostel = getHostelChoice();
    const count = getTotalParticipantCount();
    const fees = S.calculateFees(eventId, needsHostel, count);
    const ev = S.getConfig().events[eventId];

    document.getElementById('sb-event').textContent = ev.shortName;
    document.getElementById('sb-venue').textContent = ev.venue;
    document.getElementById('sb-count').textContent = isFixedFourTeam() ? '4 (Fixed)' : `${count} entered`;
    document.getElementById('fee-footer-label').textContent = `Team Total (${count} ${count === 1 ? 'Participant' : 'Participants'})`;

    const tbody = document.getElementById('fee-breakdown-body');
    const memberNames = getCurrentMemberNames();

    if (!fees.feePublished) {
      document.getElementById('sb-reg').textContent = 'Host Desk';
      document.getElementById('sb-hostel').textContent = 'Host Desk';
      document.getElementById('sb-tax-label').textContent = 'Applicable Tax';
      document.getElementById('sb-tax').textContent = 'Host Desk';
      document.getElementById('sb-total').textContent = 'Host Desk';
      document.getElementById('fee-total-reg').textContent = 'Per Desk';
      document.getElementById('fee-total-tax').textContent = 'Per Desk';
      document.getElementById('fee-total-hostel').textContent = 'Per Desk';
      document.getElementById('fee-grand-total').textContent = 'Per Host Desk';
      document.getElementById('fee-tax-note').textContent = `${ev.feeSummaryText}. Doon University's ₹199 registration fee and ₹1,000 hostel charges do not apply to this event.`;
      tbody.innerHTML = memberNames.map(function (m) {
        return `<tr><td><strong>${S.escapeHtml(m.label)}</strong></td><td colspan="4" class="text-muted text-sm">${S.escapeHtml(ev.feeSummaryText)}</td></tr>`;
      }).join('');
    } else {
      document.getElementById('sb-reg').textContent = S.formatINR(fees.regSubtotal);
      document.getElementById('sb-hostel').textContent = needsHostel ? S.formatINR(fees.hostelSubtotal) : '₹0 (Not Opted)';
      document.getElementById('sb-tax-label').textContent = `Applicable Tax (${fees.taxPercent}%)`;
      document.getElementById('sb-tax').textContent = S.formatINR(fees.taxSubtotal);
      document.getElementById('sb-total').textContent = S.formatINR(fees.grandTotal);
      document.getElementById('fee-total-reg').textContent = S.formatINR(fees.regSubtotal);
      document.getElementById('fee-total-tax').textContent = `${S.formatINR(fees.taxSubtotal)} (${fees.taxPercent}%)`;
      document.getElementById('fee-total-hostel').textContent = needsHostel ? S.formatINR(fees.hostelSubtotal) : '₹0';
      document.getElementById('fee-grand-total').textContent = S.formatINR(fees.grandTotal);
      document.getElementById('fee-tax-note').textContent = `Cybersecurity Hackathon (Doon University): ₹199 per participant + applicable tax (${fees.taxPercent}%) = ₹796 + tax. Optional hostel: ₹1,000 per participant (₹4,000 total for 4 members).`;
      tbody.innerHTML = memberNames.map(function (m) {
        return `<tr><td><strong>${S.escapeHtml(m.label)}</strong></td><td>${S.formatINR(fees.regPerPerson)}</td><td>${S.formatINR(fees.taxPerPerson)}</td><td>${needsHostel ? S.formatINR(fees.hostelPerPerson) : '₹0'}</td><td class="text-cyan"><strong>${S.formatINR(fees.perPersonTotal)}</strong></td></tr>`;
      }).join('');
    }
  }

  function renderReviewSummary() {
    snapshotMemberInputs();
    const mount = document.getElementById('review-summary-mount');
    if (!mount) return;
    const esc = S.escapeHtml;
    const ev = S.getConfig().events[getSelectedEventId()];
    const nums = [1].concat(getActiveMemberNumbers());
    const fees = S.calculateFees(ev.id, getHostelChoice(), nums.length);

    const members = nums.map(function (n) {
      return {
        num: n,
        name: (document.getElementById(`m${n}_name`) || {}).value || '',
        email: (document.getElementById(`m${n}_email`) || {}).value || '',
        mobile: (document.getElementById(`m${n}_mobile`) || {}).value || ''
      };
    });

    mount.innerHTML = `
      <div class="grid-2 gap-4">
        <div class="event-preview-box">
          <div class="flex justify-between items-center mb-2">
            <strong style="color:var(--navy-900);font-size:0.9rem;">Event &amp; Team</strong>
            <button type="button" class="text-cyan text-xs" style="background:none;border:none;cursor:pointer;text-decoration:underline;" data-jump-step="2">Edit</button>
          </div>
          <div class="text-sm"><strong>${esc(ev.name)}</strong> (${esc(ev.venue)})</div>
          <div class="text-sm text-muted">Team: ${esc(document.getElementById('teamName').value.trim())} (${esc(document.getElementById('teamType').value)})</div>
          <div class="text-sm text-muted">Institution: ${esc(document.getElementById('teamCollege').value.trim())}, ${esc(document.getElementById('teamState').value.trim())}</div>
        </div>
        <div class="event-preview-box">
          <div class="flex justify-between items-center mb-2">
            <strong style="color:var(--navy-900);font-size:0.9rem;">Fee &amp; Documents</strong>
            <button type="button" class="text-cyan text-xs" style="background:none;border:none;cursor:pointer;text-decoration:underline;" data-jump-step="5">Edit</button>
          </div>
          <div class="text-sm">${fees.feePublished ? `<strong>${S.formatINR(fees.grandTotal)}</strong> payable (incl. ${fees.taxPercent}% tax)` : esc(ev.feeSummaryText)}</div>
          <div class="text-sm text-muted">Accommodation: ${ev.id === 'cybersecurity' ? (getHostelChoice() ? 'Opted (₹1,000/person, incl. mess)' : 'Not Opted') : 'Separate institution desk'}</div>
          <div class="text-sm text-muted">Documents: ${state.leaderPhotoDataUrl ? 'Photograph Ready' : 'Missing'} · ${state.leaderSignatureDataUrl ? 'Signature Ready' : 'Missing'}</div>
        </div>
      </div>
      <div class="flex justify-between items-center mt-4 mb-2">
        <strong style="color:var(--navy-900);font-size:0.9rem;">Participants (${members.length})</strong>
        <button type="button" class="text-cyan text-xs" style="background:none;border:none;cursor:pointer;text-decoration:underline;" data-jump-step="3">Edit Leader</button>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Role</th><th>Name</th><th>Email</th><th>Phone</th></tr></thead>
          <tbody>${members.map(function (m) {
            return `<tr><td>${m.num === 1 ? 'Team Leader' : 'Member ' + m.num}</td><td><strong>${esc(m.name.trim())}</strong></td><td>${esc(m.email.trim())}</td><td>${esc(m.mobile.trim())}</td></tr>`;
          }).join('')}</tbody>
        </table>
      </div>
    `;

    mount.querySelectorAll('[data-jump-step]').forEach(function (btn) {
      btn.addEventListener('click', function () { showStep(Number(btn.getAttribute('data-jump-step'))); });
    });
  }

  function showStep(n) {
    state.currentStep = Math.min(state.totalSteps, Math.max(1, n));
    document.querySelectorAll('.form-step').forEach(function (el) {
      el.classList.toggle('active', Number(el.getAttribute('data-step')) === state.currentStep);
    });
    document.querySelectorAll('.step-indicator').forEach(function (el) {
      const s = Number(el.getAttribute('data-step'));
      el.classList.toggle('active', s === state.currentStep);
      el.classList.toggle('completed', s < state.currentStep);
    });

    const prevBtn = document.getElementById('prev-step-btn');
    const nextBtn = document.getElementById('next-step-btn');
    const submitBtn = document.getElementById('proceed-payment-btn');

    prevBtn.style.visibility = state.currentStep === 1 ? 'hidden' : 'visible';
    nextBtn.classList.toggle('hidden', state.currentStep === state.totalSteps);
    submitBtn.classList.toggle('hidden', state.currentStep !== state.totalSteps);

    if (state.currentStep === 1) nextBtn.innerHTML = 'Continue <i class="fa-solid fa-arrow-right"></i>';
    else if (state.currentStep === 6) nextBtn.innerHTML = 'Review Registration <i class="fa-solid fa-arrow-right"></i>';
    else nextBtn.innerHTML = 'Save and Continue <i class="fa-solid fa-arrow-right"></i>';

    if (state.currentStep === 6) updateFeeDisplays();
    if (state.currentStep === 7) renderReviewSummary();

    const card = document.getElementById('registration-wizard-card');
    if (card) window.scrollTo({ top: Math.max(0, card.offsetTop - 96), behavior: 'smooth' });
  }

  function setFieldError(el, msg) {
    if (!el) return;
    el.classList.toggle('error', Boolean(msg));
    const group = el.closest('.form-group');
    if (!group) return;
    let errEl = group.querySelector('.field-error');
    if (msg) {
      if (!errEl) {
        errEl = document.createElement('span');
        errEl.className = 'field-error';
        group.appendChild(errEl);
      }
      errEl.textContent = msg;
    } else if (errEl) {
      errEl.remove();
    }
  }

  function validateIds(ids) {
    let ok = true;
    let firstBad = null;
    ids.forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      const val = el.value.trim();
      let msg = '';
      if (!val) msg = 'This field is required.';
      else if (el.type === 'email' && !el.checkValidity()) msg = 'Enter a valid email address.';
      else if (el.pattern && !el.checkValidity()) msg = 'Enter a valid 10–15 digit phone number.';
      else if (el.minLength > 0 && val.length < el.minLength) msg = `Enter at least ${el.minLength} characters.`;

      setFieldError(el, msg);
      if (msg) {
        ok = false;
        if (!firstBad) firstBad = el;
      }
    });
    if (firstBad) firstBad.focus();
    return ok;
  }

  function validateStep(step) {
    if (step === 2 && !validateIds(['teamName', 'teamCollege', 'teamState', 'teamType'])) {
      UI.showToast('Please fix the highlighted team details.', 'error');
      return false;
    }
    if (step === 3 && !validateIds(['m1_name', 'm1_email', 'm1_mobile', 'm1_college', 'm1_idNumber', 'm1_course', 'm1_branch', 'm1_year', 'm1_emergency'])) {
      UI.showToast('Please fix the highlighted Team Leader fields.', 'error');
      return false;
    }
    if (step === 4) {
      const ids = [];
      getActiveMemberNumbers().forEach(function (m) {
        ['name', 'email', 'mobile', 'college', 'course', 'branch', 'year', 'emergency'].forEach(function (f) {
          ids.push(`m${m}_${f}`);
        });
      });
      if (ids.length && !validateIds(ids)) {
        UI.showToast('Please complete all required fields for the listed team members.', 'error');
        return false;
      }
    }
    if (step === 5) {
      const pSt = document.getElementById('leaderPhotoStatus');
      const sSt = document.getElementById('leaderSignatureStatus');
      if (!state.leaderPhotoDataUrl) {
        if (pSt) { pSt.textContent = 'Required: Please upload a passport-size photograph (JPG, PNG, or WEBP).'; pSt.className = 'text-xs upload-status-err mt-2'; }
        UI.showToast('Please upload the Team Leader passport photograph.', 'error');
        return false;
      }
      if (!state.leaderSignatureDataUrl) {
        if (sSt) { sSt.textContent = 'Required: Please upload a digital signature image (JPG, PNG, or WEBP).'; sSt.className = 'text-xs upload-status-err mt-2'; }
        UI.showToast('Please upload the Team Leader digital signature.', 'error');
        return false;
      }
    }
    if (step === 7) {
      const agreed = document.getElementById('agreePrivacy').checked && document.getElementById('agreeTerms').checked;
      const errEl = document.getElementById('agree-error');
      if (errEl) errEl.classList.toggle('hidden', agreed);
      if (!agreed) {
        UI.showToast('Please accept both declarations before proceeding.', 'error');
        return false;
      }
    }
    return true;
  }

  function bindUpload(inputId, previewId, placeholderId, statusId, maxW, maxH, mime, label) {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.addEventListener('change', async function () {
      const file = input.files && input.files[0];
      const statusEl = document.getElementById(statusId);
      if (!file) return;
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        if (statusEl) { statusEl.textContent = `Invalid file type. ${label} must be JPG, PNG, or WEBP.`; statusEl.className = 'text-xs upload-status-err mt-2'; }
        UI.showToast(`${label} must be JPG, PNG, or WEBP.`, 'error');
        input.value = '';
        return;
      }
      if (file.size > MAX_FILE_BYTES) {
        if (statusEl) { statusEl.textContent = `File too large. ${label} must be 5 MB or smaller.`; statusEl.className = 'text-xs upload-status-err mt-2'; }
        UI.showToast(`${label} exceeds 5 MB limit.`, 'error');
        input.value = '';
        return;
      }
      try {
        const dataUrl = await S.compressImageFile(file, maxW, maxH, 0.84, mime);
        if (inputId === 'leaderPhotoInput') state.leaderPhotoDataUrl = dataUrl;
        else state.leaderSignatureDataUrl = dataUrl;
        const img = document.getElementById(previewId);
        img.src = dataUrl;
        img.classList.remove('hidden');
        document.getElementById(placeholderId).classList.add('hidden');
        if (statusEl) {
          statusEl.textContent = `Uploaded: ${file.name} (${(file.size / 1024).toFixed(0)} KB)`;
          statusEl.className = 'text-xs upload-status-ok mt-2';
        }
      } catch (err) {
        if (statusEl) { statusEl.textContent = err.message || 'Upload failed.'; statusEl.className = 'text-xs upload-status-err mt-2'; }
        UI.showToast(err.message || 'Upload failed.', 'error');
      }
    });
  }

  function collectRecord() {
    snapshotMemberInputs();
    const eventId = getSelectedEventId();
    const ev = S.getConfig().events[eventId];
    const needsHostel = getHostelChoice();
    const nums = [1].concat(getActiveMemberNumbers());
    const fees = S.calculateFees(eventId, needsHostel, nums.length);

    const participants = nums.map(function (m, idx) {
      return {
        index: idx + 1,
        role: m === 1 ? 'Team Leader' : `Member ${idx + 1}`,
        fullName: document.getElementById(`m${m}_name`).value.trim(),
        email: document.getElementById(`m${m}_email`).value.trim(),
        mobile: document.getElementById(`m${m}_mobile`).value.trim(),
        college: document.getElementById(`m${m}_college`).value.trim(),
        idNumber: m === 1 ? document.getElementById('m1_idNumber').value.trim() : '',
        course: document.getElementById(`m${m}_course`).value.trim(),
        branch: document.getElementById(`m${m}_branch`).value.trim(),
        year: document.getElementById(`m${m}_year`).value,
        emergencyContact: document.getElementById(`m${m}_emergency`).value.trim()
      };
    });

    return {
      registrationId: S.generateRegistrationId(eventId),
      teamId: S.generateTeamId(),
      createdAt: new Date().toISOString(),
      status: 'AWAITING_PAYMENT',
      eventId: eventId,
      eventSnapshot: Object.assign({}, ev),
      teamName: document.getElementById('teamName').value.trim(),
      teamCollege: document.getElementById('teamCollege').value.trim(),
      teamState: document.getElementById('teamState').value.trim(),
      teamType: document.getElementById('teamType').value,
      leader: { name: participants[0].fullName, email: participants[0].email, phone: participants[0].mobile, idNumber: participants[0].idNumber },
      participants: participants,
      leaderPhoto: state.leaderPhotoDataUrl,
      leaderSignature: state.leaderSignatureDataUrl,
      needsHostel: needsHostel,
      fees: fees,
      payment: null
    };
  }

  function init() {
    if (!document.getElementById('registration-form')) return;

    const track = (new URLSearchParams(window.location.search).get('track') || '').toLowerCase();
    if (['aiml', 'cybersecurity', 'datascience'].includes(track)) {
      const radio = document.querySelector(`input[name="eventId"][value="${track}"]`);
      if (radio) radio.checked = true;
    }

    updateEventContext();
    bindUpload('leaderPhotoInput', 'leaderPhotoPreview', 'leaderPhotoPlaceholder', 'leaderPhotoStatus', 420, 520, 'image/jpeg', 'Photograph');
    bindUpload('leaderSignatureInput', 'leaderSignaturePreview', 'leaderSignaturePlaceholder', 'leaderSignatureStatus', 520, 220, 'image/png', 'Signature');

    document.querySelectorAll('input[name="eventId"]').forEach(function (r) {
      r.addEventListener('change', updateEventContext);
    });
    document.querySelectorAll('input[name="needsHostel"]').forEach(function (r) {
      r.addEventListener('change', updateFeeDisplays);
    });

    const addMemberBtn = document.getElementById('add-member-btn');
    if (addMemberBtn) {
      addMemberBtn.addEventListener('click', function () {
        if (state.extraMemberNumbers.length >= MAX_OPTIONAL_EXTRA) return;
        snapshotMemberInputs();
        let nextNum = 2;
        while (state.extraMemberNumbers.includes(nextNum)) nextNum++;
        state.extraMemberNumbers.push(nextNum);
        renderMemberForms();
        updateFeeDisplays();
      });
    }

    document.getElementById('registration-form').addEventListener('input', function (e) {
      if (e.target.classList.contains('error') && e.target.value.trim()) {
        setFieldError(e.target, '');
      }
    });

    document.getElementById('next-step-btn').addEventListener('click', function () {
      if (!validateStep(state.currentStep)) return;
      showStep(state.currentStep + 1);
    });
    document.getElementById('prev-step-btn').addEventListener('click', function () {
      showStep(state.currentStep - 1);
    });
    document.querySelectorAll('.step-indicator').forEach(function (ind) {
      ind.addEventListener('click', function () {
        const t = Number(ind.getAttribute('data-step'));
        if (t < state.currentStep) showStep(t);
      });
    });

    document.getElementById('registration-form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (state.isSubmitting) return;
      for (let s = 1; s <= 7; s++) {
        if (!validateStep(s)) { showStep(s); return; }
      }

      const record = collectRecord();
      const dup = S.getRegistrations().find(function (r) {
        return r.eventId === record.eventId &&
          r.teamName.toLowerCase() === record.teamName.toLowerCase() &&
          r.leader && r.leader.email.toLowerCase() === record.leader.email.toLowerCase();
      });
      if (dup) {
        UI.showToast(`Existing registration found for "${record.teamName}" (${dup.registrationId}). Opening checkout.`, 'info');
        S.setActiveRegistrationId(dup.registrationId);
        window.location.href = 'payment.html?regId=' + encodeURIComponent(dup.registrationId);
        return;
      }

      state.isSubmitting = true;
      const btn = document.getElementById('proceed-payment-btn');
      if (btn) { btn.disabled = true; btn.textContent = 'Saving Registration...'; }

      if (!S.upsertRegistration(record)) {
        state.isSubmitting = false;
        if (btn) { btn.disabled = false; btn.innerHTML = 'Proceed to Payment <i class="fa-solid fa-arrow-right"></i>'; }
        UI.showToast('Browser storage quota exceeded. Please upload smaller images.', 'error');
        return;
      }

      window.location.href = 'payment.html?regId=' + encodeURIComponent(record.registrationId);
    });

    showStep(1);
  }

  document.addEventListener('DOMContentLoaded', init);
})(window, document);
