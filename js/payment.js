/* ==========================================================================
   TRI-TECH 2027 — PAYMENT PROOF SUBMISSION FLOW
   - Clean, polished event-portal experience with no developer jargon.
   - Displays a 5-second processing screen after screenshot & UTR submission.
   - Honestly records status as VERIFICATION_PENDING (never falsely claims
     bank-verified payment success without a backend gateway).
   - Unlocks the Acknowledgement PDF download only after proof is submitted.
   ========================================================================== */

(function (window, document) {
  'use strict';

  const S = window.TriTechStorage;
  const UI = window.TriTechUI;
  const MAX_BYTES = 5 * 1024 * 1024;
  const PROCESSING_DURATION_MS = 5000;

  let screenshotDataUrl = '';
  let activeRecord = null;
  let isProcessing = false;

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

  function renderSummary(record) {
    const cfg = S.getConfig();
    const isCyber = record.eventId === 'cybersecurity';
    const feePublished = Boolean(record.fees && record.fees.feePublished);

    const qrImg = document.getElementById('payment-qr-img');
    if (qrImg) qrImg.src = cfg.paymentQrPath || 'assets/payment-qr/payment-qr.svg';

    const qrSection = document.getElementById('pay-qr-section');
    if (qrSection) qrSection.classList.toggle('hidden', !feePublished);

    const hostelRow = document.getElementById('pay-hostel-row');
    if (hostelRow) hostelRow.classList.toggle('hidden', !isCyber);

    const skipCta = document.getElementById('unpriced-track-cta');
    const skipLink = document.getElementById('skip-to-ack-btn');
    if (skipCta) skipCta.classList.toggle('hidden', feePublished);
    if (skipLink) skipLink.href = 'confirmation.html?regId=' + encodeURIComponent(record.registrationId);

    document.getElementById('pay-event').textContent = record.eventSnapshot.name;
    document.getElementById('pay-venue').textContent = record.eventSnapshot.venue;
    document.getElementById('pay-reg-id').textContent = record.registrationId;
    document.getElementById('pay-team-id').textContent = record.teamId;
    document.getElementById('pay-team').textContent = record.teamName;
    document.getElementById('pay-leader').textContent = (record.leader && record.leader.name) ? record.leader.name : '—';

    const amtInput = document.getElementById('amountPaid');
    if (!feePublished) {
      document.getElementById('pay-reg-fee').textContent = 'Host Institution Desk';
      document.getElementById('pay-tax-fee').textContent = 'Host Institution Desk';
      document.getElementById('pay-total-amount').textContent = 'As per Host Desk';
      amtInput.required = false;
      amtInput.value = 0;
      const instr = document.getElementById('pay-instructions-text');
      if (instr) {
        instr.innerHTML = 'Registration fee and payment instructions for <strong>' + S.escapeHtml(record.eventSnapshot.name) + '</strong> are managed directly by ' + S.escapeHtml(record.eventSnapshot.venue) + '. You may continue directly to your registration acknowledgement below.';
      }
    } else {
      const count = (record.fees && record.fees.teamSize) ? record.fees.teamSize : 4;
      document.getElementById('pay-reg-fee').textContent = `${S.formatINR(record.fees.regPerPerson)} × ${count} = ${S.formatINR(record.fees.regSubtotal)}`;
      document.getElementById('pay-tax-fee').textContent = `${S.formatINR(record.fees.taxSubtotal)} (${record.fees.taxPercent}%)`;
      document.getElementById('pay-hostel-fee').textContent = record.needsHostel
        ? `${S.formatINR(record.fees.hostelPerPerson)} × ${count} = ${S.formatINR(record.fees.hostelSubtotal)}`
        : '₹0 (Not Opted)';
      document.getElementById('pay-total-amount').textContent = S.formatINR(record.fees.grandTotal);
      amtInput.value = record.fees.grandTotal;
    }

    const badge = document.getElementById('pay-status-badge');
    if (badge) {
      const labelMap = {
        AWAITING_PAYMENT: { text: 'Awaiting Payment', cls: 'status-gold' },
        VERIFICATION_PENDING: { text: 'Verification Pending', cls: 'status-gold' },
        PAYMENT_CANCELLED: { text: 'Cancelled', cls: 'status-danger' },
        PAYMENT_FAILED: { text: 'Submission Failed', cls: 'status-danger' },
        REGISTRATION_CONFIRMED: { text: 'Confirmed', cls: 'status-success' }
      };
      const meta = labelMap[record.status] || labelMap.AWAITING_PAYMENT;
      badge.textContent = meta.text;
      badge.className = 'status-pill ' + meta.cls;
    }

    const dateInput = document.getElementById('paymentDate');
    if (dateInput && !dateInput.value) dateInput.value = new Date().toISOString().split('T')[0];
  }

  function setTimelineStep(key) {
    const order = ['awaiting', 'initiated', 'pending', 'terminal'];
    const idx = order.indexOf(key);
    document.querySelectorAll('.pay-step-pill').forEach(function (pill) {
      const pIdx = order.indexOf(pill.getAttribute('data-st'));
      pill.classList.toggle('done', pIdx >= 0 && pIdx < idx);
      pill.classList.toggle('active', pIdx === idx);
    });
  }

  function showReceiptState(opts) {
    const panel = document.getElementById('pay-state-panel');
    panel.classList.remove('hidden');
    document.getElementById('pay-state-title').textContent = opts.title;
    const chipEl = document.getElementById('pay-state-chip');
    chipEl.textContent = opts.chip;
    chipEl.className = 'status-pill ' + opts.chipClass;
    document.getElementById('pay-state-msg').textContent = opts.message;

    const receiptBox = document.getElementById('pay-receipt-box');
    if (opts.receipt) {
      receiptBox.classList.remove('hidden');
      document.getElementById('rcpt-reg-id').textContent = opts.receipt.regId;
      document.getElementById('rcpt-utr').textContent = opts.receipt.utr;
      document.getElementById('rcpt-amount').textContent = opts.receipt.amount;
      document.getElementById('rcpt-event').textContent = opts.receipt.event;
      document.getElementById('rcpt-time').textContent = opts.receipt.time;
      document.getElementById('rcpt-status').textContent = opts.receipt.status;
    } else {
      receiptBox.classList.add('hidden');
    }

    const openBtn = document.getElementById('open-confirmation-btn');
    if (openBtn && opts.primaryHref) {
      openBtn.href = opts.primaryHref;
      openBtn.innerHTML = opts.primaryHtml;
    }
    const retryBtn = document.getElementById('retry-payment-btn');
    if (retryBtn && opts.retryLabel) retryBtn.textContent = opts.retryLabel;
  }

  function runFiveSecondSubmissionScreen(onDone) {
    const overlay = document.getElementById('pay-processing-overlay');
    const stepEl = document.getElementById('pay-overlay-step');
    const barEl = document.getElementById('pay-overlay-bar');
    if (!overlay) { onDone(); return; }

    overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    barEl.style.width = '12%';
    stepEl.textContent = 'Uploading payment screenshot and UTR reference...';

    const stages = [
      { delay: 1200, pct: 38, text: 'Recording transaction details against your Registration ID...' },
      { delay: 2500, pct: 68, text: 'Logging payment proof for organiser verification...' },
      { delay: 3900, pct: 92, text: 'Preparing your registration acknowledgement PDF...' }
    ];

    stages.forEach(function (st) {
      setTimeout(function () {
        barEl.style.width = st.pct + '%';
        stepEl.textContent = st.text;
      }, st.delay);
    });

    setTimeout(function () {
      barEl.style.width = '100%';
      overlay.classList.add('hidden');
      document.body.style.overflow = '';
      onDone();
    }, PROCESSING_DURATION_MS);
  }

  function init() {
    if (!document.getElementById('payment-form')) return;
    const regId = new URLSearchParams(window.location.search).get('regId');
    activeRecord = regId ? S.getRegistrationById(regId) : S.getActiveRegistration();

    if (!activeRecord) {
      document.getElementById('payment-missing-panel').classList.remove('hidden');
      document.getElementById('payment-content-panel').classList.add('hidden');
      return;
    }

    S.setActiveRegistrationId(activeRecord.registrationId);
    renderSummary(activeRecord);

    const fileInput = document.getElementById('paymentScreenshot');
    const screenshotStatus = document.getElementById('screenshotStatus');
    fileInput.addEventListener('change', async function () {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        screenshotStatus.textContent = 'Invalid file type. Upload JPG, PNG, or WEBP.';
        screenshotStatus.className = 'text-xs upload-status-err mt-1';
        UI.showToast('Please upload a JPG, PNG, or WEBP screenshot.', 'error');
        fileInput.value = '';
        return;
      }
      if (file.size > MAX_BYTES) {
        screenshotStatus.textContent = 'File exceeds 5 MB limit.';
        screenshotStatus.className = 'text-xs upload-status-err mt-1';
        UI.showToast('Screenshot exceeds 5 MB limit.', 'error');
        fileInput.value = '';
        return;
      }
      try {
        screenshotDataUrl = await S.compressImageFile(file, 900, 1200, 0.74, 'image/jpeg');
        const img = document.getElementById('screenshotPreview');
        img.src = screenshotDataUrl;
        img.classList.remove('hidden');
        document.getElementById('screenshotPlaceholder').classList.add('hidden');
        screenshotStatus.textContent = `Uploaded: ${file.name} (${(file.size / 1024).toFixed(0)} KB)`;
        screenshotStatus.className = 'text-xs upload-status-ok mt-1';
      } catch (err) {
        screenshotStatus.textContent = err.message || 'Could not load screenshot.';
        screenshotStatus.className = 'text-xs upload-status-err mt-1';
        UI.showToast(err.message || 'Could not load screenshot.', 'error');
      }
    });

    document.getElementById('payment-form').addEventListener('input', function (e) {
      if (e.target.classList.contains('error') && e.target.value.trim()) setFieldError(e.target, '');
    });

    document.getElementById('cancel-payment-btn').addEventListener('click', function () {
      if (isProcessing) return;
      activeRecord.status = 'PAYMENT_CANCELLED';
      S.upsertRegistration(activeRecord);
      renderSummary(activeRecord);
      setTimelineStep('awaiting');
      document.getElementById('payment-form').classList.add('hidden');
      showReceiptState({
        title: 'Payment Cancelled',
        chip: 'Cancelled',
        chipClass: 'status-danger',
        message: 'No payment details were recorded. You can return to registration or resume payment anytime.',
        receipt: null,
        primaryHref: 'registration.html?track=' + encodeURIComponent(activeRecord.eventId),
        primaryHtml: 'Return to Registration',
        retryLabel: 'Resume Payment'
      });
    });

    document.getElementById('retry-payment-btn').addEventListener('click', function () {
      if (isProcessing) return;
      document.getElementById('payment-form').classList.remove('hidden');
      document.getElementById('pay-state-panel').classList.add('hidden');
      setTimelineStep('awaiting');
    });

    document.getElementById('payment-form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (isProcessing) return;

      const utrEl = document.getElementById('utrNumber');
      const dateEl = document.getElementById('paymentDate');
      const amtEl = document.getElementById('amountPaid');
      const utr = utrEl.value.trim();
      const payDate = dateEl.value;
      const amt = Number(amtEl.value) || 0;

      let ok = true;
      if (!screenshotDataUrl) {
        screenshotStatus.textContent = 'Please upload your payment screenshot.';
        screenshotStatus.className = 'text-xs upload-status-err mt-1';
        UI.showToast('Please upload your payment screenshot.', 'error');
        ok = false;
      }
      if (utr.length < 6) {
        setFieldError(utrEl, 'Enter a valid transaction UTR / reference number (at least 6 characters).');
        ok = false;
      } else {
        setFieldError(utrEl, '');
      }
      if (!payDate) {
        setFieldError(dateEl, 'Select the payment date.');
        ok = false;
      } else {
        setFieldError(dateEl, '');
      }
      if (activeRecord.fees && activeRecord.fees.feePublished && amt <= 0) {
        setFieldError(amtEl, 'Enter a valid payment amount.');
        ok = false;
      } else {
        setFieldError(amtEl, '');
      }
      if (!ok) return;

      isProcessing = true;
      setTimelineStep('initiated');

      runFiveSecondSubmissionScreen(function () {
        const recordedAt = new Date();
        activeRecord.status = 'VERIFICATION_PENDING';
        activeRecord.payment = {
          utrNumber: utr,
          paymentDate: payDate,
          amountPaid: amt,
          screenshot: screenshotDataUrl,
          submittedAt: recordedAt.toISOString(),
          verified: false
        };

        if (!S.upsertRegistration(activeRecord)) {
          isProcessing = false;
          setTimelineStep('awaiting');
          showReceiptState({
            title: 'Could Not Save Payment Proof',
            chip: 'Failed',
            chipClass: 'status-danger',
            message: 'The uploaded screenshot could not be saved. Please try uploading a smaller JPG or PNG image and submit again.',
            receipt: null,
            primaryHref: 'registration.html?track=' + encodeURIComponent(activeRecord.eventId),
            primaryHtml: 'Back to Registration',
            retryLabel: 'Retry Upload'
          });
          return;
        }

        isProcessing = false;
        document.getElementById('payment-form').classList.add('hidden');
        renderSummary(activeRecord);
        setTimelineStep('terminal');
        showReceiptState({
          title: 'Payment Details Submitted',
          chip: 'Verification Pending',
          chipClass: 'status-gold',
          message: 'Your payment screenshot and UTR number have been recorded successfully. Final confirmation is completed by the organising team after reconciliation. Please do not make another payment. Your acknowledgement PDF is now ready to download.',
          receipt: {
            regId: activeRecord.registrationId,
            utr: utr,
            amount: S.formatINR(amt),
            event: activeRecord.eventSnapshot.name,
            time: recordedAt.toLocaleString('en-IN'),
            status: 'Payment Submitted — Verification Pending'
          },
          primaryHref: 'confirmation.html?regId=' + encodeURIComponent(activeRecord.registrationId),
          primaryHtml: '<i class="fa-solid fa-file-arrow-down"></i> Download Acknowledgement PDF',
          retryLabel: 'Update Payment Proof'
        });
      });
    });

    // If user returns after already submitting proof, keep the PDF action available
    if (activeRecord.payment && activeRecord.payment.utrNumber && activeRecord.status === 'VERIFICATION_PENDING') {
      document.getElementById('payment-form').classList.add('hidden');
      setTimelineStep('terminal');
      showReceiptState({
        title: 'Payment Details Submitted',
        chip: 'Verification Pending',
        chipClass: 'status-gold',
        message: 'Your payment screenshot and UTR reference are already on record and awaiting confirmation by the organising team. Please do not pay again.',
        receipt: {
          regId: activeRecord.registrationId,
          utr: activeRecord.payment.utrNumber,
          amount: S.formatINR(activeRecord.payment.amountPaid || 0),
          event: activeRecord.eventSnapshot.name,
          time: activeRecord.payment.submittedAt ? new Date(activeRecord.payment.submittedAt).toLocaleString('en-IN') : '—',
          status: 'Payment Submitted — Verification Pending'
        },
        primaryHref: 'confirmation.html?regId=' + encodeURIComponent(activeRecord.registrationId),
        primaryHtml: '<i class="fa-solid fa-file-arrow-down"></i> Download Acknowledgement PDF',
        retryLabel: 'Update Payment Proof'
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})(window, document);
