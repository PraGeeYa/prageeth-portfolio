// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: 'Prageeth Weerasekara',
  firstName: 'Prageeth',
  role: 'Full-Stack Developer',
  roles: ['Full-Stack Developer', 'React & Spring Boot Engineer', 'MERN Stack Developer', 'IT Undergraduate @ SLIIT'],
  tagline:
    'I design and build fast, reliable web applications — from clean, responsive interfaces to robust APIs and databases.',
  summary:
    'Committed IT undergraduate with a passion for designing and developing high-performing, adaptable systems. Skilled in web application development with an emphasis on modern, robust solutions. I enjoy optimizing code, automating processes and improving the experience of the people who use what I build. I work well under pressure, thrive in teams, and love collaborating with energetic people to spark creativity and progress.',
  location: 'Colombo, Sri Lanka',
  email: 'prageeth.kweerasekara@gmail.com',
  phone: '+94 76 718 4605',
  phoneHref: 'tel:+94767184605',
  github: 'https://github.com/PraGeeYa',
  linkedin: 'https://www.linkedin.com/in/prageeth-weersekara-6a89a0213',
  cv: '/cv.pdf',
  photo: '/prageeth.png',
  photoAlt: '/PraGeeYa.jpeg',
  available: true,
};

export const status = [
  { label: 'Working at', value: 'Capital Maharaja Group', icon: 'briefcase' },
  { label: 'Studying at', value: 'SLIIT — Year 3, Semester 2', icon: 'book' },
  { label: 'Based in', value: 'Colombo, Sri Lanka', icon: 'pin' },
];

export const stats = [
  { value: '8+', label: 'Projects built' },
  { value: '10+', label: 'Languages & frameworks' },
  { value: '3', label: 'Certifications' },
];

export const skills = [
  { category: 'Languages', icon: 'code', items: ['Java', 'JavaScript', 'Python', 'C++', 'C', 'PHP', 'Kotlin', 'SQL'] },
  { category: 'Frontend', icon: 'layout', items: ['React.js', 'Tailwind CSS', 'MUI', 'Bootstrap', 'HTML5', 'CSS3'] },
  { category: 'Backend', icon: 'server', items: ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs'] },
  { category: 'Databases', icon: 'database', items: ['MySQL', 'MongoDB', 'PostgreSQL'] },
  { category: 'Systems & Servers', icon: 'cpu', items: ['Debian', 'VMware', 'VirtualBox', 'DNS / DHCP'] },
  { category: 'Tools', icon: 'tool', items: ['Git', 'GitHub', 'Figma', 'Android Studio', 'Maven'] },
];

// category: used by the project filter
export const projects = [
  {
    name: 'DriveEase',
    category: 'Web',
    featured: true,
    desc: 'Luxury car rental platform with a polished booking flow, vehicle catalogue and admin management, built for a seamless rental experience.',
    tech: ['React', 'Spring Boot', 'MySQL'],
    link: 'https://github.com/PraGeeYa/Drive-ease',
  },
  {
    name: 'AuraLive — Smart Campus',
    category: 'Web',
    featured: true,
    desc: 'Hostel management system for a smart campus. As lead developer I built complaint handling and maintenance tracking end to end.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    link: 'https://github.com/Nethna-Oshad/AuraLive-Hostel-Management',
  },
  {
    name: 'THE Fresh Bakery',
    category: 'Web',
    desc: 'Bakery management system that automates retail operations — products, orders and stock — in one dashboard.',
    tech: ['React', 'Spring Boot'],
    link: 'https://github.com/PraGeeYa/THE-Fresh-Bakery-',
  },
  {
    name: 'Weerasekara Concrete',
    category: 'Web',
    desc: 'Business website and branding for a structural design and concrete works company, fully responsive across devices.',
    tech: ['React', 'Tailwind CSS'],
    link: 'https://github.com/PraGeeYa/Weerasekara_concrete_work',
  },
  {
    name: 'TravelHub',
    category: 'Web',
    desc: 'Travel management system to explore packages, manage bookings and profiles, with secure auth, role-based access and an admin dashboard.',
    tech: ['PHP', 'MySQL', 'Bootstrap'],
    link: 'https://github.com/PraGeeYa/TravelHub',
  },
  {
    name: 'Event Reminder',
    category: 'Web',
    desc: 'MERN application to create, update and track events with reminders, calendar integration and a simple dashboard.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    link: 'https://github.com/PraGeeYa/Event-Reminder-',
  },
  {
    name: 'Finance Tracker',
    category: 'Mobile',
    desc: 'Native Android app to track expenses, set budgets and visualise spending with intuitive dashboards.',
    tech: ['Kotlin', 'Android Studio'],
    link: 'https://github.com/PraGeeYa/Financial-tracker',
  },
  {
    name: 'Simple 2D Car Game',
    category: 'Game',
    desc: 'Top-down 2D car game with a continuous game loop, player controls and score tracking — built to be extended with levels and power-ups.',
    tech: ['Kotlin', 'JavaFX'],
    link: 'https://github.com/PraGeeYa/Simple-sample-game',
  },
];

export const journey = [
  {
    type: 'Experience',
    title: 'Full-Stack Web Developer',
    org: 'Capital Maharaja Group',
    period: 'Present',
    desc: 'Building and maintaining web applications across the stack — UI, APIs and data.',
  },
  {
    type: 'Education',
    title: 'B.Sc (Hons) in Information Technology',
    org: 'Sri Lanka Institute of Information Technology (SLIIT), Malabe',
    period: 'May 2023 — Present',
    desc: 'Currently in Year 3, Semester 2.',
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
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];
