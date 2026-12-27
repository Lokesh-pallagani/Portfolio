/* =====================================================================
   AIML STUDENT PORTFOLIO — INTERACTIVITY & ANIMATIONS (script.js)
   Modules inside this file:
     1. Configuration & Project Case-Study Data (EDIT HERE FIRST)
     2. Utility Helpers (Reduced Motion, Toast, Safe Year)
     3. Theme Toggle (Light / Dark Blue Mode)
     4. Sticky Navbar, Scroll Progress, ScrollSpy & Mobile Drawer
     5. Interactive Neural-Network Canvas (60fps, DPR-scaled, Pauseable)
     6. Preloader & GSAP / ScrollTrigger / AOS / Typed.js Orchestration
     7. Project Cards, Category Filtering & 3D Tilt Hover
     8. Accessible Project Detail Modal (Focus Trap + Escape Support)
     9. Validated Contact Form & Copy Email Clipboard Helper
   ===================================================================== */

'use strict';

/* =====================================================================
   1. CONFIGURATION & PROJECT DATA
   Why: Keeping editable strings and project objects in one place lets
   you add, remove, or update case studies in seconds without touching
   complex DOM or layout markup.
   ===================================================================== */
const CONFIG = {
  contactEmail: 'pallaganilokesh13@gmail.com',
  typedStrings: [
    'AIML Student | Building Intelligent Solutions',
    'Machine Learning & Predictive Modeling',
    'Computer Vision, NLP & Data Analytics',
    'Turning Raw Data Into Reliable Products',
  ],
};

/* Custom crisp SVG banners — instant loading, zero broken image links,
   and sharp on every Retina screen. Replace with <img src="assets/...">
   inside renderProjectVisual() when you add your own screenshots. */
