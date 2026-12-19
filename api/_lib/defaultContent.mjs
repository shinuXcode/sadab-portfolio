export const defaultContent = {
  profile: { name: 'Sadab', role: 'Student Developer', tagline: 'Building practical software, interactive learning tools and ideas into usable products.', location: 'Katihar, Bihar, India', bio: 'I am a student developer interested in building useful software. My work spans offline-first notes and reading tools, retail workflows, web interfaces and interactive physics simulations. I learn by breaking problems down, building small versions, testing them and improving the details.', resumeDriveLink: '', email: 'mrsadabflight@gmail.com', githubUsername: 'shinuXcode' },
  homepage: { eyebrow: 'STUDENT DEVELOPER / BUILDER', headline: 'I turn ideas into useful software.', subheadline: 'Offline-first products, thoughtful interfaces and interactive experiments.', primaryCta: 'Explore projects', secondaryCta: 'Open simulations', availability: 'Building and learning', announcement: 'Snotee, SBILL and the physics lab are in active development.', showAnnouncement: false },
  copy: { quote: "I build to learn, then refine until it becomes useful.", aboutTitle: 'About Sadab', aboutIntro: 'I am a student developer who learns by building practical products. I work across web apps, offline-first software, business tools and interactive physics experiments.', aboutFocusTitle: 'What I focus on', aboutFocus: 'I focus on clear workflows, responsive interfaces, local-first data and tools that solve a real problem.', aboutApproachTitle: 'How I approach a problem', aboutApproach: 'My process is simple: understand the problem, build a useful first version, test the edge cases and keep improving it.', featuredEyebrow: 'SELECTED WORK', featuredTitle: 'Featured projects', featuredLinkLabel: 'All projects', physicsEyebrow: 'INTERACTIVE LEARNING', physicsTitle: 'Sadab Physics Lab', physicsDescription: 'Run interactive experiments and explore mechanics directly in the browser.', currentlyTitle: 'Currently', currentlyDescription: 'Explore the latest work and experiments.', currentlyLinkLabel: 'See updates', simulationsTitle: 'Simulations.', labTitle: 'The experimental lab.', labIntro: 'Interactive physics, prototypes and ideas in progress.', labWorkspaceTitle: 'Physics Lab', labWorkspaceIntro: 'Explore motion, forces and formulas directly in the lab. Choose an experiment to begin.', galleryTitle: 'A visual archive.', galleryIntro: 'Selected images published from the Control Room.', nowTitle: 'Currently in the workshop.', nowIntro: 'What I am learning, building and exploring right now.', contactTitle: 'Contact Sadab.', homeIntro: 'I build practical software while learning the engineering behind it. Browse the products, experiments and prototypes I am working on.', simulationsIntro: 'Explore browser-based physics experiments and calculators. Change the variables, observe the model and compare the results.', projectsTitle: 'Projects and products', projectsDescription: 'A collection of shipped foundations, active builds and experiments. Every status describes the current stage, not a promise of production readiness.', footerText: 'Sadab.dev — student developer, product experiments and interactive learning.' },
  now: { status: 'Building and learning', learning: ['Python', 'JavaScript', 'Physics and mathematics'], building: ['Snotee', 'SBILL', 'Sinvo', 'Sadab Physics Lab'], exploring: ['Offline-first software', 'Product design', 'AI-assisted development'], reading: '', updatedAt: new Date().toISOString() },
  seo: { title: 'Sadab.dev — Student Developer and Projects', description: 'Projects by Sadab: Snotee, SBILL, Sinvo, Shop-PMT, offline-first tools and interactive physics simulations.', keywords: 'Sadab, student developer, Snotee, SBILL, Sinvo, Shop-PMT, physics simulations, offline-first apps', ogImage: '', canonicalBase: 'https://sadab0.vercel.app' },
  socials: [{label:'GitHub',icon:'GH',url:'https://github.com/shinuXcode',image:'',svgCode:''},{label:'Instagram',icon:'IG',url:'https://instagram.com/sadab_01_',image:'',svgCode:''},{label:'Email',icon:'@',url:'mailto:mrsadabflight@gmail.com',image:'',svgCode:''}],
  projects: [
  {
    "id": "snotee",
    "title": "Snotee",
    "desc": "An offline-first handwriting and note-taking workspace with PDF annotation, local files and optional user-owned cloud storage.",
    "status": "In development",
    "tags": [
      "Flutter",
      "SQLite",
      "Handwriting",
      "PDF",
      "BYOC"
    ],
    "github": "https://github.com/shinuXcode/Snote",
    "link": "https://snotee.vercel.app",
    "featured": true,
    "showLiveButton": true,
    "showGithubButton": true,
    "features": [
      "Handwriting and rich-text notes",
      "PDF import, annotation and export",
      "Local-first storage; no Snotee account required",
      "Optional encrypted BYOC storage adapters"
    ],
    "problem": "A note-taking app should remain usable without forcing an account or a vendor-owned cloud.",
    "solution": "Keep notes on-device and let users connect storage they already control.",
    "logoText": "SN",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#151515\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#ffffff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#ffffff\">SN</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#ffffff\" opacity=\".8\"/></svg>",
    "visible": true
  },
  {
    "id": "sbill",
    "title": "SBILL",
    "desc": "Offline-first billing and shop-management software designed around Indian retail workflows.",
    "status": "In development",
    "tags": [
      "Flutter",
      "Dart",
      "SQLite",
      "POS",
      "Retail"
    ],
    "github": "https://github.com/shinuXcode/shop-inventory-app",
    "featured": true,
    "showLiveButton": false,
    "showGithubButton": true,
    "features": [
      "POS billing and inventory management",
      "GST, CGST/SGST and IGST calculations",
      "A4 invoices and 80 mm thermal PDF receipts",
      "Customer and supplier ledgers, returns and backups"
    ],
    "problem": "Small shops need practical billing and stock workflows without depending on a permanent internet connection.",
    "solution": "Use local SQLite as the working source of truth, with optional cloud capabilities.",
    "logoText": "SB",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#2447a5\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#ffffff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#ffffff\">SB</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#ffffff\" opacity=\".8\"/></svg>",
    "visible": true
  },
  {
    "id": "sinvo",
    "title": "Sinvo",
    "desc": "A local-first shop inventory and billing PWA with an Android WebView wrapper.",
    "status": "Functional MVP",
    "tags": [
      "React",
      "TypeScript",
      "Vite",
      "PWA",
      "IndexedDB"
    ],
    "github": "https://github.com/shinuXcode/sinvo",
    "featured": true,
    "showLiveButton": false,
    "showGithubButton": true,
    "features": [
      "Product and stock management",
      "Billing and sales history",
      "Customer credit tracking and reports",
      "Offline browser storage and JSON backup"
    ],
    "problem": "Shop tools should continue to work when connectivity is unreliable.",
    "solution": "Use IndexedDB and a PWA shell rather than requiring a hosted database or account.",
    "logoText": "S",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#175b48\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#ffffff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#ffffff\">S</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#ffffff\" opacity=\".8\"/></svg>",
    "visible": true
  },
  {
    "id": "invo",
    "title": "Sadab Invo",
    "desc": "An early React Native and Expo foundation for mobile shop inventory and billing.",
    "status": "Prototype",
    "tags": [
      "React Native",
      "Expo",
      "TypeScript",
      "AsyncStorage"
    ],
    "github": "https://github.com/shinuXcode/invo",
    "featured": false,
    "showLiveButton": false,
    "showGithubButton": true,
    "features": [
      "Local product inventory",
      "Fast name, SKU, category and IMEI search",
      "Stock value and low-stock metrics",
      "Local persistence with Android build workflow"
    ],
    "problem": "A lightweight mobile-first foundation for shop stock management.",
    "solution": "Start with local-first product records and a compact mobile workflow.",
    "logoText": "IN",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#6b4da3\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#ffffff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#ffffff\">IN</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#ffffff\" opacity=\".8\"/></svg>",
    "visible": true
  },
  {
    "id": "shop-pmt",
    "title": "Shop-PMT",
    "desc": "A unified commerce and shop-operations platform for Piyare Mobile Telecom, spanning storefront, customer app and management app.",
    "status": "In development",
    "tags": [
      "Flutter",
      "Next.js",
      "Cloudflare",
      "D1",
      "Retail"
    ],
    "github": "https://github.com/piyareBackend/Shop-pmt",
    "featured": true,
    "showLiveButton": false,
    "showGithubButton": true,
    "features": [
      "Customer storefront and mobile app",
      "Management app for POS, inventory, orders and repairs",
      "Shared API and transactional data model",
      "Offline-first clients with sync architecture"
    ],
    "problem": "Retail operations were fragmented across customer ordering, shop inventory and repair workflows.",
    "solution": "Build a shared platform with storefront, customer and staff-facing applications.",
    "logoText": "PMT",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#1c5fa8\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#ffffff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"34\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#ffffff\">PMT</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#ffffff\" opacity=\".8\"/></svg>",
    "visible": true
  },
  {
    "id": "new-note",
    "title": "New Note",
    "desc": "A Flutter handwriting notebook prototype with stylus tools, page controls and PDF workflows.",
    "status": "Prototype",
    "tags": [
      "Flutter",
      "Handwriting",
      "Stylus",
      "PDF"
    ],
    "github": "https://github.com/shinuXcode/New-note",
    "featured": false,
    "showLiveButton": false,
    "showGithubButton": true,
    "features": [
      "Folders, favourites, trash and local backup",
      "Pen, highlighter, eraser, lasso and shapes",
      "Stylus pressure, palm rejection and toolbar options",
      "PDF import/annotation and export"
    ],
    "problem": "A handwriting-focused notebook needs responsive pen tools and useful page workflows.",
    "solution": "Prototype a stylus-first canvas with local-first notebook storage.",
    "logoText": "NN",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#265c70\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#ffffff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#ffffff\">NN</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#ffffff\" opacity=\".8\"/></svg>",
    "visible": true
  },
  {
    "id": "reader",
    "title": "Reader",
    "desc": "An early-stage ebook-reader project. Public repository content is not yet available, so detailed capabilities are not claimed.",
    "status": "Concept",
    "tags": [
      "Reading",
      "Ebooks",
      "Product concept"
    ],
    "github": "https://github.com/shinuXcode/Reader",
    "featured": false,
    "showLiveButton": false,
    "showGithubButton": true,
    "features": [
      "Product direction: offline-first reading",
      "Detailed feature set and release status are not published yet"
    ],
    "logoText": "R",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#55504a\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#ffffff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#ffffff\">R</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#ffffff\" opacity=\".8\"/></svg>",
    "visible": true
  },
  {
    "id": "physics-lab",
    "title": "Sadab Physics Lab",
    "desc": "Interactive physics experiments and calculators for mechanics, rotational motion and exam preparation.",
    "status": "Active",
    "tags": [
      "Physics",
      "JEE",
      "NEET",
      "CBSE",
      "Three.js"
    ],
    "link": "/lab/crtm.html",
    "featured": true,
    "showLiveButton": true,
    "showGithubButton": false,
    "features": [
      "3D rolling and rotational mechanics lab",
      "Rolling, slipping and friction analysis",
      "Mechanics experiments and formula calculators",
      "Pause, reset, step and experiment controls"
    ],
    "problem": "Physics becomes easier to reason about when variables and forces can be explored interactively.",
    "solution": "Build small browser-based experiments alongside explanations and calculations.",
    "logoText": "PL",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#94384c\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#ffffff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#ffffff\">PL</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#ffffff\" opacity=\".8\"/></svg>",
    "visible": true
  },
  {
    "id": "zero-trust",
    "title": "Zero Trust",
    "desc": "Privacy-first, local-first browser utilities for PDF, image, QR and developer workflows.",
    "status": "MVP",
    "tags": [
      "Web",
      "Privacy",
      "PWA",
      "PDF",
      "Utilities"
    ],
    "github": "https://github.com/piyareBackend/Zero-trust",
    "featured": true,
    "showLiveButton": false,
    "showGithubButton": true,
    "features": [
      "PDF merge, split, compress and conversions",
      "Image compression, resizing and cropping",
      "QR tools and developer utilities",
      "Local-first processing for core tools"
    ],
    "problem": "Everyday file tasks should not require uploading sensitive content to an unknown server.",
    "solution": "Run the core processing in the browser and avoid mandatory accounts or databases.",
    "logoText": "ZT",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#27675e\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#ffffff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#ffffff\">ZT</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#ffffff\" opacity=\".8\"/></svg>",
    "visible": true
  },
  {
    "id": "zero-cost-stack",
    "title": "Zero-Cost Dev Stack",
    "desc": "A curated directory of free and low-cost tools for building software.",
    "status": "Maintained",
    "tags": [
      "Developer tools",
      "Open source",
      "Directory"
    ],
    "github": "https://github.com/shinuXcode/-awesome-free-stack",
    "featured": false,
    "showLiveButton": false,
    "showGithubButton": true,
    "features": [
      "Discover free developer tools",
      "Organise useful services and resources",
      "Reduce the cost of learning and prototyping"
    ],
    "logoText": "ZD",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#454b5c\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#ffffff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#ffffff\">Z0</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#ffffff\" opacity=\".8\"/></svg>",
    "visible": true
  },
  {
    "id": "sadab-dev",
    "title": "Sadab.dev",
    "desc": "This portfolio: a CMS-managed home for projects, experiments, writing and interactive demos.",
    "status": "Live",
    "tags": [
      "React",
      "Vite",
      "CMS",
      "Portfolio"
    ],
    "github": "https://github.com/shinuXcode/sadab-portfolio",
    "link": "/",
    "featured": false,
    "showLiveButton": true,
    "showGithubButton": true,
    "features": [
      "Project and simulation catalogue",
      "CMS-driven pages, copy, themes and media",
      "Interactive physics previews",
      "Multilingual AI guide when configured"
    ],
    "logoText": "SD",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#191815\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#ffffff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#ffffff\">SD</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#ffffff\" opacity=\".8\"/></svg>",
    "visible": true
  },
  {
    "id": "piyare-mobile-telecom",
    "title": "Piyare Mobile Telecom",
    "desc": "An owner-first multi-page mobile retail website and management package backed by Google Sheets and Drive.",
    "status": "In development",
    "tags": [
      "Retail",
      "Google Sheets",
      "Google Drive",
      "Admin CMS",
      "Repairs"
    ],
    "github": "https://github.com/piyareBackend/Piyare_mobile_telecom",
    "featured": false,
    "showLiveButton": false,
    "showGithubButton": true,
    "features": [
      "Owner Control Room with session login and staff roles",
      "Products, orders, repairs, coupons and customer feedback",
      "Website content, homepage blocks and banner management",
      "Analytics, low-stock alerts, backups and audit log"
    ],
    "problem": "A mobile retail business needs a shared operational view across its website, inventory and repair process.",
    "solution": "Use Google Sheets for structured records and Google Drive for media and backup storage.",
    "logoText": "PMT",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#1f5b91\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#fff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"30\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#fff\">PMT</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#fff\" opacity=\".8\"/></svg>",
    "visible": true
  },
  {
    "id": "security-vision",
    "title": "Security Vision",
    "desc": "A responsive CCTV installation and surveillance services website with service cards, gallery, FAQs and booking/contact actions.",
    "status": "Prototype",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "CCTV",
      "Responsive web"
    ],
    "github": "https://github.com/piyareBackend/cctv-installer-series",
    "featured": false,
    "showLiveButton": false,
    "showGithubButton": true,
    "features": [
      "CCTV installation, remote monitoring and DVR/NVR service sections",
      "Home, shop, office and business solution cards",
      "Installation gallery and FAQs",
      "Booking UI prepared for an API; backend connection is not yet included"
    ],
    "problem": "A local CCTV service provider needs a clear mobile-first web presence and contact flow.",
    "solution": "Build a lightweight responsive website; connect the booking form to a backend before treating it as production booking.",
    "logoText": "SV",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#34495e\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#fff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"40\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#fff\">SV</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#fff\" opacity=\".8\"/></svg>",
    "visible": true
  },
  {
    "id": "wedding-invitation",
    "title": "QR Wedding Invitation",
    "desc": "A private digital wedding invitation website designed to be opened quickly through a printed QR code.",
    "status": "Personal project",
    "tags": [
      "HTML",
      "Web",
      "QR code",
      "Private website"
    ],
    "github": "https://github.com/shinuXcode/wedding-invitation",
    "featured": false,
    "showLiveButton": false,
    "showGithubButton": true,
    "features": [
      "Private digital invitation page",
      "Printed QR code entry point",
      "Lightweight browser-based access"
    ],
    "problem": "Printed invitations can send guests directly to a digital event page without a long URL.",
    "solution": "Use a QR-linked web page as a simple digital companion to the printed invitation.",
    "logoText": "WI",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#83536f\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#fff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"40\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#fff\">WI</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#fff\" opacity=\".8\"/></svg>",
    "visible": true
  },
  {
    "id": "sadab-01-legacy",
    "title": "Sadab_01_ — Earlier Portfolio",
    "desc": "An earlier personal portfolio website published as an educational project; retained here as a legacy version.",
    "status": "Archived",
    "tags": [
      "Portfolio",
      "HTML",
      "Web"
    ],
    "github": "https://github.com/shinuXcode/Sadab_01_",
    "featured": false,
    "showLiveButton": false,
    "showGithubButton": true,
    "features": [
      "Earlier portfolio presentation",
      "Educational project published as a website"
    ],
    "logoText": "S1",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#55504a\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#fff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"40\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#fff\">S1</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#fff\" opacity=\".8\"/></svg>",
    "visible": true
  }],
  skills: [{id:'skill-web',name:'HTML and CSS',level:0,note:'Building responsive interfaces and improving layout fundamentals.'},{id:'skill-python',name:'Python',level:0,note:'Learning programming fundamentals, scripting and problem solving.'},{id:'skill-js',name:'JavaScript and React',level:0,note:'Building interactive web interfaces and CMS-driven applications.'},{id:'skill-apps',name:'Flutter and Dart',level:0,note:'Exploring cross-platform apps and offline-first data workflows.'},{id:'skill-design',name:'UI and UX',level:0,note:'Practising typography, spacing, responsive layout and clear interaction design.'}],
  funFacts: [],
  lab: [
  {
    "id": "physics-lab",
    "title": "Sadab Physics Lab — 3D rolling",
    "desc": "Explore rolling, slipping, friction and force directions in a 3D mechanics experiment.",
    "link": "/lab/crtm.html",
    "type": "simulation",
    "status": "Active",
    "tags": [
      "Physics",
      "JEE",
      "3D",
      "Rolling"
    ],
    "logoText": "3D",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#94384c\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#ffffff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#ffffff\">3D</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#ffffff\" opacity=\".8\"/></svg>",
    "visible": true,
    "showPreview": true,
    "showLaunchButton": true,
    "showFullScreenButton": true
  },
  {
    "id": "rolling",
    "title": "Rolling motion",
    "desc": "A 2D rolling model with adjustable mass, radius, inertia and friction.",
    "link": "/lab/rotation.html",
    "type": "simulation",
    "status": "Active",
    "tags": [
      "Physics",
      "Mechanics",
      "Rolling"
    ],
    "logoText": "RM",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#356b8a\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#ffffff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#ffffff\">RM</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#ffffff\" opacity=\".8\"/></svg>",
    "visible": true,
    "showPreview": true,
    "showLaunchButton": true,
    "showFullScreenButton": true
  },
  {
    "id": "mechanics",
    "title": "Rotational mechanics",
    "desc": "Explore rotational mechanics experiments, variables and model assumptions.",
    "link": "/lab/mechanics.html",
    "type": "simulation",
    "status": "Active",
    "tags": [
      "Physics",
      "Mechanics",
      "Rotation"
    ],
    "logoText": "ME",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#476453\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#ffffff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#ffffff\">ME</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#ffffff\" opacity=\".8\"/></svg>",
    "visible": true,
    "showPreview": true,
    "showLaunchButton": true,
    "showFullScreenButton": true
  },
  {
    "id": "formula-explorer",
    "title": "Physics formula explorer",
    "desc": "Interactive formula calculators and plots for mechanics topics.",
    "link": "/lab/physics-topics.html",
    "type": "simulation",
    "status": "Active",
    "tags": [
      "Physics",
      "Formulas",
      "JEE",
      "CBSE"
    ],
    "logoText": "FX",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\" width=\"128\" height=\"128\"><rect width=\"128\" height=\"128\" rx=\"28\" fill=\"#65558f\"/><path d=\"M18 96 50 24h16L34 96z\" fill=\"#ffffff\" opacity=\".14\"/><text x=\"64\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"42\" font-weight=\"700\" letter-spacing=\"-2\" fill=\"#ffffff\">FX</text><circle cx=\"101\" cy=\"26\" r=\"7\" fill=\"#ffffff\" opacity=\".8\"/></svg>",
    "visible": true,
    "showPreview": true,
    "showLaunchButton": true,
    "showFullScreenButton": true
  }
],
  gallery: [], labGallery: [], guestbook: [], inbox: [], revisions: [], scheduled: [],
  analytics: { visits: [] },
  settings: { siteName: 'Sadab.dev', siteDescription: 'Sadab — student developer, projects, offline-first software and interactive physics experiments.', showAvailability: true, enableAIGuide: true, enableTerminal: true, enableGuestbook: true, enableAnalytics: true, enableGallery: true, enableEasterEggs: false, enableAnimations: true, maintenanceMode: false, announcementBar: true, themeDefault: 'system', accentLabel: 'MONO', features: { pages: { about: true, projects: true, simulations: true, gallery: true, now: true, contact: true, guestbook: true }, home: { hero: true, primaryCTA: true, secondaryCTA: true, quote: true, featuredProjects: true, physicsLab: true, currently: true, githubActivity: true, announcement: true }, projects: { liveDemoButton: true, githubButton: true, featureLists: true, problemSolution: true, status: true }, simulations: { preview: true, launchButton: true, fullScreenButton: true }, interface: { themeSwitcher: true, commandPalette: true, terminal: true, footerSocials: true } } },
  projectCatalogVersion: 2
};
