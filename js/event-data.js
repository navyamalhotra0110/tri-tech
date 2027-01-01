/* ==========================================================================
   TRI-TECH 2027 — EVENT-ISOLATED DATA REGISTRY
   Complete official & structured competition details for all three events.
   Zero cross-event data leakage. No invented scoring weights or unverified claims.
   ========================================================================== */

(function (window) {
  'use strict';

  const HOST_INSTITUTIONS = [
    {
      id: 'aiml',
      name: 'IIT Roorkee',
      fullName: 'Indian Institute of Technology Roorkee',
      eventName: 'AI/ML Hackathon',
      dates: '30 January 2027',
      logo: 'assets/logos/universities/iit-roorkee.svg',
      url: 'https://www.iitr.ac.in/',
      eventHref: 'events/aiml/index.html'
    },
    {
      id: 'cybersecurity',
      name: 'Doon University',
      fullName: 'Doon University, Dehradun',
      eventName: 'Cybersecurity Hackathon',
      dates: '31 January – 1 February 2027',
      logo: 'assets/logos/universities/doon-university.png',
      url: 'https://www.doonuniversity.ac.in/',
      eventHref: 'events/cybersecurity/index.html'
    },
    {
      id: 'datascience',
      name: 'NIT Uttarakhand',
      fullName: 'National Institute of Technology Uttarakhand',
      eventName: 'Data Science Hackathon',
      dates: '1–2 February 2027',
      logo: 'assets/logos/universities/nit-uttarakhand.png',
      url: 'https://www.nituk.ac.in/',
      eventHref: 'events/datascience/index.html'
    }
  ];

  const ALL_SPONSORS = [
    // AI/ML — IIT Roorkee
    { id: 'google-cloud', name: 'Google Cloud', category: 'Cloud Partner', event: 'aiml', logo: 'assets/logos/sponsors/google-cloud.svg', url: 'https://cloud.google.com/' },
    { id: 'microsoft-azure', name: 'Microsoft Azure', category: 'Technology Partner', event: 'aiml', logo: 'assets/logos/sponsors/microsoft-azure.svg', url: 'https://azure.microsoft.com/' },
    { id: 'code-crafter', name: 'Code Crafter', category: 'Innovation Partner', event: 'aiml', logo: 'assets/logos/sponsors/code-crafter.png', url: 'https://officialcodecrafters.in/' },
    { id: 'red-bull', name: 'Red Bull', category: 'Energy Partner', event: 'aiml', logo: 'assets/logos/sponsors/red-bull.svg', url: 'https://www.redbull.com/' },

    // Cybersecurity — Doon University
    { id: 'cisco', name: 'Cisco', category: 'Networking Partner', event: 'cybersecurity', logo: 'assets/logos/sponsors/cisco.svg', url: 'https://www.cisco.com/' },
    { id: 'namoid', name: 'NamoID', category: 'Technology Partner', event: 'cybersecurity', logo: 'assets/logos/sponsors/namoid-light.svg', url: 'https://namoid.in/' },
    { id: 'monster-energy', name: 'Monster Energy', category: 'Energy Partner', event: 'cybersecurity', logo: 'assets/logos/sponsors/monster-energy.webp', url: 'https://www.monsterenergy.com/' },

    // Data Science — NIT Uttarakhand
    { id: 'devfolio', name: 'Devfolio', category: 'Hackathon Partner', event: 'datascience', logo: 'assets/logos/sponsors/devfolio-lockup.svg', url: 'https://devfolio.co/' },
    { id: 'geeksforgeeks', name: 'GeeksforGeeks', category: 'Knowledge Partner', event: 'datascience', logo: 'assets/logos/sponsors/geeksforgeeks.svg', url: 'https://www.geeksforgeeks.org/' },
    { id: 'unstop', name: 'Unstop', category: 'Community Partner', event: 'datascience', logo: 'assets/logos/sponsors/unstop.svg', url: 'https://unstop.com/' },
    { id: 'bloomberg', name: 'Bloomberg', category: 'Industry Partner', event: 'datascience', logo: 'assets/logos/sponsors/bloomberg.svg', url: 'https://www.bloomberg.com/' }
  ];

  const JURY_PROFILES = [
    {
      id: 'peddoju',
      initials: 'SP',
      name: 'Dr. Sateesh Kumar Peddoju',
      designation: 'Professor, Dept. of Computer Science & Engineering',
      roleNote: 'Head, Institute Computer Centre',
      institution: 'IIT Roorkee',
      expertise: 'Cybersecurity, Network Security & Cloud Security',
      profileUrl: 'https://sateesh.iitr.ac.in/',
      tracks: ['cybersecurity']
    },
    {
      id: 'rohit',
      initials: 'RR',
      name: 'Dr. Raghvendra Singh Rohit',
      designation: 'Assistant Professor, Dept. of Computer Science & Engineering',
      roleNote: 'Mehta Family School of Data Science & AI',
      institution: 'IIT Roorkee',
      expertise: 'Cryptography, Cryptanalysis & Secure Implementations',
      profileUrl: '',
      tracks: ['cybersecurity']
    },
    {
      id: 'mishra',
      initials: 'PM',
      name: 'Dr. Preeti Mishra',
      designation: 'Assistant Professor, Dept. of Computer Science',
      roleNote: 'School of Technology',
      institution: 'Doon University, Dehradun',
      expertise: 'Cloud Security, Privacy, IoT, AI/ML & Cybersecurity',
      profileUrl: '',
      tracks: ['cybersecurity', 'aiml']
    },
    {
      id: 'kumar',
      initials: 'NK',
      name: 'Prof. Narender Kumar',
      designation: 'Professor, HOD (CS) & Dean, School of Technology',
      roleNote: 'Department of Computer Science',
      institution: 'Doon University, Dehradun',
      expertise: 'Data Science, Machine Learning & Computing Systems',
      profileUrl: '',
      tracks: ['aiml', 'datascience']
    }
  ];

  const GRAND_FINALE_TIMELINE = [
    { phase: 'Opening', title: 'Opening and Welcome', desc: 'Welcome programme bringing together finalists, mentors, and faculty from all three hackathons.' },
    { phase: 'Showcase 1', title: 'AI/ML Finalist Showcase', desc: 'Project demonstrations by finalist teams from the AI/ML Hackathon at IIT Roorkee.' },
    { phase: 'Showcase 2', title: 'Cybersecurity Finalist Showcase', desc: 'Demonstrations of defensive prototypes by the Top 10 finalist teams from Doon University.' },
    { phase: 'Showcase 3', title: 'Data Science Finalist Showcase', desc: 'Presentations and analytical walkthroughs by finalist teams from NIT Uttarakhand.' },
    { phase: 'Review', title: 'Jury Deliberation', desc: 'Common jury evaluation across all three technical domains.' },
    { phase: 'Awards', title: 'Winners and Prize Distribution', desc: 'Announcement of winners, cash prize distribution, certificates, trophies, and goodies.' },
    { phase: 'Celebration', title: 'Closing Celebration and DJ Night', desc: 'Group photographs, closing ceremony, music, and celebratory DJ Night.' }
  ];

  const SITES = {
    aiml: {
      id: 'aiml',
      name: 'AI/ML Hackathon',
      shortName: 'AI/ML',
      institution: 'IIT Roorkee',
      city: 'Roorkee, Uttarakhand',
      dates: '30 January 2027',
      durationLabel: '30 January 2027 · 09:00 AM – 06:00 PM',
      timing: '09:00 AM – 06:00 PM',
      banner: 'assets/images/aiml-banner.jpg',
      tagline: 'Innovate with Artificial Intelligence and Machine Learning.',
      description: 'An independent national hackathon hosted at IIT Roorkee on 30 January 2027, challenging teams to frame practical problems, engineer functional AI/ML prototypes, and present their solutions before domain evaluators.',
      stagesLabel: 'Proposed Competition Format',
      stagesNote: 'These three stages organise the activities within the confirmed 30 January 2027 event schedule. Final round formats and rubrics are issued by the organisers during the problem briefing.',
      dropdown: [
        { page: 'about', label: 'About', href: 'about.html', icon: 'fa-circle-info' },
        { page: 'themes', label: 'Themes', href: 'themes.html', icon: 'fa-layer-group' },
        { page: 'problem-statements', label: 'Stages & Guidelines', href: 'problem-statements.html', icon: 'fa-diagram-project' },
        { page: 'schedule', label: 'Schedule', href: 'schedule.html', icon: 'fa-calendar-days' },
        { page: 'jury', label: 'Jury Profiles', href: 'jury.html', icon: 'fa-scale-balanced' },
        { page: 'sponsors', label: 'Sponsors & Partners', href: 'sponsors.html', icon: 'fa-handshake' },
        { page: 'prizes', label: 'Prizes & Goodies', href: 'prizes.html', icon: 'fa-trophy' },
        { page: 'accommodation', label: 'Accommodation', href: 'accommodation.html', icon: 'fa-bed' },
        { page: 'faq', label: 'FAQs', href: 'faq.html', icon: 'fa-circle-question' },
        { page: 'contact', label: 'Contact', href: 'contact.html', icon: 'fa-envelope' }
      ],
      themes: [
        { num: '01', title: 'Generative AI', desc: 'Grounded copilots, multimodal generation, and domain-specific assistants.' },
        { num: '02', title: 'Computer Vision', desc: 'Medical imaging, geospatial sensing, inspection, and real-time safety systems.' },
        { num: '03', title: 'Natural Language Processing', desc: 'Multilingual Indic NLP, summarisation, accessibility, and civic Q&A.' },
        { num: '04', title: 'Healthcare AI', desc: 'Clinical triage assistance, diagnostic support, and patient care optimisation.' },
        { num: '05', title: 'Smart Education', desc: 'Adaptive learning engines, automated feedback, and inclusive tutoring.' },
        { num: '06', title: 'Sustainable AI', desc: 'Energy-efficient inference, environmental monitoring, and climate action.' },
        { num: '07', title: 'Responsible AI', desc: 'Bias auditing, explainability, privacy protection, and safety guardrails.' },
        { num: '08', title: 'Intelligent Automation', desc: 'Smart workflow orchestration, anomaly detection, and decision automation.' }
      ],
      rounds: [
        {
          num: 'STAGE 01',
          badge: 'Proposed Format',
          name: 'Problem Discovery & AI Ideation',
          time: '10:30 AM – 01:00 PM',
          day: '30 January 2027',
          desc: 'Includes the 10:30–11:00 AM problem statement briefing and Development Session 1 (11:00 AM – 01:00 PM).',
          objective: 'Understand the assigned problem statements, identify real-world use cases, and determine how AI/ML can meaningfully solve them.',
          activities: [
            'Problem understanding and scope decomposition.',
            'Identifying target users and a practical real-world use case.',
            'Exploring candidate AI/ML approaches and trade-offs.',
            'Understanding available datasets, limitations, and constraints.',
            'Drafting an initial solution architecture and planning the team workflow.'
          ],
          skills: 'Problem framing, AI systems thinking, dataset assessment, architecture design.',
          outcome: 'A clearly defined problem scope, proposed AI/ML approach, and initial development plan.',
          submission: 'Initial concept outline / architecture notes ready for the afternoon sprint.',
          evaluation: 'Evaluated during subsequent mentoring and final jury review based on clarity, relevance, and feasibility.'
        },
        {
          num: 'STAGE 02',
          badge: 'Proposed Format',
          name: 'Model Development & Innovation Sprint',
          time: '02:00 PM – 04:00 PM',
          day: '30 January 2027',
          desc: 'Focused Development Session 2 following the lunch break, turning ideation into a working prototype.',
          objective: 'Prepare data, implement an appropriate AI/ML pipeline, iterate through testing, and build a demonstrable prototype.',
          activities: [
            'Data preparation and preprocessing.',
            'Selecting an appropriate algorithm or model family.',
            'Initial model implementation, experimentation, and testing.',
            'Iteratively improving model performance and handling edge cases.',
            'Building a functional prototype and documenting the technical approach.'
          ],
          skills: 'Machine Learning, Deep Learning, NLP, Computer Vision, Predictive Analytics, Intelligent Automation (illustrative examples — not confirmed problem statements).',
          outcome: 'A working prototype or demonstrable AI/ML solution with documented technical choices.',
          submission: 'Source repository / notebook, working build, and concise technical documentation.',
          evaluation: 'Reviewed against correctness, originality, engineering execution, and alignment with the chosen problem.'
        },
        {
          num: 'STAGE 03',
          badge: 'Proposed Format',
          name: 'Submission, Validation & Evaluation',
          time: '04:00 PM – 06:00 PM',
          day: '30 January 2027',
          desc: 'Covers Project Submission & Evaluation (04:00–05:00 PM) and Jury Interaction & Results (05:00–06:00 PM).',
          objective: 'Submit the completed solution, validate claims transparently, demonstrate working behaviour, and respond to technical jury feedback.',
          activities: [
            'Final solution submission before the deadline.',
            'Testing, validation, and transparent reporting of limitations.',
            'Explaining model architecture and key engineering decisions.',
            'Live demonstration of the working prototype and practical applications.',
            'Technical presentation, jury Q&A, feedback, and results.'
          ],
          skills: 'Validation rigor, technical communication, live demonstration, critical thinking.',
          outcome: 'Completed jury evaluation, feedback, and AI/ML finalists selected for the Grand Finale.',
          submission: 'Final code/prototype, presentation deck, and concise summary of validation results.',
          evaluation: 'Assessed holistically by the AI/ML jury on technical quality, practical impact, and clarity of explanation.'
        }
      ],
      scheduleGroups: [
        {
          heading: '30 January 2027 — Official Schedule',
          items: [
            { time: '09:00 AM – 10:00 AM', title: 'Registration and Check-in', detail: 'Arrival, ID verification, and team check-in at IIT Roorkee.' },
            { time: '10:00 AM – 10:30 AM', title: 'Opening Ceremony', detail: 'Welcome address and overview of the AI/ML Hackathon.' },
            { time: '10:30 AM – 11:00 AM', title: 'Problem Statements and Guidelines', detail: 'Problem briefing, rules walkthrough, and Stage 1 kickoff.' },
            { time: '11:00 AM – 01:00 PM', title: 'Development Session 1 (Stage 1: Discovery & Ideation)', detail: 'Dataset analysis, architecture design, and initial development.' },
            { time: '01:00 PM – 02:00 PM', title: 'Lunch Break', detail: 'Scheduled meal break.' },
            { time: '02:00 PM – 04:00 PM', title: 'Development Session 2 (Stage 2: Model Sprint)', detail: 'Preprocessing, training, experimentation, and prototype build.' },
            { time: '04:00 PM – 05:00 PM', title: 'Submission and Evaluation (Stage 3)', detail: 'Final project submission, testing, and preliminary validation.' },
            { time: '05:00 PM – 06:00 PM', title: 'Jury Interaction and Results', detail: 'Live demonstrations, Q&A, feedback, and finalist results.' }
          ]
        }
      ],
      guidelines: [
        'Keep work original and cite all open-source libraries, pretrained models, and public datasets clearly.',
        'Submit prototype code, concise documentation, and a presentation deck within the 04:00 PM – 05:00 PM window.',
        'All illustrative technical areas (ML, Deep Learning, NLP, Computer Vision, Predictive Analytics, Automation) are examples of possible approaches — official problem statements are disclosed during briefing.',
        'Follow venue instructions, academic integrity standards, and scheduled timelines.'
      ],
      prizesNote: 'AI/ML Hackathon finalists are recognised at the common Grand Finale on 2 February 2027, sharing in the TRI-TECH 2027 ₹1.5 Lakh+ prize pool alongside certificates, trophies, and goodies.',
      accommodationNote: 'Accommodation details for IIT Roorkee AI/ML Hackathon participants are communicated separately by the IIT Roorkee track desk.',
      feeNote: 'Registration fee details for the AI/ML Hackathon at IIT Roorkee are published separately through the IIT Roorkee event desk. Doon University Cybersecurity fees do not apply to this event.',
      faqs: [
        { q: 'When and where is the AI/ML Hackathon held?', a: '30 January 2027 at IIT Roorkee, from 09:00 AM to 06:00 PM.' },
        { q: 'Are the three stages official confirmed rounds?', a: 'They represent the proposed competition format organising activities inside the existing 09:00 AM – 06:00 PM schedule until final round rules are formally issued.' },
        { q: 'Are Doon University fees or hostel rules applicable here?', a: 'No. IIT Roorkee AI/ML operates independently with its own schedule, fee communication, and accommodation arrangements.' },
        { q: 'What happens after results are announced?', a: 'Selected AI/ML finalists join the common Grand Finale on 2 February 2027 alongside finalists from Cybersecurity and Data Science.' }
      ]
    },

    cybersecurity: {
      id: 'cybersecurity',
      name: 'Cybersecurity Hackathon',
      shortName: 'Cybersecurity',
      institution: 'Doon University, Dehradun',
      city: 'Dehradun, Uttarakhand',
      dates: '31 January – 1 February 2027',
      durationLabel: '24 Hours · 10:00 AM – 10:00 AM',
      timing: '10:00 AM (31 Jan) – 10:00 AM (1 Feb)',
      banner: 'assets/images/cyber-banner.jpg',
      tagline: 'Test your cybersecurity skills through practical challenges and digital defence.',
      description: 'An intensive 24-hour Cybersecurity Hackathon at Doon University, Dehradun across five authorised sandbox rounds — Cyber Recon, Break the Web, Digital Forensics, Blue Team: Defend the Grid, and Build the Shield — culminating in Top 10 selection and final showcase.',
      stagesLabel: 'Five Competition Rounds',
      stagesNote: 'All technical challenges are restricted strictly to organiser-authorised sandbox environments. External-system scanning or unauthorised attacks are prohibited.',
      dropdown: [
        { page: 'about', label: 'About', href: 'about.html', icon: 'fa-circle-info' },
        { page: 'themes', label: 'Themes', href: 'themes.html', icon: 'fa-layer-group' },
        { page: 'rounds', label: 'Five Rounds', href: 'rounds.html', icon: 'fa-shield-halved' },
        { page: 'schedule', label: '24-Hour Schedule', href: 'schedule.html', icon: 'fa-calendar-days' },
        { page: 'rules', label: 'Rules & Device Policy', href: 'rules.html', icon: 'fa-scale-balanced' },
        { page: 'jury', label: 'Jury Profiles', href: 'jury.html', icon: 'fa-user-tie' },
        { page: 'sponsors', label: 'Sponsors & Partners', href: 'sponsors.html', icon: 'fa-handshake' },
        { page: 'prizes', label: 'Prizes & Goodies', href: 'prizes.html', icon: 'fa-trophy' },
        { page: 'accommodation', label: 'Accommodation', href: 'accommodation.html', icon: 'fa-bed' },
        { page: 'faq', label: 'FAQs', href: 'faq.html', icon: 'fa-circle-question' },
        { page: 'contact', label: 'Contact', href: 'contact.html', icon: 'fa-envelope' },
        { page: 'my-pass', label: 'My Pass', href: 'my-pass.html', icon: 'fa-id-badge' }
      ],
      themes: [
        { num: '01', title: 'Ethical Hacking', desc: 'Authorised vulnerability discovery and responsible testing methodology.' },
        { num: '02', title: 'Web Application Security', desc: 'OWASP Top 10, authentication, session safety, and access control.' },
        { num: '03', title: 'Network Security', desc: 'Packet inspection, segmentation, and intrusion detection workflows.' },
        { num: '04', title: 'Digital Forensics', desc: 'Mock evidence investigation, log analysis, and PCAP reconstruction.' },
        { num: '05', title: 'Cloud Security', desc: 'Identity hardening, container posture, and misconfiguration triage.' },
        { num: '06', title: 'AI Threat Detection', desc: 'Machine-assisted anomaly scoring and alert correlation.' },
        { num: '07', title: 'Ransomware Detection', desc: 'Behavioural telemetry, early indicators, and containment strategies.' },
        { num: '08', title: 'Zero Trust', desc: 'Least privilege, continuous verification, and micro-segmentation.' },
        { num: '09', title: 'Phishing Prevention', desc: 'URL/header analysis, email authentication, and user defence.' },
        { num: '10', title: 'Incident Response', desc: 'Containment playbooks, recovery procedures, and executive reporting.' }
      ],
      rounds: [
        {
          num: 'ROUND 01',
          badge: 'Authorised Sandbox',
          name: 'Cyber Recon',
          time: '10:00 AM – 12:00 PM',
          day: '31 January 2027 · 2 Hours',
          desc: 'Foundational reconnaissance and OSINT challenge set inside an authorised target environment.',
          objective: 'Gather accurate intelligence on provided targets, uncover exposed information, and map the authorised attack surface.',
          activities: [
            'Reconnaissance fundamentals and structured information gathering.',
            'Analysing provided target environments strictly within scope.',
            'Identifying exposed information and misconfigured metadata.',
            'Documenting observations clearly and mapping the attack surface.'
          ],
          skills: 'OSINT, asset discovery, analytical thinking, documentation, scope discipline.',
          outcome: 'A verified inventory of exposed information and structured reconnaissance notes.',
          submission: 'Competition portal responses plus concise observation summary.',
          evaluation: 'Assessed on accuracy of findings, methodology, clarity of documentation, and strict compliance with authorised scope.'
        },
        {
          num: 'ROUND 02',
          badge: 'Authorised Sandbox',
          name: 'Break the Web',
          time: '12:30 PM – 4:00 PM',
          day: '31 January 2027 · 3.5 Hours',
          desc: 'Hands-on web application security round using intentionally vulnerable applications hosted in isolated sandboxes.',
          objective: 'Identify web vulnerabilities, demonstrate them safely inside the competition environment, and document practical mitigations.',
          activities: [
            'Testing authentication and access control weaknesses.',
            'Evaluating input validation concepts and OWASP vulnerability classes.',
            'Safe proof-of-concept demonstrations inside authorised apps.',
            'Documenting findings alongside recommended mitigations.'
          ],
          skills: 'Web application security, OWASP concepts, HTTP inspection, remediation writing.',
          outcome: 'Verified sandbox vulnerability findings paired with actionable fix recommendations.',
          submission: 'Captured sandbox flags / evidence plus concise mitigation write-ups.',
          evaluation: 'Assessed on valid vulnerability identification, safe demonstration, and quality of mitigation guidance.'
        },
        {
          num: 'ROUND 03',
          badge: 'Forensic Lab',
          name: 'Digital Forensics',
          time: '5:00 PM – 8:00 PM',
          day: '31 January 2027 · 3 Hours',
          desc: 'Evidence-driven investigation covering provided files, forensic artefacts, metadata, and activity logs.',
          objective: 'Investigate mock evidence systematically, uncover suspicious activity, and reconstruct findings in an evidence-based report.',
          activities: [
            'Analysing digital evidence and provided forensic artefacts.',
            'Metadata extraction and inspection across files.',
            'Log investigation and network capture review.',
            'Identifying suspicious activity and reconstructing the sequence of events.'
          ],
          skills: 'Log analysis, metadata forensics, packet inspection, timeline reconstruction, reporting.',
          outcome: 'An accurate, evidence-backed incident timeline and list of identified indicators.',
          submission: 'Portal answers and a structured evidence-based forensic report.',
          evaluation: 'Assessed on factual accuracy, artefact traceability, timeline consistency, and clarity of reasoning.'
        },
        {
          num: 'ROUND 04',
          badge: 'SOC Simulation',
          name: 'Blue Team — Defend the Grid',
          time: '9:00 PM – 2:00 AM',
          day: '31 January – 1 February 2027 · 5 Hours',
          desc: 'Overnight defensive security operations simulation testing monitoring, prioritisation, and team coordination.',
          objective: 'Monitor simulated alerts, detect suspicious behaviour, prioritise incidents, and coordinate timely defensive responses.',
          activities: [
            'Monitoring simulated SOC alerts and analysing log streams.',
            'Identifying suspicious behaviour and distinguishing true positives.',
            'Incident prioritisation and threat detection.',
            'Executing defensive response, mitigation steps, and team coordination.'
          ],
          skills: 'SOC triage, log correlation, incident response, prioritisation, team coordination.',
          outcome: 'Contained simulated incidents backed by disciplined response logs and coordination.',
          submission: 'Response action logs, prioritised alert summary, and mitigation report.',
          evaluation: 'Assessed on detection quality, prioritisation logic, defensive effectiveness, and teamwork.'
        },
        {
          num: 'ROUND 05',
          badge: 'Defensive Build',
          name: 'Build the Shield',
          time: '3:00 AM – 10:00 AM',
          day: '1 February 2027 · 7 Hours',
          desc: 'Capstone engineering round to design, build, or improve a working defensive cybersecurity solution.',
          objective: 'Identify a concrete security problem, design an appropriate defence, implement and test a working solution, and demonstrate its value.',
          activities: [
            'Scoping a clear defensive cybersecurity problem.',
            'Designing an appropriate defensive architecture or tool.',
            'Implementing and testing the working solution or improvement.',
            'Preparing a live demonstration and concise technical explanation.'
          ],
          skills: 'Security engineering, prototyping, testing, technical presentation.',
          outcome: 'A working defensive cybersecurity tool, prototype, or security enhancement.',
          submission: 'Source code, technical documentation, live demonstration, project explanation, and presentation.',
          evaluation: 'Assessed on technical execution, defensive relevance, working demonstration, and clarity during jury questioning.'
        }
      ],
      activities: [
        { icon: 'fa-flag', title: 'Mini CTF', desc: 'Short, fast-paced bonus puzzles running between core rounds to keep analytical sharpness high.' },
        { icon: 'fa-bolt', title: 'Cyber Quiz', desc: 'Interactive rapid-fire quiz sessions testing core security concepts and real-world awareness.' },
        { icon: 'fa-brain', title: 'Tech Trivia', desc: 'Lighthearted team trivia rounds covering computing history, tools, and security culture.' },
        { icon: 'fa-comments', title: 'Networking Opportunities', desc: 'Informal conversations with peers, mentors, and fellow defenders across participating colleges.' },
        { icon: 'fa-mug-hot', title: 'Refreshment Breaks', desc: 'Scheduled meal, tea/coffee, and snack breaks keeping teams energised through the 24-hour sprint.' }
      ],
      scheduleGroups: [
        {
          heading: '31 January – 1 February 2027 (24-Hour Schedule)',
          items: [
            { time: '31 Jan · 08:30 AM – 10:00 AM', title: 'Check-in, ID Verification & Locker Submission', detail: 'Printed PDF & valid college ID check; secure personal phones in locker room.' },
            { time: '31 Jan · 10:00 AM – 12:00 PM', title: 'Round 1 — Cyber Recon', detail: 'Authorised reconnaissance, OSINT, and attack-surface documentation.' },
            { time: '31 Jan · 12:00 PM – 12:30 PM', title: 'Cyber Quiz & Lunch Break', detail: 'Interactive quiz and refreshment break.' },
            { time: '31 Jan · 12:30 PM – 04:00 PM', title: 'Round 2 — Break the Web', detail: 'Intentionally vulnerable apps & safe vulnerability documentation.' },
            { time: '31 Jan · 04:00 PM – 05:00 PM', title: 'Mini CTF & Refreshments', detail: 'Side challenges, networking, and snacks.' },
            { time: '31 Jan · 05:00 PM – 08:00 PM', title: 'Round 3 — Digital Forensics', detail: 'Metadata, logs, artefacts, and evidence-based reporting.' },
            { time: '31 Jan · 08:00 PM – 09:00 PM', title: 'Dinner & Tech Trivia', detail: 'Recharge before overnight defensive operations.' },
            { time: '31 Jan – 1 Feb · 09:00 PM – 02:00 AM', title: 'Round 4 — Blue Team: Defend the Grid', detail: 'Simulated SOC alerts, prioritisation, and defensive response.' },
            { time: '01 Feb · 02:00 AM – 03:00 AM', title: 'Overnight Refreshment Break', detail: 'Hot beverages, snacks, and Round 5 orientation.' },
            { time: '01 Feb · 03:00 AM – 10:00 AM', title: 'Round 5 — Build the Shield', detail: 'Build, test, document, and demonstrate a defensive cybersecurity solution.' },
            { time: '01–02 February 2027', title: 'Top 10 Finalist Selection & Project Showcase', detail: 'Top 10 teams proceed to final showcase & presentations. Complimentary hostel extension for Top 10 teams.' }
          ]
        }
      ],
      prizesNote: 'Cybersecurity finalists are honoured at the common Grand Finale on 2 February 2027 within the TRI-TECH 2027 ₹1.5 Lakh+ prize pool. Top 10 Doon University Cybersecurity teams also receive complimentary hostel extension for 1–2 February 2027.',
      faqs: [
        { q: 'What are the registration and hostel fees for Cybersecurity?', a: 'Team size is 4 participants. Registration fee is ₹199 per participant + applicable tax (₹796 + applicable tax per team). Hostel accommodation for 31 January – 1 February is ₹1,000 per person (₹4,000 per team), including mess.' },
        { q: 'Who gets the complimentary hostel extension?', a: 'Exclusively the Top 10 selected teams from the Doon University Cybersecurity Hackathon receive complimentary hostel extension for 1–2 February 2027.' },
        { q: 'When are hostel allocation details sent?', a: 'Hostel allocation details will be communicated to registered participants one week before the event via registered email.' },
        { q: 'What is the device policy?', a: 'Personal mobile phones are prohibited during designated competition rounds. Approved laptops are permitted, and a secure locker room facility is available for personal belongings and prohibited devices.' },
        { q: 'What is the ethical conduct policy?', a: 'No plagiarism, no cheating, no impersonation, and no unauthorised cyberattacks. All testing must remain strictly inside authorised sandbox environments.' }
      ]
    },

    datascience: {
      id: 'datascience',
      name: 'Data Science Hackathon',
      shortName: 'Data Science',
      institution: 'NIT Uttarakhand',
      city: 'Srinagar (Garhwal), Uttarakhand',
      dates: '1–2 February 2027',
      durationLabel: 'Two-Day Hackathon · 1–2 February 2027',
      timing: '1 Feb (09:00 AM+) – 2 Feb (04:00 PM)',
      banner: 'assets/images/datascience-banner.jpg',
      tagline: 'Turn complex data into meaningful insights and innovative solutions.',
      description: 'An independent Data Science Hackathon at NIT Uttarakhand spanning 1–2 February 2027, guiding teams through dataset discovery, preparation, analytical modelling, validation, and jury presentations.',
      stagesLabel: 'Proposed Competition Format',
      stagesNote: 'These five stages organise the activities within the confirmed 1–2 February 2027 NIT Uttarakhand schedule until final round rules are formally issued.',
      dropdown: [
        { page: 'about', label: 'About', href: 'about.html', icon: 'fa-circle-info' },
        { page: 'themes', label: 'Themes', href: 'themes.html', icon: 'fa-layer-group' },
        { page: 'problem-statements', label: 'Stages & Guidelines', href: 'problem-statements.html', icon: 'fa-diagram-project' },
        { page: 'schedule', label: 'Schedule', href: 'schedule.html', icon: 'fa-calendar-days' },
        { page: 'jury', label: 'Jury Profiles', href: 'jury.html', icon: 'fa-scale-balanced' },
        { page: 'sponsors', label: 'Sponsors & Partners', href: 'sponsors.html', icon: 'fa-handshake' },
        { page: 'prizes', label: 'Prizes & Goodies', href: 'prizes.html', icon: 'fa-trophy' },
        { page: 'accommodation', label: 'Accommodation', href: 'accommodation.html', icon: 'fa-bed' },
        { page: 'faq', label: 'FAQs', href: 'faq.html', icon: 'fa-circle-question' },
        { page: 'contact', label: 'Contact', href: 'contact.html', icon: 'fa-envelope' }
      ],
      themes: [
        { num: '01', title: 'Predictive Analytics', desc: 'Forecasting models, demand planning, and actionable risk scoring.' },
        { num: '02', title: 'Big Data', desc: 'High-volume data engineering, distributed pipelines, and stream analytics.' },
        { num: '03', title: 'Healthcare Analytics', desc: 'Clinical demand forecasting, outcomes analysis, and public health insights.' },
        { num: '04', title: 'Financial Analytics', desc: 'Transaction anomaly detection, credit explainability, and risk transparency.' },
        { num: '05', title: 'Climate and Environmental Data', desc: 'Rainfall anomalies, ecological monitoring, and regional resilience indices.' },
        { num: '06', title: 'Smart Cities', desc: 'Traffic forecasting, urban logistics, and sustainable resource dashboards.' },
        { num: '07', title: 'Data Visualisation', desc: 'Interactive dashboards, geospatial storytelling, and decision clarity.' },
        { num: '08', title: 'Data-driven Innovation', desc: 'Creative products combining statistical rigor with real-world utility.' }
      ],
      rounds: [
        {
          num: 'STAGE 01',
          badge: 'Proposed Format',
          name: 'Data Discovery & Problem Understanding',
          time: '10:30 AM – 01:00 PM',
          day: '1 February 2027',
          desc: 'Includes Problem Statement Reveal & Guidelines (10:30–11:00 AM) and initial Data Exploration & Development (11:00 AM – 01:00 PM).',
          objective: 'Understand the problem statement, inspect the provided dataset, evaluate quality, and define a clear analytical plan.',
          activities: [
            'Understanding the problem statement and expected outcome.',
            'Exploring the provided data, variables, and early patterns.',
            'Evaluating data quality and locating missing or inconsistent values.',
            'Defining the team’s analytical approach and milestones.'
          ],
          skills: 'Data literacy, schema inspection, problem scoping, analytical planning.',
          outcome: 'A clear analytical plan and documented understanding of the dataset.',
          submission: 'Initial analytical plan / notes for mentor feedback.',
          evaluation: 'Supports structured mentoring and downstream methodological review.'
        },
        {
          num: 'STAGE 02',
          badge: 'Proposed Format',
          name: 'Data Preparation & Exploration',
          time: '02:00 PM – 04:00 PM',
          day: '1 February 2027',
          desc: 'Focused cleaning, preprocessing, and exploratory analysis following the lunch break.',
          objective: 'Transform raw data into a clean, well-understood dataset backed by statistical observations and initial visualisations.',
          activities: [
            'Data cleaning and preprocessing.',
            'Exploratory Data Analysis (EDA) and statistical observations.',
            'Feature preparation and checking meaningful variable relationships.',
            'Creating initial visualisations to communicate early findings.'
          ],
          skills: 'Data wrangling, statistics, feature engineering, exploratory visualisation.',
          outcome: 'A prepared dataset and meaningful, reproducible analytical observations.',
          submission: 'Prepared notebook/pipeline and exploratory visuals.',
          evaluation: 'Assessed on data hygiene, sound statistical handling, and prevention of data leakage.'
        },
        {
          num: 'STAGE 03',
          badge: 'Proposed Format',
          name: 'Model Development & Analytical Innovation',
          time: '04:00 PM onwards',
          day: '1 February 2027',
          desc: 'Includes Mentor Interaction (04:00–05:00 PM), Development Session 2 (05:00–07:00 PM), and ongoing team work (07:00 PM onwards).',
          objective: 'Select suitable analytical methods, build and iterate models, interpret results responsibly, and refine the solution.',
          activities: [
            'Selecting suitable analytical or predictive modelling methods.',
            'Statistical analysis, model development, and controlled experimentation.',
            'Incorporating feedback from Mentor Interaction (04:00–05:00 PM).',
            'Refining the solution during Development Session 2 (05:00–07:00 PM) and evening work (07:00 PM+).'
          ],
          skills: 'Statistical modelling, predictive analytics, experiment tracking, interpretation.',
          outcome: 'A tested analytical model or data product producing interpretable insights.',
          submission: 'Iterative progress builds ready for final validation on Day 2.',
          evaluation: 'Reviewed on methodological appropriateness, interpretation rigor, and innovation.'
        },
        {
          num: 'STAGE 04',
          badge: 'Proposed Format',
          name: 'Final Validation & Submission',
          time: '09:00 AM – 11:00 AM',
          day: '2 February 2027',
          desc: 'Covers Final Development (09:00–10:00 AM) and Final Submission (10:00–11:00 AM).',
          objective: 'Verify calculations and results, complete visualisations and documentation, and submit the final project on time.',
          activities: [
            'Finalising analysis and checking numerical results.',
            'Validating the solution against stated assumptions.',
            'Polishing visualisations, dashboards, and reproducible documentation.',
            'Completing final submission before 11:00 AM.'
          ],
          skills: 'Validation discipline, reproducible documentation, data storytelling.',
          outcome: 'A validated, documented, submission-ready Data Science project.',
          submission: 'Reproducible code/notebooks, visualisations/dashboard, and summary presentation.',
          evaluation: 'Inputs directly into preliminary evaluation and finalist shortlisting.'
        },
        {
          num: 'STAGE 05',
          badge: 'Proposed Format',
          name: 'Finalist Presentation & Jury Evaluation',
          time: '11:00 AM – 04:00 PM',
          day: '2 February 2027',
          desc: 'Covers Preliminary Evaluation & Shortlisting (11:00 AM–01:00 PM), Lunch (01:00–02:00 PM), and Finalist Presentations & Jury Evaluation (02:00–04:00 PM).',
          objective: 'Present the problem, methodology, insights, and practical relevance clearly during jury evaluation.',
          activities: [
            'Preliminary evaluation and finalist shortlisting (11:00 AM – 01:00 PM).',
            'Finalist presentations explaining problem framing and methodology.',
            'Presenting insights, visualisations, and practical relevance.',
            'Jury interaction and evaluation (02:00 PM – 04:00 PM).'
          ],
          skills: 'Analytical storytelling, executive presentation, responding to technical questioning.',
          outcome: 'Data Science finalists advancing to the common Grand Finale.',
          submission: 'Final presentation slides and live walkthrough.',
          evaluation: 'Assessed holistically by the Data Science jury on analytical validity, insight depth, and practical impact.'
        }
      ],
      scheduleGroups: [
        {
          heading: 'Day 1 — 1 February 2027',
          items: [
            { time: '09:00 AM – 10:00 AM', title: 'Registration', detail: 'Arrival and team check-in at NIT Uttarakhand.' },
            { time: '10:00 AM – 10:30 AM', title: 'Opening', detail: 'Welcome address and event overview.' },
            { time: '10:30 AM – 11:00 AM', title: 'Problem Statements and Guidelines', detail: 'Release of datasets, guidelines, and Stage 1 briefing.' },
            { time: '11:00 AM – 01:00 PM', title: 'Data Exploration and Development', detail: 'Initial dataset inspection and analytical planning (Stage 1).' },
            { time: '01:00 PM – 02:00 PM', title: 'Lunch', detail: 'Scheduled meal break.' },
            { time: '02:00 PM – 04:00 PM', title: 'Model Development and Analysis', detail: 'Cleaning, EDA, preprocessing, and modelling (Stage 2).' },
            { time: '04:00 PM – 05:00 PM', title: 'Mentor Interaction', detail: 'Dedicated mentoring feedback session (Stage 3).' },
            { time: '05:00 PM – 07:00 PM', title: 'Development Session 2', detail: 'Model iteration, analysis refinement, and visualisations.' },
            { time: '07:00 PM onwards', title: 'Team Work and Progress', detail: 'Continued team development and milestone progress.' }
          ]
        },
        {
          heading: 'Day 2 — 2 February 2027',
          items: [
            { time: '09:00 AM – 10:00 AM', title: 'Final Development', detail: 'Verification, polish, and documentation (Stage 4).' },
            { time: '10:00 AM – 11:00 AM', title: 'Final Submission', detail: 'Deadline for final code, visualisations, and report.' },
            { time: '11:00 AM – 01:00 PM', title: 'Preliminary Evaluation and Shortlisting', detail: 'Technical review and shortlisting (Stage 5).' },
            { time: '01:00 PM – 02:00 PM', title: 'Lunch', detail: 'Scheduled meal break.' },
            { time: '02:00 PM – 04:00 PM', title: 'Finalist Presentations and Jury Evaluation', detail: 'Finalist pitches, demonstrations, and jury Q&A.' }
          ]
        }
      ],
      guidelines: [
        'Use reproducible notebooks/code and cite every external open dataset clearly.',
        'Avoid data leakage, cherry-picked splits, or unsupported statistical claims.',
        'Submit final analysis, visualisations, and documentation between 10:00 AM and 11:00 AM on 2 February.',
        'Finalist teams participate in the common Grand Finale on 2 February 2027.'
      ],
      prizesNote: 'Data Science finalists are recognised at the common Grand Finale on 2 February 2027 within the TRI-TECH 2027 ₹1.5 Lakh+ prize pool alongside certificates, trophies, and goodies.',
      accommodationNote: 'Accommodation details for NIT Uttarakhand Data Science Hackathon participants are issued separately through the NIT Uttarakhand event desk.',
      feeNote: 'Registration fee details for the Data Science Hackathon at NIT Uttarakhand are issued separately through the NIT Uttarakhand event desk. Doon University Cybersecurity fees do not apply to this event.',
      faqs: [
        { q: 'When and where is the Data Science Hackathon held?', a: '1–2 February 2027 at NIT Uttarakhand, starting at 09:00 AM on 1 February and concluding finalist evaluations at 04:00 PM on 2 February.' },
        { q: 'Are the five stages official confirmed rounds?', a: 'They are presented as the proposed competition format organising activities within the confirmed two-day schedule until final round rules are formally approved.' },
        { q: 'Are Doon University fees or accommodation extensions applicable here?', a: 'No. NIT Uttarakhand Data Science maintains separate registration, schedule, and accommodation arrangements.' },
        { q: 'What happens after finalist presentations on 2 February?', a: 'Selected Data Science finalists join the common TRI-TECH 2027 Grand Finale programme on 2 February 2027.' }
      ]
    }
  };

  window.TriTechData = {
    HOST_INSTITUTIONS: HOST_INSTITUTIONS,
    ALL_SPONSORS: ALL_SPONSORS,
    JURY_PROFILES: JURY_PROFILES,
    GRAND_FINALE_TIMELINE: GRAND_FINALE_TIMELINE,
    SITES: SITES
  };
})(window);