const PROJECT_ART = {
  bookmyshow: `
    <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BookMyShow Java console movie seat booking visualization">
      <defs>
        <linearGradient id="bgBms" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#060E21"/>
          <stop offset="100%" stop-color="#1E3A8A"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#bgBms)"/>
      <!-- Console window -->
      <rect x="48" y="38" width="544" height="284" rx="16" fill="#0B1733" stroke="rgba(125,211,252,0.32)" stroke-width="1.5"/>
      <rect x="48" y="38" width="544" height="34" rx="16" fill="rgba(255,255,255,0.06)"/>
      <circle cx="72" cy="55" r="5" fill="#38BDF8"/>
      <circle cx="90" cy="55" r="5" fill="#60A5FA"/>
      <circle cx="108" cy="55" r="5" fill="#93C5FD"/>
      <text x="320" y="60" text-anchor="middle" fill="#BAE6FD" font-family="monospace" font-size="12">BookMyShow.java — Console UI</text>
      <!-- Screen arc -->
      <path d="M110 112 Q320 82 530 112" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
      <text x="320" y="128" text-anchor="middle" fill="rgba(186,230,253,0.75)" font-family="Inter, sans-serif" font-size="10" letter-spacing="0.2em">SCREEN</text>
      <!-- Seat grid -->
      <g transform="translate(150,146)">
        <rect x="0" y="0" width="32" height="24" rx="5" fill="#1D4ED8"/><rect x="44" y="0" width="32" height="24" rx="5" fill="#1D4ED8"/>
        <rect x="88" y="0" width="32" height="24" rx="5" fill="#38BDF8"/><rect x="132" y="0" width="32" height="24" rx="5" fill="#38BDF8"/>
        <rect x="176" y="0" width="32" height="24" rx="5" fill="#1D4ED8"/><rect x="220" y="0" width="32" height="24" rx="5" fill="rgba(148,163,184,0.28)"/>
        <rect x="264" y="0" width="32" height="24" rx="5" fill="rgba(148,163,184,0.28)"/><rect x="308" y="0" width="32" height="24" rx="5" fill="#1D4ED8"/>

        <rect x="0" y="36" width="32" height="24" rx="5" fill="rgba(148,163,184,0.28)"/><rect x="44" y="36" width="32" height="24" rx="5" fill="#1D4ED8"/>
        <rect x="88" y="36" width="32" height="24" rx="5" fill="#1D4ED8"/><rect x="132" y="36" width="32" height="24" rx="5" fill="#38BDF8"/>
        <rect x="176" y="36" width="32" height="24" rx="5" fill="#38BDF8"/><rect x="220" y="36" width="32" height="24" rx="5" fill="#1D4ED8"/>
        <rect x="264" y="36" width="32" height="24" rx="5" fill="#1D4ED8"/><rect x="308" y="36" width="32" height="24" rx="5" fill="rgba(148,163,184,0.28)"/>

        <rect x="0" y="72" width="32" height="24" rx="5" fill="#1D4ED8"/><rect x="44" y="72" width="32" height="24" rx="5" fill="#1D4ED8"/>
        <rect x="88" y="72" width="32" height="24" rx="5" fill="#1D4ED8"/><rect x="132" y="72" width="32" height="24" rx="5" fill="#1D4ED8"/>
        <rect x="176" y="72" width="32" height="24" rx="5" fill="#1D4ED8"/><rect x="220" y="72" width="32" height="24" rx="5" fill="#1D4ED8"/>
        <rect x="264" y="72" width="32" height="24" rx="5" fill="#1D4ED8"/><rect x="308" y="72" width="32" height="24" rx="5" fill="#1D4ED8"/>
      </g>
      <!-- Summary pill -->
      <rect x="170" y="264" width="300" height="36" rx="18" fill="rgba(14,165,233,0.18)" stroke="rgba(56,189,248,0.5)"/>
      <text x="320" y="287" text-anchor="middle" fill="#E0F2FE" font-family="Inter, sans-serif" font-size="12.5" font-weight="600">4 Selected  •  1000+ Lines Core Java</text>
    </svg>`,
  hms: `
    <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hotel Management System Java dashboard visualization">
      <defs>
        <linearGradient id="bgHms" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0B1B3B"/>
          <stop offset="100%" stop-color="#1D4ED8"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#bgHms)"/>
      <rect x="44" y="38" width="552" height="284" rx="16" fill="#0B1733" stroke="rgba(147,197,253,0.32)" stroke-width="1.5"/>
      <!-- Sidebar -->
      <rect x="44" y="38" width="140" height="284" rx="16" fill="rgba(255,255,255,0.04)"/>
      <g fill="rgba(186,230,253,0.85)" font-family="Inter, sans-serif" font-size="11.5" font-weight="600">
        <rect x="60" y="72" width="108" height="28" rx="8" fill="#1D4ED8"/>
        <text x="74" y="90" fill="#FFFFFF">Bookings</text>
        <text x="74" y="128" fill="#94A3B8">Customers</text>
        <text x="74" y="160" fill="#94A3B8">Rooms</text>
        <text x="74" y="192" fill="#94A3B8">Employees</text>
        <text x="74" y="224" fill="#94A3B8">Billing</text>
        <text x="74" y="256" fill="#94A3B8">Feedback</text>
      </g>
      <!-- Top KPI cards -->
      <g transform="translate(206,66)">
        <rect width="114" height="66" rx="10" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.35)"/>
        <text x="16" y="30" fill="#7DD3FC" font-family="Poppins, sans-serif" font-size="20" font-weight="700">24</text>
        <text x="16" y="50" fill="#CBD5E1" font-family="Inter, sans-serif" font-size="11">Rooms Active</text>
        <rect x="130" width="114" height="66" rx="10" fill="rgba(37,99,235,0.22)" stroke="rgba(96,165,250,0.35)"/>
        <text x="146" y="30" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="20" font-weight="700">CRUD</text>
        <text x="146" y="50" fill="#CBD5E1" font-family="Inter, sans-serif" font-size="11">File Handling</text>
        <rect x="260" width="108" height="66" rx="10" fill="rgba(16,185,129,0.16)" stroke="rgba(110,231,183,0.35)"/>
        <text x="276" y="30" fill="#6EE7B7" font-family="Poppins, sans-serif" font-size="20" font-weight="700">PAID</text>
        <text x="276" y="50" fill="#CBD5E1" font-family="Inter, sans-serif" font-size="11">Auto Billing</text>
      </g>
      <!-- Record rows -->
      <g transform="translate(206,158)">
        <rect width="368" height="36" rx="8" fill="rgba(255,255,255,0.06)"/>
        <rect x="14" y="13" width="120" height="10" rx="5" fill="#60A5FA"/>
        <rect x="156" y="13" width="84" height="10" rx="5" fill="rgba(148,163,184,0.45)"/>
        <rect x="294" y="9" width="60" height="18" rx="9" fill="#0EA5E9"/>

        <rect y="48" width="368" height="36" rx="8" fill="rgba(255,255,255,0.04)"/>
        <rect x="14" y="61" width="144" height="10" rx="5" fill="#93C5FD"/>
        <rect x="176" y="61" width="76" height="10" rx="5" fill="rgba(148,163,184,0.45)"/>
        <rect x="294" y="57" width="60" height="18" rx="9" fill="#1D4ED8"/>

        <rect y="96" width="368" height="36" rx="8" fill="rgba(255,255,255,0.06)"/>
        <rect x="14" y="109" width="108" height="10" rx="5" fill="#38BDF8"/>
        <rect x="144" y="109" width="96" height="10" rx="5" fill="rgba(148,163,184,0.45)"/>
        <rect x="294" y="105" width="60" height="18" rx="9" fill="#0EA5E9"/>
      </g>
    </svg>`,
  fitlife: `
    <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="FitLife modern gym and fitness website preview">
      <defs>
        <linearGradient id="bgFit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#071530"/>
          <stop offset="100%" stop-color="#0E4A8A"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#bgFit)"/>
      <circle cx="520" cy="70" r="120" fill="#38BDF8" fill-opacity="0.16"/>
      <!-- Browser card -->
      <rect x="52" y="42" width="536" height="276" rx="18" fill="#0B1733" stroke="rgba(125,211,252,0.34)" stroke-width="1.5"/>
      <!-- Top nav bar -->
      <text x="80" y="78" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="16" font-weight="800">FIT<tspan fill="#38BDF8">LIFE</tspan></text>
      <rect x="468" y="60" width="92" height="24" rx="12" fill="rgba(56,189,248,0.16)" stroke="#38BDF8"/>
      <circle cx="484" cy="72" r="7" fill="#38BDF8"/>
      <text x="524" y="76" text-anchor="middle" fill="#E0F2FE" font-family="Inter, sans-serif" font-size="10" font-weight="600">DARK / LIGHT</text>
      <!-- Hero area -->
      <rect x="80" y="114" width="230" height="22" rx="6" fill="#FFFFFF"/>
      <rect x="80" y="148" width="180" height="14" rx="5" fill="rgba(186,230,253,0.55)"/>
      <rect x="80" y="178" width="128" height="34" rx="17" fill="#0EA5E9"/>
      <text x="144" y="200" text-anchor="middle" fill="#060E21" font-family="Inter, sans-serif" font-size="11.5" font-weight="700">WhatsApp Join</text>
      <!-- Pulse graphic -->
      <rect x="352" y="108" width="208" height="122" rx="14" fill="rgba(29,78,216,0.28)" stroke="rgba(125,211,252,0.3)"/>
      <polyline points="370,178 402,178 420,136 442,208 466,150 486,178 542,178" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Service pills -->
      <g transform="translate(80,250)">
        <rect width="144" height="44" rx="10" fill="rgba(255,255,255,0.06)"/>
        <text x="72" y="27" text-anchor="middle" fill="#E0F2FE" font-family="Inter, sans-serif" font-size="11.5" font-weight="600">Training Plans</text>
        <rect x="164" width="144" height="44" rx="10" fill="rgba(255,255,255,0.06)"/>
        <text x="236" y="27" text-anchor="middle" fill="#E0F2FE" font-family="Inter, sans-serif" font-size="11.5" font-weight="600">Nutrition Store</text>
        <rect x="328" width="152" height="44" rx="10" fill="rgba(255,255,255,0.06)"/>
        <text x="404" y="27" text-anchor="middle" fill="#E0F2FE" font-family="Inter, sans-serif" font-size="11.5" font-weight="600">Responsive UI</text>
      </g>
    </svg>`,
  orangeHotel: `
    <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ORANGE HOTEL responsive booking website preview">
      <defs>
        <linearGradient id="bgOh" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0B1B3B"/>
          <stop offset="65%" stop-color="#1E3A8A"/>
          <stop offset="100%" stop-color="#9A3412"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#bgOh)"/>
      <rect x="52" y="42" width="536" height="276" rx="18" fill="#0B1733" stroke="rgba(251,146,60,0.45)" stroke-width="1.5"/>
      <!-- Brand bar -->
      <text x="80" y="78" fill="#FDBA74" font-family="Poppins, sans-serif" font-size="15" font-weight="800" letter-spacing="0.06em">ORANGE <tspan fill="#FFFFFF">HOTEL</tspan></text>
      <rect x="478" y="60" width="84" height="24" rx="12" fill="#F97316"/>
      <text x="520" y="76" text-anchor="middle" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="10.5" font-weight="700">BOOK NOW</text>
      <!-- Room showcase cards -->
      <g transform="translate(80,108)">
        <rect width="146" height="128" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(251,146,60,0.28)"/>
        <rect x="10" y="10" width="126" height="68" rx="8" fill="rgba(249,115,22,0.28)"/>
        <rect x="12" y="90" width="84" height="10" rx="5" fill="#F8FAFC"/>
        <rect x="12" y="108" width="56" height="8" rx="4" fill="#FDBA74"/>

        <rect x="166" width="146" height="128" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(125,211,252,0.28)"/>
        <rect x="176" y="10" width="126" height="68" rx="8" fill="rgba(56,189,248,0.24)"/>
        <rect x="178" y="90" width="96" height="10" rx="5" fill="#F8FAFC"/>
        <rect x="178" y="108" width="60" height="8" rx="4" fill="#7DD3FC"/>

        <rect x="332" width="146" height="128" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(251,146,60,0.28)"/>
        <rect x="342" y="10" width="126" height="68" rx="8" fill="rgba(249,115,22,0.22)"/>
        <rect x="344" y="90" width="88" height="10" rx="5" fill="#F8FAFC"/>
        <rect x="344" y="108" width="54" height="8" rx="4" fill="#FDBA74"/>
      </g>
      <!-- Booking bar -->
      <rect x="80" y="256" width="478" height="40" rx="10" fill="rgba(255,255,255,0.08)" stroke="rgba(251,146,60,0.35)"/>
      <text x="319" y="281" text-anchor="middle" fill="#FFEDD5" font-family="Inter, sans-serif" font-size="12" font-weight="600">Rooms  •  Gallery  •  Offers  •  Guest Reviews  •  Booking Form</text>
    </svg>`,
  portfolio: `
    <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AIML student personal portfolio preview">
      <defs>
        <linearGradient id="bgPort" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#060E21"/>
          <stop offset="55%" stop-color="#0F2A66"/>
          <stop offset="100%" stop-color="#0EA5E9"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#bgPort)"/>
      <g stroke="rgba(186,230,253,0.32)" stroke-width="1.5">
        <line x1="90" y1="90" x2="180" y2="140"/>
        <line x1="180" y1="140" x2="140" y2="240"/>
        <line x1="470" y1="90" x2="545" y2="155"/>
        <line x1="470" y1="90" x2="430" y2="210"/>
      </g>
      <g fill="#7DD3FC">
        <circle cx="90" cy="90" r="4"/><circle cx="180" cy="140" r="5"/>
        <circle cx="140" cy="240" r="4"/><circle cx="470" cy="90" r="5"/>
        <circle cx="545" cy="155" r="4"/><circle cx="430" cy="210" r="4"/>
      </g>
      <rect x="130" y="54" width="380" height="252" rx="18" fill="rgba(11,27,59,0.78)" stroke="rgba(125,211,252,0.45)" stroke-width="1.5"/>
      <text x="320" y="138" text-anchor="middle" fill="#38BDF8" font-family="Inter, sans-serif" font-size="11" font-weight="700" letter-spacing="0.16em">AIML STUDENT PORTFOLIO</text>
      <text x="320" y="176" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="26" font-weight="800">Lokesh Pallagani</text>
      <rect x="200" y="198" width="240" height="10" rx="5" fill="rgba(186,230,253,0.45)"/>
      <rect x="202" y="232" width="110" height="34" rx="17" fill="#1D4ED8"/>
      <text x="257" y="253" text-anchor="middle" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="11" font-weight="600">Projects</text>
      <rect x="326" y="232" width="112" height="34" rx="17" fill="transparent" stroke="#7DD3FC" stroke-width="1.5"/>
      <text x="382" y="253" text-anchor="middle" fill="#E0F2FE" font-family="Inter, sans-serif" font-size="11" font-weight="600">Resume</text>
    </svg>`,
};

