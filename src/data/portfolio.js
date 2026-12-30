// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: 'Prageeth Weerasekara',
  firstName: 'Prageeth',
  role: 'Full-Stack Developer',
  headline: ['Full-Stack Developer', 'IT Undergraduate at SLIIT', 'ML & Cloud Enthusiast'],
  roles: ['Full-Stack Developer', 'ML & Cloud Enthusiast', 'React · Next.js · FastAPI', 'IT Undergraduate @ SLIIT'],
  tagline:
    'Building scalable web applications, intelligent ML pipelines, and clean digital experiences from Sri Lanka.',
  location: 'Colombo, Sri Lanka',
  email: 'prageeth.kweerasekara@gmail.com',
  phone: '+94 76 718 4605',
  phoneHref: 'tel:+94767184605',
  // WhatsApp chat link with a pre-filled message (edit the text below to change it)
  whatsappMessage:
    "Hi Prageeth! 👋 I visited your portfolio and I'd like to get in touch with you about a project / opportunity.",
  get whatsapp() {
    return `https://wa.me/94767184605?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
  github: 'https://github.com/PraGeeYa',
  linkedin: 'https://www.linkedin.com/in/prageeth-weersekara-6a89a0213',
  cv: '/Prageeth_Weerasekara_CV.pdf',
  photo: '/prageeth.png',
  photoAlt: '/PraGeeYa.jpeg',
  available: true,
};

export const status = [
  { label: 'Previously at', value: 'Capital Maharaja Group', icon: 'briefcase' },
  { label: 'Studying at', value: 'SLIIT — 4th Year, BSc IT', icon: 'book' },
  { label: 'Based in', value: 'Colombo, Sri Lanka', icon: 'pin' },
];

export const stats = [
  { value: '15+', label: 'Projects built' },
  { value: '6', label: 'Month internship' },
  { value: '4th', label: 'Year at SLIIT' },
];

// "Who am I?" points
export const about = [
  {
    icon: 'book',
    title: '4th-year IT undergraduate',
    text: 'BSc (Hons) in Information Technology at the Sri Lanka Institute of Information Technology (SLIIT), Malabe.',
  },
  {
    icon: 'award',
    title: 'Former trainee at Capital Maharaja Group',
    text: 'Software Development Trainee in Group IT — worked on the MIM Student Portal and the Kevilton Smart Home App.',
  },
  {
    icon: 'web',
    title: 'Building & shipping',
    text: 'Recently built EduJourney and the Weerasekara Concrete Work website — full-stack apps made for real users.',
  },
  {
    icon: 'target',
    title: 'Current focus',
    text: 'Full-stack web development, machine learning workflows and web security.',
  },
];

export const focus = ['Full-Stack Web Development', 'Machine Learning Workflows', 'Web Security', 'Cloud & DevOps'];

export const skills = [
  { category: 'Frontend', icon: 'layout', items: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript', 'HTML5 / CSS3'] },
  { category: 'Backend & Languages', icon: 'server', items: ['Python', 'FastAPI', 'Spring Boot', 'Node.js', 'Express', 'Kotlin', 'Java'] },
  { category: 'Databases', icon: 'database', items: ['MongoDB', 'MySQL', 'Mongoose'] },
  { category: 'Machine Learning', icon: 'cpu', items: ['LightGBM', 'SHAP', 'pandas', 'joblib'] },
  { category: 'Cloud & DevOps', icon: 'cloud', items: ['AWS', 'AWS CloudFormation (YAML)', 'Vercel', 'Git', 'GitHub'] },
  { category: 'Tools & Design', icon: 'tool', items: ['Figma', 'VS Code', 'Android Studio', 'JavaFX', 'LibGDX'] },
];

/*
  Featured projects (shown large).
  image: optional screenshot in /public/projects — falls back to a designed cover.
  links: any of { live, code, frontend, backend }
*/
export const featured = [
  {
    name: 'Comfort Sense',
    kind: 'Final-Year Research Project',
    year: '2026',
    accent: 'from-orange-500 via-rose-500 to-fuchsia-600',
    icon: 'thermo',
    desc: 'A research platform and thermal-comfort pipeline: sensor nodes stream readings into a FastAPI service, a LightGBM model predicts comfort and SHAP explains every prediction — all surfaced in a real-time analytics dashboard.',
    highlights: ['Real-time analytics dashboard', 'Explainable ML with SHAP', 'Sensor node setup guide', 'Light & dark themes'],
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Python', 'FastAPI', 'LightGBM', 'SHAP'],
    links: {},
  },
  {
    name: 'EduJourney',
    kind: 'Smart Classroom System',
    year: '2026',
    accent: 'from-brand-500 via-sky-500 to-cyan-400',
    icon: 'school',
    image: '/projects/edujourney.jpg',
    desc: 'Classroom management app for one primary teacher who follows the same class from Grade 3 to Grade 5 — students, marks, attendance, Sinhala lesson plans, scholarship prep and PDF/Excel reports, with a Sinhala/English interface.',
    highlights: ['Sinhala / English UI', 'Marks, attendance & progress charts', 'PDF report cards & Excel import/export', 'Grade promotion & backup/restore'],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB Atlas'],
    links: { live: 'https://edujourney-opal.vercel.app', code: 'https://github.com/PraGeeYa/EduJourney' },
  },
  {
    name: 'Weerasekara Concrete Work',
    kind: 'Business Website & Ordering',
    year: '2026',
    accent: 'from-slate-700 via-slate-600 to-amber-500',
    icon: 'building',
    desc: 'Full-stack website for a concrete products business in Hadungamuwa, Matale — product catalogue of blocks, paving, rings, pipes and posts, online ordering, quote requests and a block calculator, with an admin dashboard.',
    highlights: ['Online orders & quote requests', 'Block quantity calculator', 'Admin dashboard with charts', 'JWT-secured REST API'],
    tech: ['React', 'Tailwind CSS', 'Recharts', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    image: '/projects/weerasekara.jpg',
    links: {
      live: 'https://weerasekara-concret.vercel.app',
      frontend: 'https://github.com/PraGeeYa/weerasekara-frontend',
      backend: 'https://github.com/PraGeeYa/weerasekara-backend',
    },
  },
  {
    name: 'MIM Student Portal & Kevilton Smart Home App',
    kind: 'Internship · Capital Maharaja Group',
    year: '6 months',
    accent: 'from-emerald-500 via-teal-500 to-sky-600',
    icon: 'home',
    desc: 'Contributed to enterprise web and smart-home application development during a six-month Software Development Trainee role in Group IT at The Capital Maharaja Group.',
    highlights: ['Enterprise student portal', 'Smart-home mobile app', 'Team-based delivery in Group IT'],
    tech: ['Web', 'Mobile', 'Enterprise'],
    links: {},
  },
];

// Other projects (compact cards, filterable)
export const projects = [
  {
    name: '2D Top-Down Car Game',
    category: 'Game',
    desc: 'Interactive top-down car game with a continuous game loop, player controls and score tracking.',
    tech: ['Kotlin', 'JavaFX', 'LibGDX'],
    links: { code: 'https://github.com/PraGeeYa/Simple-sample-game' },
  },
  {
    name: 'Personal Portfolio',
    category: 'Web',
    desc: 'This site — a clean, responsive developer portfolio with a crisp white-and-blue interface, dark mode and animations.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    links: { live: 'https://prageeth-portfolio-ten.vercel.app', code: 'https://github.com/PraGeeYa/prageeth-portfolio' },
  },
  {
    name: 'DriveEase',
    category: 'Web',
    desc: 'Luxury car rental platform with a polished booking flow, vehicle catalogue and admin management.',
    tech: ['React', 'Spring Boot', 'MySQL'],
    links: { code: 'https://github.com/PraGeeYa/Drive-ease' },
  },
  {
    name: 'Smart Campus Operations Hub',
    category: 'Web',
    desc: 'Campus operations hub built for the IT3030 Programming Applications and Frameworks module.',
    tech: ['React', 'Spring Boot'],
    links: { code: 'https://github.com/PraGeeYa/it3030-paf-2026-smart-campus' },
  },
  {
    name: 'AuraLive — Hostel Management',
    category: 'Web',
    desc: 'Smart campus hostel management system with complaint handling and maintenance tracking.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    links: { code: 'https://github.com/Nethna-Oshad/AuraLive-Hostel-Management' },
  },
  {
    name: 'THE Fresh Bakery',
    category: 'Web',
    desc: 'Bakery management system that automates retail operations — products, orders and stock.',
    tech: ['React', 'Spring Boot'],
    links: { code: 'https://github.com/PraGeeYa/THE-Fresh-Bakery-' },
  },
  {
    name: 'TravelHub',
    category: 'Web',
    desc: 'Travel management system with packages, bookings, role-based access and an admin dashboard.',
    tech: ['PHP', 'MySQL', 'Bootstrap'],
    links: { code: 'https://github.com/PraGeeYa/TravelHub' },
  },
  {
    name: 'Event Reminder',
    category: 'Web',
    desc: 'MERN app to create, update and track events with reminders and calendar integration.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    links: { code: 'https://github.com/PraGeeYa/Event-Reminder-' },
  },
  {
    name: 'Finance Tracker',
    category: 'Mobile',
    desc: 'Native Android app to track expenses, set budgets and visualise spending.',
    tech: ['Kotlin', 'Android Studio'],
    links: { code: 'https://github.com/PraGeeYa/Financial-tracker' },
  },
];

export const journey = [
  {
    type: 'Experience',
    title: 'Software Development Trainee — Group IT',
    org: 'The Capital Maharaja Group',
    period: '6-month training',
    desc: 'Worked on the MIM Student Portal and the Kevilton Smart Home App as part of the Group IT development team.',
  },
  {
    type: 'Experience',
    title: 'Trainee IT Technician',
    org: 'SDTI Campus — Skill Development & Training International Institute, Sri Lanka',
    desc: 'Worked as a Trainee IT Technician at SDTI Campus.',
  },
  {
    type: 'Education',
    title: 'BSc (Hons) in Information Technology',
    org: 'Sri Lanka Institute of Information Technology (SLIIT), Malabe',
    period: '2023 — Present',
    desc: 'Currently in 4th year. Final-year research: Comfort Sense.',
    current: true,
  },
  {
    type: 'Education',
    title: 'G.C.E. Advanced Level',
    org: 'Technology Stream',
    period: 'Completed',
    desc: 'Passed.',
  },
];

export const certifications = [
  {
    name: 'Getting Started with Full Stack Java Development',
    issuer: 'Simplilearn',
    desc: 'Git, Maven, Core Java, HTML, CSS, SQL and MongoDB for full-stack apps.',
    link: 'https://simpli-web.app.link/e/t5sn9Eb3kWb',
  },
  {
    name: 'Introduction to Front End Development',
    issuer: 'Simplilearn',
    desc: 'Git/GitHub, HTML, CSS, JavaScript and React for responsive web apps.',
    link: 'https://simpli-web.app.link/e/tbQoTBW2kWb',
  },
  {
    name: 'ReactJS for Beginners',
    issuer: 'Simplilearn',
    desc: 'Components, props, state, routing and middleware in modern React.',
    link: 'https://simpli-web.app.link/e/SHoUO7f3kWb',
  },
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];
