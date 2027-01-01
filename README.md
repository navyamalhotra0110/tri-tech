# TRI-TECH 2027 — Central Portal + Three Event Websites

**Tagline:** THINK. CODE. INNOVATE.  
**Theme:** Three Institutions. Three Technology Domains. One National Challenge.  
**Dates:** 30 January – 2 February 2027  
**Organising Unit:** Tech Innovation Club, Doon University

Pure **HTML5, CSS3, and Vanilla JavaScript** platform combining one central TRI-TECH 2027 portal with **three independent event microsites** sharing a persistent TRI-TECH logo and Event Switcher dropdown.

## Architecture

- **Central Portal (13 pages + 3 redirects)**
  - `index.html`, `about.html`, `schedule.html`, `prizes.html`, `sponsors.html`, `jury.html`, `grand-finale.html`, `accommodation.html`, `faq.html`, `contact.html`, `registration.html`, `payment.html`, `confirmation.html`
  - Legacy redirects: `aiml.html`, `cybersecurity.html`, `datascience.html`
- **AI/ML Hackathon — IIT Roorkee (`events/aiml/`, 12 pages)**
  - Home, About, Themes, Problem Statements, Schedule, Jury, Sponsors, Prizes, Accommodation, Registration, FAQs, Contact
- **Cybersecurity Hackathon — Doon University (`events/cybersecurity/`, 14 pages)**
  - Home, About, Themes, Five Rounds, 24-Hour Schedule, Rules, Jury, Sponsors, Prizes, Accommodation, Registration, FAQs, Contact, My Pass
- **Data Science Hackathon — NIT Uttarakhand (`events/datascience/`, 12 pages)**
  - Home, About, Themes, Problem Statements, Schedule, Jury, Sponsors, Prizes, Accommodation, Registration, FAQs, Contact

## Assets & Configuration

- Palette: `#080B1A`, `#0D1226`, `#246BFD`, `#00D9FF`, `#8B5CF6`, `#B9A5FF`, `#F8FAFF`, `#A6B2CC`
- Typography: **Space Grotesk** headings, **Inter** body, **JetBrains Mono** technical labels
- Per-event visual identities via `data-site="aiml" | "cybersecurity" | "datascience"`
- Replace `assets/payment-qr/payment-qr.svg` with your live organiser UPI QR code
- Official sponsor logos live in `assets/logos/sponsors/` and university logos in `assets/logos/universities/`, configured inside `ALL_SPONSORS` and `HOST_INSTITUTIONS` in `js/event-data.js`
- AI/ML (IIT Roorkee) and Data Science (NIT Uttarakhand) fee/accommodation configs remain strictly separate from Doon University Cybersecurity (`₹199 + tax` & `₹1,000` hostel with mess included)