/* Your 5 Featured Projects — edit descriptions, results, or links anytime */
const PROJECTS = [
  {
    id: 'bookmyshow-java',
    title: 'Java CUI BookMyShow Application',
    category: 'Java Application',
    metric: '1000+ Lines',
    visual: PROJECT_ART.bookmyshow,
    summary:
      'A 1000+ line Java console application simulating movie booking workflows with movie selection, seat booking, customer details, validation and booking management.',
    problem:
      'Manual ticket booking workflows easily lead to double-booked seats, invalid user inputs, and inconsistent booking records.',
    approach:
      'Architected a structured Core Java Console User Interface (CUI) applying OOP principles to separate movie listings, interactive seat maps, customer details, input validation, and booking management menus.',
    results: [
      'Built a 1000+ line modular Java application handling complete end-to-end movie booking flows.',
      'Implemented strict input and seat-availability validation to prevent duplicate or invalid reservations.',
      'Organized clean console prompts and booking summaries for clear user navigation.',
    ],
    stack: ['Java', 'CUI', 'OOP', 'Booking', 'Validation'],
    github: 'https://github.com/Lokesh-pallagani',
    demo: '',
  },
  {
    id: 'hotel-management-java',
    title: 'Hotel Management System',
    category: 'Java Application',
    metric: 'End-to-End CRUD',
    visual: PROJECT_ART.hms,
    summary:
      'A Core Java CUI hotel-management application covering customer registration, employee and room records, bookings, availability, check-in/out, payment, bills and feedback.',
    problem:
      'Tracking guests, rooms, staff records, payments, and feedback manually creates administrative delays and record-keeping errors.',
    approach:
      'Developed a menu-driven Core Java CUI system using OOP and file handling to support full CRUD operations across customer registration, employee and room management, live availability checks, check-in/out workflows, bill generation, and guest feedback.',
    results: [
      'Covered the complete hotel lifecycle—from registration and room allocation to payment billing and feedback.',
      'Persisted operational records reliably using Java file handling without requiring an external database server.',
      'Documented working console dashboard output for quick recruiter and reviewer inspection.',
    ],
    stack: ['Java', 'OOP', 'CRUD', 'File Handling', 'Hotel Management'],
    github: 'https://github.com/Lokesh-pallagani/Hotal-Management-System/tree/main/HMS',
    demo: 'assets/Notepad%20User%20Dashboard%20Output(1).png',
    demoLabel: 'View Output',
  },
  {
    id: 'fitlife-web',
    title: 'FitLife — Modern Gym & Fitness Center',
    category: 'Web Project',
    metric: 'Dark / Light UI',
    visual: PROJECT_ART.fitlife,
    summary:
      'A responsive gym website with modern UI/UX, dark/light mode, animated sections, fitness services, nutrition products, social links and WhatsApp interactions.',
    problem:
      'Local fitness centers need an engaging, mobile-first website that lets prospective members explore plans and message the gym directly in one tap.',
    approach:
      'Designed and coded a responsive front end with HTML5, CSS3, and JavaScript featuring a dark/light theme switcher, smooth scroll animations, dedicated sections for training services and nutrition products, and direct WhatsApp inquiry links.',
    results: [
      'Delivered a polished, mobile-friendly experience deployed live on GitHub Pages.',
      'Integrated one-click WhatsApp interactions to reduce friction for membership inquiries.',
      'Included theme toggling and animated section reveals for modern UI/UX polish.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'WhatsApp'],
    github: 'https://github.com/Lokesh-pallagani/FitLife',
    demo: 'https://lokesh-pallagani.github.io/FitLife/',
    demoLabel: 'View Project',
  },
  {
    id: 'orange-hotel-web',
    title: 'ORANGE HOTEL Website',
    category: 'Web Project',
    metric: 'Responsive UI',
    visual: PROJECT_ART.orangeHotel,
    summary:
      'A professional hotel website concept featuring rooms, services, gallery, reviews, offers, booking form, contact details and a modern orange-themed UI.',
    problem:
      'Hospitality websites must present rooms, amenities, guest trust, and booking actions clearly across both mobile phones and desktop screens.',
    approach:
      'Crafted a cohesive orange-themed UI/UX hotel concept using HTML5 and CSS3 with structured sections for room categories, services, photo gallery, guest reviews, seasonal offers, an interactive booking form, and contact details.',
    results: [
      'Created a visually distinct hospitality layout balancing imagery, trust signals, and clear booking CTAs.',
      'Ensured responsive adaptation across mobile, tablet, and desktop viewports.',
      'Published both source code on GitHub and a live interactive preview online.',
    ],
    stack: ['HTML5', 'CSS3', 'UI/UX', 'Responsive Design', 'Hotel Website'],
    github: 'https://github.com/Lokesh-pallagani/orange',
    demo: 'https://professional-portfol-8qxa.bolt.host/',
    demoLabel: 'View Project',
  },
  {
    id: 'aiml-portfolio',
    title: 'AIML Student Portfolio Website',
    category: 'Personal Project',
    metric: 'Personal Brand',
    visual: PROJECT_ART.portfolio,
    summary:
      'A responsive personal portfolio presenting AIML education, Java skills, training, projects, certifications, achievements, GitHub and professional contact information.',
    problem:
      'AIML diploma students need a single, credible link to present academic training, technical skills, projects, and contact details to recruiters and freelance clients.',
    approach:
      'Built a fast, zero-build-tool single-page portfolio using HTML5, CSS3, and JavaScript featuring purposeful animations, structured project modals, certification cards, resume access, GitHub integration, and accessible contact links.',
    results: [
      'Consolidated education, skills, 5+ projects, certifications, and contact links into one scannable hub.',
      'Deployed live for free on GitHub Pages with responsive design across devices.',
      'Structured cleanly for ongoing updates as new AIML and software projects are completed.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Animation', 'UI/UX'],
    github: 'https://github.com/Lokesh-pallagani/Portfolio',
    demo: 'https://lokesh-pallagani.github.io/Portfolio/',
    demoLabel: 'View Project',
  },
];

/* =====================================================================
   2. UTILITY HELPERS
   ===================================================================== */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const supportsHoverTilt =
  window.matchMedia('(hover: hover) and (pointer: fine)').matches && !prefersReducedMotion;

const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
}

