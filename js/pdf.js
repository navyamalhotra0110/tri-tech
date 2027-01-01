/* ==========================================================================
   TRI-TECH 2027 — FORMAL INSTITUTIONAL A4 REGISTRATION PDF GENERATOR
   Clean white university-portal letterhead & acknowledgement document.
   Displays TRI-TECH 2027 logo + matching Host University logo via bundled
   data URIs (js/pdf-logos.js) for taint-free export over file:// and https://.
   Never fabricates official seals, faculty signatures, or bank verification.
   ========================================================================== */

(function (window, document) {
  'use strict';

  const S = window.TriTechStorage;

  const ACCENT_MAP = {
    aiml: '#1D4ED8',
    cybersecurity: '#0E7490',
    datascience: '#4338CA'
  };

  function makeQrDataUrl(text) {
    return new Promise(function (resolve) {
      if (typeof window.QRCode === 'undefined') { resolve(''); return; }
      const holder = document.createElement('div');
      holder.style.position = 'fixed';
      holder.style.left = '-9999px';
      document.body.appendChild(holder);
      try {
        new window.QRCode(holder, {
          text: String(text),
          width: 112,
          height: 112,
          colorDark: '#0F172A',
          colorLight: '#FFFFFF',
          correctLevel: window.QRCode.CorrectLevel.M
        });
        setTimeout(function () {
          const canvas = holder.querySelector('canvas');
          const img = holder.querySelector('img');
          const url = canvas ? canvas.toDataURL('image/png') : (img && img.src ? img.src : '');
          holder.remove();
          resolve(url);
        }, 90);
      } catch (e) {
        holder.remove();
        resolve('');
      }
    });
  }

  function getBrandLogoSrc() {
    if (window.TriTechPDFLogos && window.TriTechPDFLogos.tritech) return window.TriTechPDFLogos.tritech;
    return 'assets/logos/tritech-logo.svg';
  }

  function getHostLogoPath(eventId) {
    if (window.TriTechPDFLogos && window.TriTechPDFLogos[eventId]) return window.TriTechPDFLogos[eventId];
    if (window.TriTechData && window.TriTechData.HOST_INSTITUTIONS) {
      const found = window.TriTechData.HOST_INSTITUTIONS.find(function (u) { return u.id === eventId; });
      if (found) return found.logo;
    }
    const map = {
      aiml: 'assets/logos/universities/iit-roorkee.svg',
      cybersecurity: 'assets/logos/universities/doon-university.png',
      datascience: 'assets/logos/universities/nit-uttarakhand.png'
    };
    return map[eventId] || '';
  }

  function ensureExportSafeImages(container) {
    const imgs = Array.from(container.querySelectorAll('img'));
    imgs.forEach(function (img) {
      const src = img.getAttribute('src') || '';
      if (!src) { img.remove(); return; }
      if (!src.startsWith('data:')) {
        if (window.location.protocol === 'file:') img.remove();
        else img.setAttribute('crossorigin', 'anonymous');
      }
    });
  }

  function buildDoc(record, qrDataUrl) {
    const esc = S.escapeHtml;
    const ev = record.eventSnapshot || {};
    const fees = record.fees || {};
    const pay = record.payment || {};
    const participants = Array.isArray(record.participants) ? record.participants : [];
    const teamCount = participants.length || fees.teamSize || 1;
    const isVerified = Boolean(pay.verified === true && record.status === 'REGISTRATION_CONFIRMED');
    const isCyber = record.eventId === 'cybersecurity';
    const accent = ACCENT_MAP[record.eventId] || '#1D4ED8';

    const docTitle = isVerified
      ? 'OFFICIAL REGISTRATION CONFIRMATION'
      : 'REGISTRATION ACKNOWLEDGEMENT';
    const statusText = isVerified
      ? 'PAYMENT VERIFIED · CONFIRMED'
      : 'PAYMENT SUBMITTED — VERIFICATION PENDING';
    const statusColor = isVerified ? '#065F46' : '#92400E';
    const statusBg = isVerified ? '#ECFDF5' : '#FFFBEB';
    const statusBorder = isVerified ? '#A7F3D0' : '#FDE68A';

    const hostLogo = getHostLogoPath(record.eventId);
    const regDate = record.createdAt ? new Date(record.createdAt).toLocaleDateString('en-IN') : '—';
    const genTimestamp = new Date().toLocaleString('en-IN');

    const leaderPhoto = record.leaderPhoto
      ? `<img src="${record.leaderPhoto}" alt="Team Leader Photo" style="width:86px;height:108px;object-fit:cover;border:1px solid #94A3B8;border-radius:2px;display:block;margin:0 auto;" />`
      : `<div style="width:86px;height:108px;border:1px dashed #CBD5E1;display:flex;align-items:center;justify-content:center;font-size:8px;color:#64748B;margin:0 auto;">Photo Not Provided</div>`;

    const leaderSig = record.leaderSignature
      ? `<img src="${record.leaderSignature}" alt="Team Leader Signature" style="width:136px;height:40px;object-fit:contain;border:1px solid #CBD5E1;background:#FFFFFF;padding:2px;display:block;" />`
      : `<div style="width:136px;height:40px;border:1px dashed #CBD5E1;display:flex;align-items:center;justify-content:center;font-size:8px;color:#64748B;">Signature Not Provided</div>`;

    const qrBlock = qrDataUrl
      ? `<img src="${qrDataUrl}" alt="Registration Reference QR" style="width:74px;height:74px;border:1px solid #CBD5E1;padding:2px;background:#FFFFFF;display:block;margin:0 auto;" />`
      : `<div style="width:74px;height:74px;border:1px solid #CBD5E1;font-size:7.5px;display:flex;align-items:center;justify-content:center;text-align:center;color:#475569;margin:0 auto;">${esc(record.registrationId)}</div>`;

    const memberRows = participants.map(function (p, i) {
      return `
        <tr>
          <td style="padding:7px 9px;border:1px solid #CBD5E1;vertical-align:top;">
            <div style="font-weight:600;color:#0F172A;">${p.index || (i + 1)}. ${esc(p.fullName)}</div>
            <div style="font-size:8.2px;color:#475569;">${esc(p.role || (i === 0 ? 'Team Leader' : 'Member ' + (i + 1)))}${p.idNumber ? ' · ID: ' + esc(p.idNumber) : ''}</div>
          </td>
          <td style="padding:7px 9px;border:1px solid #CBD5E1;vertical-align:top;color:#1E293B;">
            <div>${esc(p.email)}</div>
            <div style="font-size:8.2px;color:#475569;">${esc(p.mobile)}</div>
          </td>
          <td style="padding:7px 9px;border:1px solid #CBD5E1;vertical-align:top;color:#1E293B;">
            <div>${esc(p.college)}</div>
            <div style="font-size:8.2px;color:#475569;">${esc(p.course)} · ${esc(p.branch)} (${esc(p.year)})</div>
          </td>
          <td style="padding:7px 9px;border:1px solid #CBD5E1;vertical-align:top;white-space:nowrap;color:#1E293B;">${esc(p.emergencyContact)}</td>
        </tr>
      `;
    }).join('');

    const feeSection = fees.feePublished
      ? `
        <table style="width:100%;border-collapse:collapse;font-size:9.2px;margin-top:6px;">
          <thead>
            <tr style="background:#F1F5F9;color:#0F172A;">
              <th style="padding:6px 9px;text-align:left;border:1px solid #CBD5E1;font-weight:700;">Fee Component</th>
              <th style="padding:6px 9px;text-align:right;border:1px solid #CBD5E1;font-weight:700;">Per Person</th>
              <th style="padding:6px 9px;text-align:right;border:1px solid #CBD5E1;font-weight:700;">Subtotal (${teamCount})</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding:6px 9px;border:1px solid #CBD5E1;">Registration Fee</td>
              <td style="padding:6px 9px;text-align:right;border:1px solid #CBD5E1;">${S.formatINR(fees.regPerPerson)}</td>
              <td style="padding:6px 9px;text-align:right;border:1px solid #CBD5E1;">${S.formatINR(fees.regSubtotal)}</td>
            </tr>
            <tr>
              <td style="padding:6px 9px;border:1px solid #CBD5E1;">Applicable Tax (${fees.taxPercent}%)</td>
              <td style="padding:6px 9px;text-align:right;border:1px solid #CBD5E1;">${S.formatINR(fees.taxPerPerson)}</td>
              <td style="padding:6px 9px;text-align:right;border:1px solid #CBD5E1;">${S.formatINR(fees.taxSubtotal)}</td>
            </tr>
            ${isCyber ? `<tr>
              <td style="padding:6px 9px;border:1px solid #CBD5E1;">Hostel Accommodation ${record.needsHostel ? '(31 Jan – 1 Feb, incl. mess)' : '(Not Opted)'}</td>
              <td style="padding:6px 9px;text-align:right;border:1px solid #CBD5E1;">${record.needsHostel ? S.formatINR(fees.hostelPerPerson) : '₹0'}</td>
              <td style="padding:6px 9px;text-align:right;border:1px solid #CBD5E1;">${record.needsHostel ? S.formatINR(fees.hostelSubtotal) : '₹0'}</td>
            </tr>` : ''}
            <tr style="background:#F8FAFC;">
              <td colspan="2" style="padding:7px 9px;text-align:right;border:1px solid #CBD5E1;font-weight:700;color:#0F172A;">Total Declared Payable</td>
              <td style="padding:7px 9px;text-align:right;border:1px solid #CBD5E1;font-weight:700;color:#0F172A;">${S.formatINR(fees.grandTotal)}</td>
            </tr>
          </tbody>
        </table>
      `
      : `<div style="padding:9px 12px;background:#F8FAFC;border:1px solid #CBD5E1;font-size:9.2px;color:#334155;">${esc(fees.feeSummaryText || 'Registration fee details are handled separately by the host institution registration desk.')}</div>`;

    const hostelBlock = isCyber
      ? `
        <div style="margin-top:14px;padding:9px 12px;border:1px solid #CBD5E1;border-left:3px solid ${accent};background:#F8FAFC;font-size:8.8px;color:#1E293B;line-height:1.5;">
          <strong style="color:#0F172A;">Accommodation Details (Doon University Cybersecurity Hackathon):</strong>
          ${record.needsHostel ? 'Hostel Opted — ₹1,000 per participant (31 January – 1 February 2027, including mess).' : 'Team opted out of hostel accommodation.'}
          Top 10 selected teams receive complimentary hostel extension for 1–2 February 2027.
          Hostel allocation details are communicated via registered email approximately one week before the event.
        </div>
      `
      : '';

    return `
      <div class="pdf-page" style="width:794px;min-height:1122px;background:#FFFFFF;color:#0F172A;font-family:'Inter',Arial,sans-serif;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;border-top:5px solid ${accent};">
        <div>
          <!-- Clean White Institutional Letterhead -->
          <div style="padding:22px 36px 16px;border-bottom:1.5px solid #0F172A;display:flex;align-items:center;justify-content:space-between;gap:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <img src="${getBrandLogoSrc()}" alt="TRI-TECH 2027" style="width:44px;height:44px;object-fit:contain;" />
              <div>
                <div style="font-family:'Space Grotesk',Arial,sans-serif;font-size:19px;font-weight:700;color:#0F172A;letter-spacing:0.3px;">TRI-TECH 2027</div>
                <div style="font-size:8.5px;letter-spacing:1.6px;color:#475569;text-transform:uppercase;">THINK. CODE. INNOVATE. · NATIONAL TECHNOLOGY HACKATHON</div>
                <div style="font-size:10px;color:${accent};font-weight:600;margin-top:2px;">${esc(ev.name || '')} — ${esc(ev.venue || '')}</div>
              </div>
            </div>
            ${hostLogo ? `<div style="padding:4px;display:flex;align-items:center;justify-content:center;"><img src="${hostLogo}" alt="Host Institution Logo" style="max-height:48px;max-width:106px;width:auto;height:auto;object-fit:contain;" /></div>` : ''}
          </div>

          <!-- Document Title & Status Strip -->
          <div style="padding:9px 36px;background:${statusBg};border-bottom:1px solid ${statusBorder};display:flex;justify-content:space-between;align-items:center;gap:12px;">
            <span style="font-size:9.8px;font-weight:700;letter-spacing:0.7px;color:${statusColor};">${docTitle}</span>
            <span style="font-size:8.4px;font-weight:700;color:${statusColor};font-family:'JetBrains Mono',monospace;">${statusText}</span>
          </div>

          <div style="padding:20px 36px;">
            <!-- Section 1: Registration Reference Panel -->
            <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;border:1px solid #CBD5E1;padding:12px 16px;background:#F8FAFC;margin-bottom:16px;">
              <div style="flex:1;display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px 14px;font-size:9.2px;">
                <div><div style="font-size:7.6px;color:#64748B;text-transform:uppercase;letter-spacing:0.5px;">Registration ID</div><div style="font-family:'JetBrains Mono',monospace;font-weight:700;font-size:11px;color:#0F172A;">${esc(record.registrationId)}</div></div>
                <div><div style="font-size:7.6px;color:#64748B;text-transform:uppercase;letter-spacing:0.5px;">Team ID</div><div style="font-family:'JetBrains Mono',monospace;font-weight:700;font-size:11px;color:#0F172A;">${esc(record.teamId)}</div></div>
                <div><div style="font-size:7.6px;color:#64748B;text-transform:uppercase;letter-spacing:0.5px;">Registration Date</div><div style="font-weight:600;color:#0F172A;">${esc(regDate)}</div></div>
                <div><div style="font-size:7.6px;color:#64748B;text-transform:uppercase;letter-spacing:0.5px;">Event Track</div><div style="font-weight:600;color:#0F172A;">${esc(ev.name || '—')}</div></div>
                <div><div style="font-size:7.6px;color:#64748B;text-transform:uppercase;letter-spacing:0.5px;">Event Date</div><div style="font-weight:600;color:#0F172A;">${esc(ev.dates || '—')}</div></div>
                <div><div style="font-size:7.6px;color:#64748B;text-transform:uppercase;letter-spacing:0.5px;">Institution / Venue</div><div style="font-weight:600;color:#0F172A;">${esc(ev.venue || '—')}</div></div>
              </div>
              <div style="text-align:center;flex-shrink:0;padding-left:12px;border-left:1px solid #CBD5E1;">
                ${qrBlock}
                <div style="font-size:7px;color:#475569;margin-top:3px;font-family:'JetBrains Mono',monospace;">Ref ID Only</div>
              </div>
            </div>

            <!-- Section 2: Team & Leader Verification -->
            <div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:${accent};border-bottom:1px solid #CBD5E1;padding-bottom:4px;margin-bottom:8px;">Team &amp; Primary Contact</div>
            <div style="display:grid;grid-template-columns:1fr 104px;gap:16px;padding:10px 14px;border:1px solid #CBD5E1;margin-bottom:16px;align-items:center;">
              <div style="font-size:9.4px;line-height:1.65;">
                <div><strong>Team Name:</strong> ${esc(record.teamName)} &nbsp;|&nbsp; <strong>Category:</strong> ${esc(record.teamType || '—')}</div>
                <div><strong>Institution:</strong> ${esc(record.teamCollege || '—')}${record.teamState ? ', ' + esc(record.teamState) : ''}</div>
                <div><strong>Team Leader:</strong> ${esc((record.leader || {}).name)} &nbsp;|&nbsp; <strong>College ID:</strong> ${esc((record.leader || {}).idNumber || '—')}</div>
                <div><strong>Email:</strong> ${esc((record.leader || {}).email)} &nbsp;|&nbsp; <strong>Phone:</strong> ${esc((record.leader || {}).phone)}</div>
                <div style="margin-top:8px;">
                  <div style="font-size:7.6px;color:#64748B;text-transform:uppercase;margin-bottom:3px;">Uploaded Team Leader Signature</div>
                  ${leaderSig}
                </div>
              </div>
              <div style="text-align:center;">
                ${leaderPhoto}
                <div style="font-size:7.4px;color:#475569;margin-top:3px;">Leader Photograph</div>
              </div>
            </div>

            <!-- Section 3: Participant Roster -->
            <div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:${accent};border-bottom:1px solid #CBD5E1;padding-bottom:4px;margin-bottom:8px;">Participant Details (${teamCount})</div>
            <table style="width:100%;border-collapse:collapse;font-size:8.9px;margin-bottom:16px;">
              <thead>
                <tr style="background:#F1F5F9;color:#0F172A;">
                  <th style="padding:6px 9px;text-align:left;border:1px solid #CBD5E1;font-weight:700;">Participant</th>
                  <th style="padding:6px 9px;text-align:left;border:1px solid #CBD5E1;font-weight:700;">Email / Phone</th>
                  <th style="padding:6px 9px;text-align:left;border:1px solid #CBD5E1;font-weight:700;">Institution &amp; Course</th>
                  <th style="padding:6px 9px;text-align:left;border:1px solid #CBD5E1;font-weight:700;">Emergency</th>
                </tr>
              </thead>
              <tbody>${memberRows}</tbody>
            </table>

            <!-- Section 4: Payment Information -->
            <div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:${accent};border-bottom:1px solid #CBD5E1;padding-bottom:4px;margin-bottom:4px;">Payment Information</div>
            ${feeSection}
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:8px;padding:9px 12px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:8.8px;">
              <div><div style="color:#64748B;font-size:7.4px;text-transform:uppercase;">Payment Status</div><div style="font-weight:700;color:${statusColor};">${isVerified ? 'Payment Verified' : 'Pending Verification'}</div></div>
              <div><div style="color:#64748B;font-size:7.4px;text-transform:uppercase;">Transaction / UTR</div><div style="font-family:'JetBrains Mono',monospace;font-weight:700;color:#0F172A;word-break:break-all;">${esc(pay.utrNumber || 'Not Submitted')}</div></div>
              <div><div style="color:#64748B;font-size:7.4px;text-transform:uppercase;">Amount Paid</div><div style="font-weight:700;color:#0F172A;">${pay.amountPaid ? S.formatINR(pay.amountPaid) : (fees.feePublished ? S.formatINR(fees.grandTotal) : 'Host Desk')}</div></div>
              <div><div style="color:#64748B;font-size:7.4px;text-transform:uppercase;">Payment Date</div><div style="font-weight:600;color:#0F172A;">${esc(pay.paymentDate || '—')}</div></div>
            </div>

            ${hostelBlock}

            <!-- Section 5: Entry Instructions -->
            <div style="margin-top:14px;padding:10px 13px;border:1px solid #0F172A;background:#FFFFFF;font-size:9px;line-height:1.55;">
              <strong style="text-transform:uppercase;letter-spacing:0.4px;color:#0F172A;">Entry Instructions:</strong>
              <ul style="margin:4px 0 0 16px;padding:0;color:#1E293B;">
                <li>Please carry a printed copy of this registration acknowledgement and a valid college ID card for entry verification.</li>
                <li>Report to the respective host institution check-in desk as per the published event schedule.</li>
                ${isCyber ? '<li>Follow Doon University device guidelines: personal mobile phones are prohibited during designated rounds; locker facilities are available.</li>' : ''}
              </ul>
            </div>
          </div>
        </div>

        <!-- Formal Institutional Document Footer -->
        <div style="padding:12px 36px;background:#F8FAFC;border-top:1px solid #CBD5E1;font-size:8px;color:#475569;line-height:1.45;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;">
            <strong style="color:#0F172A;">TRI-TECH 2027 · Tech Innovation Club, Doon University (Organising Unit)</strong>
            <span style="font-family:'JetBrains Mono',monospace;">Generated: ${esc(genTimestamp)}</span>
          </div>
          <div>
            ${isVerified
              ? 'Payment verified and confirmed for event check-in.'
              : 'Notice: Payment proof has been submitted and is pending final confirmation by the organising team. Present this printed acknowledgement with a valid college ID card at check-in.'}
          </div>
        </div>
      </div>
    `;
  }

  async function generateRegistrationPDF(record, options) {
    const opts = Object.assign({ download: true, filename: null }, options);
    if (!record) throw new Error('No registration record found.');
    if (typeof window.html2canvas === 'undefined' || !window.jspdf || !window.jspdf.jsPDF) {
      throw new Error('PDF libraries are unavailable. Please check your internet connection.');
    }

    const qrDataUrl = await makeQrDataUrl(record.registrationId);
    let sandbox = document.getElementById('pdf-render-sandbox');
    if (!sandbox) {
      sandbox = document.createElement('div');
      sandbox.id = 'pdf-render-sandbox';
      document.body.appendChild(sandbox);
    }
    sandbox.innerHTML = buildDoc(record, qrDataUrl);
    ensureExportSafeImages(sandbox);

    const imgs = Array.from(sandbox.querySelectorAll('img'));
    await Promise.all(imgs.map(function (img) {
      if (img.complete) return Promise.resolve();
      return new Promise(function (res) { img.onload = res; img.onerror = res; setTimeout(res, 1800); });
    }));

    const pageEl = sandbox.querySelector('.pdf-page');
    let canvas;
    try {
      canvas = await window.html2canvas(pageEl, { scale: 2, useCORS: true, allowTaint: false, backgroundColor: '#FFFFFF', logging: false, windowWidth: 794, imageTimeout: 0 });
    } catch (err) {
      sandbox.querySelectorAll('img[src^="data:image/svg"]').forEach(function (svgImg) { svgImg.remove(); });
      canvas = await window.html2canvas(pageEl, { scale: 2, useCORS: true, allowTaint: false, backgroundColor: '#FFFFFF', logging: false, windowWidth: 794, imageTimeout: 0 });
    }

    let imgData;
    try {
      imgData = canvas.toDataURL('image/jpeg', 0.94);
    } catch (taintErr) {
      sandbox.querySelectorAll('img[src^="data:image/svg"]').forEach(function (svgImg) { svgImg.remove(); });
      const cleanCanvas = await window.html2canvas(pageEl, { scale: 2, useCORS: true, allowTaint: false, backgroundColor: '#FFFFFF', logging: false, windowWidth: 794, imageTimeout: 0 });
      imgData = cleanCanvas.toDataURL('image/jpeg', 0.94);
    }

    const jsPDF = window.jspdf.jsPDF;
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
    pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);
    sandbox.innerHTML = '';

    const filename = opts.filename || `TRITECH-2027-${record.registrationId}.pdf`;
    if (opts.download) pdf.save(filename);
    return { pdf: pdf, filename: filename };
  }

  async function printRegistrationPDF(record) {
    const res = await generateRegistrationPDF(record, { download: false });
    const win = window.open(res.pdf.output('bloburl'), '_blank');
    if (win) { win.focus(); setTimeout(function () { try { win.print(); } catch (e) {} }, 700); }
    else window.print();
  }

  window.TriTechPDF = { generateRegistrationPDF: generateRegistrationPDF, printRegistrationPDF: printRegistrationPDF };
})(window, document);