/* Auto-update footer copyright year */
const yearEl = document.getElementById('current-year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* =====================================================================
   3. THEME TOGGLE (LIGHT / DARK BLUE MODE)
   Why: Persisting the user's preference in localStorage avoids forcing
   them to toggle again on every visit.
   ===================================================================== */
const themeToggleBtn = document.getElementById('theme-toggle');
let neuralCanvasController = null;

function syncThemeButton(theme) {
  if (!themeToggleBtn) return;
  const isDark = theme === 'dark';
  themeToggleBtn.setAttribute('aria-pressed', String(isDark));
  themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

function initThemeToggle() {
  const root = document.documentElement;
  syncThemeButton(root.getAttribute('data-theme') || 'light');

  if (!themeToggleBtn) return;
  themeToggleBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('aiml-theme', next);
    } catch (e) { /* Ignore private-mode storage errors */ }
    syncThemeButton(next);
    if (neuralCanvasController) neuralCanvasController.refreshPalette();
  });
}

/* =====================================================================
   4. STICKY NAVBAR, SCROLL PROGRESS, SCROLLSPY & MOBILE DRAWER
   ===================================================================== */
function initNavigation() {
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinksWrap = document.getElementById('nav-links');
  const navBackdrop = document.getElementById('nav-backdrop');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const backToTop = document.getElementById('back-to-top');

  /* Update sticky header state & reading progress bar with rAF throttling */
  let ticking = false;
  function updateOnScroll() {
    const scrollY = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', scrollY > 24);

    if (progressBar) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(Math.max(scrollY / scrollable, 0), 1) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }
    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateOnScroll();

  /* Mobile drawer open/close helpers */
  function setDrawerOpen(open) {
    if (!menuToggle || !navLinksWrap || !navBackdrop) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    navLinksWrap.classList.toggle('is-open', open);
    navBackdrop.classList.toggle('is-open', open);
    document.body.classList.toggle('no-scroll', open);
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });
  }

  if (navBackdrop) {
    navBackdrop.addEventListener('click', () => setDrawerOpen(false));
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinksWrap && navLinksWrap.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  /* Active section highlighting via IntersectionObserver (fast & battery-friendly) */
  const sectionIds = navLinks
    .map((a) => a.getAttribute('href'))
    .filter((href) => href && href.startsWith('#'))
    .map((href) => href.slice(1));

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const match = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', match);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* Back-to-top button */
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }
}

/* =====================================================================
   5. INTERACTIVE NEURAL-NETWORK CANVAS
   Why: Instead of heavy video files, a lightweight 2D Canvas draws
   interconnected nodes representing a neural network. It pauses when
   scrolled off-screen to preserve 60fps performance and battery life.
   ===================================================================== */
function initNeuralCanvas() {
  const canvas = document.getElementById('neural-canvas');
  const hero = document.getElementById('hero');
  if (!canvas || !hero) return null;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  let width = 0;
  let height = 0;
  let particles = [];
  let rafId = null;
  let isVisible = true;
  const pointer = { x: null, y: null, radius: 145 };

  function getPalette() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return isDark
      ? { node: 'rgba(125, 211, 252, 0.85)', line: '56, 189, 248', lineAlpha: 0.24 }
      : { node: 'rgba(29, 78, 216, 0.65)', line: '29, 78, 216', lineAlpha: 0.16 };
  }

  let palette = getPalette();

  function createParticles() {
    const count = width < 640 ? 32 : width < 1024 ? 50 : 72;
    const speed = 0.38;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * speed * 2,
      vy: (Math.random() - 0.5) * speed * 2,
      r: Math.random() * 2 + 1.5,
    }));
  }

  function resize() {
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createParticles();
    if (prefersReducedMotion) drawFrame(false);
  }

  function drawFrame(advance = true) {
    ctx.clearRect(0, 0, width, height);
    const linkDist = width < 640 ? 105 : 138;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (advance) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        /* Subtle pointer repulsion keeps nodes lively around the cursor */
        if (pointer.x !== null && pointer.y !== null) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < pointer.radius && dist > 1) {
            const force = (pointer.radius - dist) / pointer.radius;
            p.x += (dx / dist) * force * 0.9;
            p.y += (dy / dist) * force * 0.9;
          }
        }
      }

      /* Draw synapse connections between nearby nodes */
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * palette.lineAlpha;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${palette.line}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      /* Highlight connection directly to cursor */
      if (advance && pointer.x !== null && pointer.y !== null) {
        const pDist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
        if (pDist < pointer.radius) {
          const alpha = (1 - pDist / pointer.radius) * (palette.lineAlpha * 1.9);
          ctx.beginPath();
          ctx.strokeStyle = `rgba(14, 165, 233, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      /* Draw node */
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = palette.node;
      ctx.fill();
    }
  }

  function animate() {
    if (!isVisible || prefersReducedMotion) {
      rafId = null;
      return;
    }
    drawFrame(true);
    rafId = requestAnimationFrame(animate);
  }

  /* Mouse listeners attached to hero so pointer-events stay none on canvas */
  hero.addEventListener('pointermove', (e) => {
    if (prefersReducedMotion) return;
    const rect = hero.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
  });

  hero.addEventListener('pointerleave', () => {
    pointer.x = null;
    pointer.y = null;
  });

  /* Resize debounce prevents excessive re-allocations */
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 160);
  });

  /* Pause canvas loop when hero is scrolled out of viewport */
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !prefersReducedMotion && !rafId) animate();
      },
      { threshold: 0.05 }
    );
    obs.observe(hero);
  }

  resize();
  if (!prefersReducedMotion) animate();

  return {
    refreshPalette() {
      palette = getPalette();
      if (prefersReducedMotion) drawFrame(false);
    },
  };
}

/* =====================================================================
   6. PRELOADER, TYPED.JS, AOS & GSAP / SCROLLTRIGGER ORCHESTRATION
   Why: Keeping each library focused on distinct DOM elements prevents
   conflicting transform animations and keeps motion buttery smooth.
   ===================================================================== */
function initTypedTagline() {
  const target = document.getElementById('typed-tagline');
  if (!target || prefersReducedMotion || typeof window.Typed === 'undefined') return;

  target.textContent = '';
  new window.Typed('#typed-tagline', {
    strings: CONFIG.typedStrings,
    typeSpeed: 48,
    backSpeed: 28,
    backDelay: 1800,
    startDelay: 250,
    loop: true,
    smartBackspace: true,
    cursorChar: '|',
  });
}

function initAOS() {
  if (typeof window.AOS === 'undefined') return;
  window.AOS.init({
    duration: 650,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
    disable: prefersReducedMotion,
  });
}

function applyStaticMotionFallbacks() {
  document.querySelectorAll('.skill-fill').forEach((el) => {
    const level = Number(el.dataset.level || 0) / 100;
    el.style.transform = `scaleX(${level})`;
  });

  document.querySelectorAll('.counter').forEach((el) => {
    el.textContent = el.dataset.target || '0';
  });
}

function initGSAPAnimations() {
  const hasGSAP = typeof window.gsap !== 'undefined';
  const hasScrollTrigger = typeof window.ScrollTrigger !== 'undefined';

  if (prefersReducedMotion || !hasGSAP) {
    applyStaticMotionFallbacks();
    return;
  }

  const gsap = window.gsap;
  if (hasScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

  /* 1) Hero Entrance Timeline — runs immediately after preloader clears */
  gsap.from('.hero-animate', {
    y: 26,
    opacity: 0,
    duration: 0.72,
    stagger: 0.1,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
  });

  if (!hasScrollTrigger) {
    applyStaticMotionFallbacks();
    return;
  }

  /* 2) Parallax Scroll Depth on ambient glows, profile visual & resume pattern */
  document.querySelectorAll('[data-parallax]').forEach((el) => {
    const speed = parseFloat(el.dataset.parallax) || 0.1;
    gsap.to(el, {
      y: () => speed * 260,
      ease: 'none',
      scrollTrigger: {
        trigger: el.parentElement || el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  });

  /* 3) Staggered Skill Cards Reveal (separate from AOS) */
  gsap.from('.skill-card', {
    y: 28,
    opacity: 0,
    duration: 0.65,
    stagger: 0.12,
    ease: 'power2.out',
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger: '.skills-grid',
      start: 'top 82%',
      once: true,
    },
  });

  /* 4) GPU-accelerated Skill Progress Bars (transform: scaleX) */
  document.querySelectorAll('.skill-card').forEach((card) => {
    const fills = card.querySelectorAll('.skill-fill');
    gsap.to(fills, {
      scaleX: (i, el) => Number(el.dataset.level || 0) / 100,
      duration: 1.05,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 84%',
        once: true,
      },
    });
  });

  /* 5) Animated Highlight Counters */
  document.querySelectorAll('.counter').forEach((counterEl) => {
    const target = Number(counterEl.dataset.target || 0);
    const proxy = { val: 0 };

    gsap.to(proxy, {
      val: target,
      duration: 1.35,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.stats-strip',
        start: 'top 86%',
        once: true,
      },
      onUpdate: () => {
        counterEl.textContent = String(Math.round(proxy.val));
      },
    });
  });
}

function initPreloader(onComplete) {
  const preloader = document.getElementById('preloader');
  const fill = document.getElementById('preloader-fill');

  if (!preloader || prefersReducedMotion) {
    if (preloader) preloader.remove();
    onComplete();
    return;
  }

  requestAnimationFrame(() => {
    if (fill) fill.style.transform = 'scaleX(0.65)';
  });

  let finished = false;
  function hide() {
    if (finished) return;
    finished = true;
    if (fill) fill.style.transform = 'scaleX(1)';
    setTimeout(() => {
      preloader.classList.add('is-hidden');
      onComplete();
      setTimeout(() => preloader.remove(), 500);
    }, 240);
  }

  if (document.readyState === 'complete') {
    hide();
  } else {
    window.addEventListener('load', hide, { once: true });
    /* Safety timeout ensures slow external CDN never traps the user on the preloader */
    setTimeout(hide, 1200);
  }
}

/* =====================================================================
   7. PROJECT CARDS, CATEGORY FILTERING & 3D TILT HOVER
   ===================================================================== */
function attachTiltEffect(card) {
  if (!supportsHoverTilt) return;

  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 6;
    const rotateX = -((y / rect.height) - 0.5) * 5;

    card.style.setProperty('--glare-x', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--glare-y', `${(y / rect.height) * 100}%`);
    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
  });

  card.addEventListener('pointerleave', () => {
    card.style.transform = '';
  });
}

function buildProjectCard(project, onOpen) {
  const article = document.createElement('article');
  article.className = 'project-card';
  article.dataset.category = project.category;

  const media = document.createElement('div');
  media.className = 'project-card__media';
  media.innerHTML = project.visual;

  const body = document.createElement('div');
  body.className = 'project-card__body';

  const meta = document.createElement('div');
  meta.className = 'project-card__meta';
  const catBadge = document.createElement('span');
  catBadge.className = 'badge badge--category';
  catBadge.textContent = project.category;
  const metricBadge = document.createElement('span');
  metricBadge.className = 'badge badge--metric';
  metricBadge.textContent = project.metric;
  meta.append(catBadge, metricBadge);

  const title = document.createElement('h3');
  title.className = 'project-card__title';
  title.textContent = project.title;

  const summary = document.createElement('p');
  summary.className = 'project-card__summary';
  summary.textContent = project.summary;

  const chipRow = document.createElement('div');
  chipRow.className = 'chip-row';
  project.stack.slice(0, 4).forEach((tech) => {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = tech;
    chipRow.appendChild(chip);
  });

  const footer = document.createElement('div');
  footer.className = 'project-card__footer';

  const ctaBtn = document.createElement('button');
  ctaBtn.type = 'button';
  ctaBtn.className = 'project-card__cta';
  ctaBtn.innerHTML = `<span>View Details</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;
  ctaBtn.addEventListener('click', () => onOpen(project, ctaBtn));

  const linksWrap = document.createElement('div');
  linksWrap.className = 'project-card__links';

  const ghLink = document.createElement('a');
  ghLink.href = project.github;
  ghLink.target = '_blank';
  ghLink.rel = 'noopener noreferrer';
  ghLink.className = 'project-card__icon-link';
  ghLink.setAttribute('aria-label', `${project.title} GitHub repository`);
  ghLink.innerHTML = `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`;
  linksWrap.appendChild(ghLink);

  if (project.demo) {
    const demoLink = document.createElement('a');
    demoLink.href = project.demo;
    demoLink.target = '_blank';
    demoLink.rel = 'noopener noreferrer';
    demoLink.className = 'project-card__icon-link';
    demoLink.setAttribute('aria-label', `${project.title} live preview`);
    demoLink.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`;
    linksWrap.appendChild(demoLink);
  }

  footer.append(ctaBtn, linksWrap);
  body.append(meta, title, summary, chipRow, footer);
  article.append(media, body);

  /* Clicking the visual banner also opens the case study smoothly */
  media.style.cursor = 'pointer';
  media.addEventListener('click', () => onOpen(project, ctaBtn));

  attachTiltEffect(article);
  return article;
}

/* =====================================================================
   8. ACCESSIBLE PROJECT DETAIL MODAL (FOCUS TRAP + ESCAPE SUPPORT)
   ===================================================================== */
function initProjectsAndModal() {
  const grid = document.getElementById('projects-grid');
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const modal = document.getElementById('project-modal');
  const modalDialog = modal ? modal.querySelector('.modal__dialog') : null;
  const closeBtn = document.getElementById('modal-close');

  if (!grid || !modal || !modalDialog) return;

  const modalMedia = document.getElementById('modal-media');
  const modalCategory = document.getElementById('modal-category');
  const modalMetric = document.getElementById('modal-metric');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalProblem = document.getElementById('modal-problem');
  const modalApproach = document.getElementById('modal-approach');
  const modalResults = document.getElementById('modal-results');
  const modalStack = document.getElementById('modal-stack');
  const modalGithub = document.getElementById('modal-github');
  const modalDemo = document.getElementById('modal-demo');

  let lastTrigger = null;

  function openModal(project, triggerEl) {
    lastTrigger = triggerEl || document.activeElement;
    modalMedia.innerHTML = project.visual;
    modalCategory.textContent = project.category;
    modalMetric.textContent = project.metric;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;
    modalProblem.textContent = project.problem;
    modalApproach.textContent = project.approach;

    modalResults.innerHTML = '';
    project.results.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalResults.appendChild(li);
    });

    modalStack.innerHTML = '';
    project.stack.forEach((tech) => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = tech;
      modalStack.appendChild(chip);
    });

    modalGithub.href = project.github;

    if (project.demo) {
      modalDemo.href = project.demo;
      const demoLabelEl = modalDemo.querySelector('span');
      if (demoLabelEl) demoLabelEl.textContent = project.demoLabel || 'Live Demo';
      modalDemo.hidden = false;
      modalDemo.style.display = '';
    } else {
      modalDemo.hidden = true;
      modalDemo.style.display = 'none';
    }

    modal.hidden = false;
    document.body.classList.add('no-scroll');
    modalDialog.scrollTop = 0;
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  /* Trap Tab focus inside modal for keyboard accessibility */
  modal.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      return;
    }
    if (e.key !== 'Tab') return;

    const focusables = modalDialog.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.querySelectorAll('[data-close-modal="true"]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  function renderProjects(filter = 'all') {
    grid.innerHTML = '';
    const filtered =
      filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

    filtered.forEach((project) => {
      grid.appendChild(buildProjectCard(project, openModal));
    });

    if (!prefersReducedMotion && typeof window.gsap !== 'undefined') {
      window.gsap.from(grid.children, {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderProjects(filter);
    });
  });

  renderProjects('all');
}

/* =====================================================================
   9. VALIDATED CONTACT FORM & COPY EMAIL HELPER
   ===================================================================== */
function initContact() {
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || CONFIG.contactEmail;
      try {
        await navigator.clipboard.writeText(email);
      } catch (err) {
        /* Fallback for non-HTTPS file:// previews */
        const temp = document.createElement('textarea');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }
      copyBtn.textContent = 'Copied!';
      showToast(`Email copied: ${email}`);
      setTimeout(() => {
        copyBtn.textContent = 'Copy';
      }, 2200);
    });
  }

  const form = document.getElementById('contact-form');
  if (!form) return;

  const successBox = document.getElementById('form-success');
  const mailtoFallback = document.getElementById('mailto-fallback');

  const rules = {
    name: (val) =>
      val.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).',
    email: (val) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())
        ? ''
        : 'Please enter a valid email address.',
    inquiry: (val) => (val.trim() ? '' : 'Please select an inquiry type.'),
    message: (val) =>
      val.trim().length >= 15
        ? ''
        : 'Please write a short message (at least 15 characters).',
  };

  function validateField(fieldName) {
    const input = form.elements[fieldName];
    const errorEl = document.getElementById(`${fieldName}-error`);
    if (!input || !errorEl) return true;

    const message = rules[fieldName](input.value);
    errorEl.textContent = message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    return !message;
  }

  /* Validate each field smoothly as the user leaves or corrects it */
  Object.keys(rules).forEach((name) => {
    const input = form.elements[name];
    if (!input) return;
    input.addEventListener('blur', () => validateField(name));
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') validateField(name);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (successBox) successBox.hidden = true;

    const results = Object.keys(rules).map((name) => ({
      name,
      valid: validateField(name),
    }));

    const firstInvalid = results.find((r) => !r.valid);
    if (firstInvalid) {
      form.elements[firstInvalid.name].focus();
      showToast('Please fix the highlighted fields.');
      return;
    }

    const nameVal = form.elements.name.value.trim();
    const emailVal = form.elements.email.value.trim();
    const inquiryVal = form.elements.inquiry.value.trim();
    const messageVal = form.elements.message.value.trim();

    if (mailtoFallback) {
      const subject = encodeURIComponent(`[Portfolio] ${inquiryVal} — from ${nameVal}`);
      const body = encodeURIComponent(
        `Hi,\n\n${messageVal}\n\nBest regards,\n${nameVal}\n${emailVal}`
      );
      mailtoFallback.href = `mailto:${CONFIG.contactEmail}?subject=${subject}&body=${body}`;
    }

    if (successBox) successBox.hidden = false;
    showToast('Message validated successfully!');
    form.reset();
    Object.keys(rules).forEach((name) => {
      form.elements[name].setAttribute('aria-invalid', 'false');
    });
  });
}

/* =====================================================================
   BOOTSTRAP ON DOM READY
   ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavigation();
  neuralCanvasController = initNeuralCanvas();
  initProjectsAndModal();
  initContact();

  initPreloader(() => {
    initTypedTagline();
    initAOS();
    initGSAPAnimations();
  });
});
