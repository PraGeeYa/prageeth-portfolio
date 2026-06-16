import React, { useState } from 'react';
import { ReactLenis } from 'lenis/react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiLinkedin, FiArrowRight, FiExternalLink, FiBriefcase, FiBookOpen, FiMapPin, FiCode, FiDatabase, FiServer, FiTool, FiAward, FiLayers, FiCpu, FiLayout, FiCloud } from 'react-icons/fi';
import { Canvas } from '@react-three/fiber';
import { Float } from '@react-three/drei';

// --- 3D Background Component ---
const TechBackground = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={1} />
        <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
          <mesh position={[-3, 2, -2]}>
            <icosahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color="#2563eb" wireframe transparent opacity={0.2} />
          </mesh>
        </Float>
        <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
          <mesh position={[4, -1, -3]}>
            <torusGeometry args={[1.5, 0.4, 16, 32]} />
            <meshStandardMaterial color="#1d4ed8" wireframe transparent opacity={0.15} />
          </mesh>
        </Float>
        <Float speed={1} rotationIntensity={0.5} floatIntensity={1}>
          <mesh position={[-4, -2, -4]}>
            <octahedronGeometry args={[1.2, 0]} />
            <meshStandardMaterial color="#60a5fa" wireframe transparent opacity={0.2} />
          </mesh>
        </Float>
      </Canvas>
    </div>
  );
};

// --- UBE FULL DATA TIKA ---
const projects = [
  { name: "DriveEase", desc: "Luxury car rental full-stack web application with advanced UI/UX developed for seamless vehicle booking.", tech: "React, Spring Boot", link: "https://github.com/PraGeeYa/Drive-ease.git" },
  { name: "Smart Campus (AuraLive)", desc: "Lead Developer for a hostel management system featuring complaints and maintenance tracking.", tech: "MERN Stack", link: "https://github.com/Nethna-Oshad/AuraLive-Hostel-Management.git" },
  { name: "THE Fresh Bakery", desc: "A comprehensive bakery management system pushed to a public repository for retail automation.", tech: "React, Spring Boot", link: "https://github.com/PraGeeYa/THE-Fresh-Bakery-.git" },
  { name: "TravelHub Management", desc: "Full-stack application for travel package exploration, booking management, and administration.", tech: "PHP, MySQL", link: "https://github.com/PraGeeYa/TravelHub.git" },
  { name: "Weerasekara Concrete", desc: "Professional business website and branding project for a structural design and concrete works company.", tech: "React, Tailwind CSS", link: "https://github.com/PraGeeYa/Weerasekara_concrete_work.git" },
  { name: "Event Reminder App", desc: "MERN stack application to help users create, update, and track events with calendar integration.", tech: "MongoDB, Express", link: "https://github.com/PraGeeYa/Event-Reminder-.git" },
  { name: "Finance Tracker", desc: "Native Android mobile application for expense tracking and budget visualization.", tech: "Kotlin, Android", link: "https://github.com/PraGeeYa/Financial-tracker.git" },
  { name: "Simple 2D Game", desc: "Top-down 2D car game developed using Kotlin featuring a continuous game loop and score tracking.", tech: "Kotlin, JavaFX", link: "https://github.com/PraGeeYa/Simple-sample-game.git" }
];

const skills = [
  { category: "Languages", icon: <FiCode/>, items: ["Java", "Python", "C++", "PHP", "Kotlin", "JavaScript", "SQL"] },
  { category: "Frontend", icon: <FiLayout/>, items: ["React.js", "Tailwind CSS", "MUI", "HTML5", "CSS3"] },
  { category: "Backend", icon: <FiServer/>, items: ["Spring Boot", "Node.js", "Express.js"] },
  { category: "Databases", icon: <FiDatabase/>, items: ["MongoDB", "MySQL", "PostgreSQL"] },
  { category: "Servers", icon: <FiServer/>, items: ["VMware", "VirtualBox", "Debian", "DNS/DHCP"] },
  { category: "Tools", icon: <FiTool/>, items: ["Git", "GitHub", "Figma", "Android Studio", "Maven"] }
];

const journey = [
  { role: "Full-Stack Web Developer", company: "Capital Maharaja Group", period: "Present", type: "Experience" },
  { role: "B.Sc (Hons) in Information Technology", company: "SLIIT, Malabe (Year 3, Semester 2)", period: "2023 - Present", type: "Education" },
  { role: "G.C.E. Advanced Level", company: "Technology Stream (Passed)", period: "Completed", type: "Education" }
];

const certifications = ["Full Stack Java Development", "Front End Development", "ReactJS for Beginners"];

function App() {
  const [hasEntered, setHasEntered] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ReactLenis root>
      <div className="bg-[#f8fafc] min-h-screen text-slate-900 font-sans selection:bg-blue-600 selection:text-white pb-10 relative overflow-x-hidden">
        
        <TechBackground />

        {/* --- NAVBAR --- */}
        <AnimatePresence>
          {hasEntered && (
            <motion.nav 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 md:px-12 bg-white/70 backdrop-blur-md border-b border-blue-100 shadow-sm"
            >
              <div className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-blue-900 bg-blue-50 rounded-full shadow-sm border border-blue-100">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Available for Work
              </div>
              <div className="hidden md:flex items-center gap-8 text-sm font-bold tracking-wide text-slate-500">
                <button onClick={() => scrollToSection('about')} className="hover:text-blue-600 transition-colors">About</button>
                <button onClick={() => scrollToSection('work')} className="hover:text-blue-600 transition-colors">Work</button>
                <button onClick={() => scrollToSection('experience')} className="hover:text-blue-600 transition-colors">Experience</button>
                <button onClick={() => scrollToSection('contact')} className="hover:text-blue-600 transition-colors">Contact</button>
              </div>
              <a href="mailto:prageeth.kweerasekara@gmail.com" className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700 hover:scale-105 transition-all shadow-md shadow-blue-600/30">
                Let's Talk <FiArrowRight />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* --- HERO SECTION --- */}
        <section className="relative flex flex-col items-center justify-center w-full h-screen overflow-hidden pt-10 z-10">
          
          {/* LOKU TEXT EKA */}
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center w-full pointer-events-none select-none px-4">
            <motion.h1 layout className="font-extrabold tracking-tighter text-transparent whitespace-nowrap text-[16vw] sm:text-[14vw] md:text-[10.5vw] lg:text-[10vw] leading-[0.82]" style={{ WebkitTextStroke: '2.5px #1e40af' }}>
              PRAGEETH
            </motion.h1>
            <motion.h1 layout className="font-extrabold tracking-tighter text-slate-900 whitespace-nowrap text-[16vw] sm:text-[14vw] md:text-[10.5vw] lg:text-[10vw] leading-[0.82] mt-3 drop-shadow-2xl">
              WEERASEKARA
            </motion.h1>
          </div>

          {/* PATTA LOKU PHOTO EKA */}
          <motion.div 
            layout onClick={() => setHasEntered(true)}
            className={`absolute bottom-0 z-20 flex justify-center w-full transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              hasEntered ? 'h-[75vh] md:h-[115vh] cursor-default' : 'h-[85vh] md:h-[125vh] cursor-pointer hover:scale-105'
            }`}
          >
            <img 
              src="/prageeth.png" 
              alt="Prageeth Weerasekara" 
              className={`object-contain object-bottom w-auto h-full transition-all duration-700 drop-shadow-2xl ${hasEntered ? 'grayscale-0' : 'grayscale hover:grayscale-0 filter contrast-110'}`} 
            />
            {!hasEntered && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute px-6 py-3 text-sm font-bold text-white bg-blue-600 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-bounce pointer-events-none whitespace-nowrap shadow-2xl shadow-blue-600/50">
                Click Image to Enter
              </motion.div>
            )}
          </motion.div>

          {/* === IMAGE FADE OVERLAY === */}
          <div className="absolute bottom-0 left-0 w-full h-32 md:h-56 bg-gradient-to-t from-[#f8fafc] via-[#f8fafc]/80 to-transparent z-20 pointer-events-none"></div>

          {/* ================= 7 FLOATING CARDS (PUSHED DOWN TO CLEAR NAVBAR) ================= */}
          <AnimatePresence>
            {hasEntered && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 z-30 pointer-events-none w-full h-full"
              >
                {/* 1. Top Left Floating Mini Card (Core Stack) */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, x: -20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ delay: 1.2, duration: 0.5 }} 
                  className="absolute top-[22%] md:top-[25%] left-2 md:left-[6%] pointer-events-auto p-2.5 md:p-3 bg-white/90 backdrop-blur-xl border border-blue-100 rounded-2xl shadow-xl shadow-blue-900/10 flex items-center gap-2 md:gap-3"
                >
                  <div className="p-1.5 md:p-2 bg-blue-100 text-blue-700 rounded-lg"><FiCode size={18} /></div>
                  <div>
                    <h4 className="text-[10px] md:text-[11px] font-bold text-blue-600 uppercase tracking-widest">Core Stack</h4>
                    <p className="text-[11px] md:text-sm font-extrabold text-slate-800">React & Spring Boot</p>
                  </div>
                </motion.div>

                {/* 2. Top Right Floating Mini Card (Projects) */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, x: 20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ delay: 1.4, duration: 0.5 }} 
                  className="absolute top-[22%] md:top-[25%] right-2 md:right-[6%] pointer-events-auto p-2.5 md:p-3 bg-white/90 backdrop-blur-xl border border-blue-100 rounded-2xl shadow-xl shadow-blue-900/10 flex items-center gap-2 md:gap-3"
                >
                  <div className="p-1.5 md:p-2 bg-blue-100 text-blue-700 rounded-lg"><FiLayers size={18} /></div>
                  <div>
                    <h4 className="text-[10px] md:text-[11px] font-bold text-blue-600 uppercase tracking-widest">Top Projects</h4>
                    <p className="text-[11px] md:text-sm font-extrabold text-slate-800">DriveEase & AuraLive</p>
                  </div>
                </motion.div>

                {/* 3. Middle Left Floating Mini Card (Databases) */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, x: -20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ delay: 1.5, duration: 0.5 }} 
                  className="absolute top-[40%] md:top-[40%] left-2 md:left-[2%] pointer-events-auto p-2.5 md:p-3 bg-white/90 backdrop-blur-xl border border-blue-100 rounded-2xl shadow-xl shadow-blue-900/10 flex items-center gap-2 md:gap-3"
                >
                  <div className="p-1.5 md:p-2 bg-blue-100 text-blue-700 rounded-lg"><FiDatabase size={18} /></div>
                  <div>
                    <h4 className="text-[10px] md:text-[11px] font-bold text-blue-600 uppercase tracking-widest">Databases</h4>
                    <p className="text-[11px] md:text-sm font-extrabold text-slate-800">MySQL & MongoDB</p>
                  </div>
                </motion.div>

                {/* 4. Middle Right Floating Mini Card (Expertise) */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, x: 20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ delay: 1.6, duration: 0.5 }} 
                  className="absolute top-[42%] md:top-[45%] right-2 md:right-[2%] pointer-events-auto p-2.5 md:p-3 bg-white/90 backdrop-blur-xl border border-blue-100 rounded-2xl shadow-xl shadow-blue-900/10 flex items-center gap-2 md:gap-3"
                >
                  <div className="p-1.5 md:p-2 bg-blue-100 text-blue-700 rounded-lg"><FiCpu size={18} /></div>
                  <div>
                    <h4 className="text-[10px] md:text-[11px] font-bold text-blue-600 uppercase tracking-widest">Expertise</h4>
                    <p className="text-[11px] md:text-sm font-extrabold text-slate-800">Debian & VMware</p>
                  </div>
                </motion.div>

                {/* 5. Top Center Floating Mini Card (Version Control) */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, y: -20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.5 }} 
                  className="absolute top-[16%] md:top-[18%] left-1/2 -translate-x-1/2 pointer-events-auto p-2.5 md:p-3 bg-white/90 backdrop-blur-xl border border-blue-100 rounded-2xl shadow-xl shadow-blue-900/10 flex items-center gap-2 md:gap-3"
                >
                  <div className="p-1.5 md:p-2 bg-blue-100 text-blue-700 rounded-lg"><FiTool size={18} /></div>
                  <div>
                    <h4 className="text-[10px] md:text-[11px] font-bold text-blue-600 uppercase tracking-widest">Control</h4>
                    <p className="text-[11px] md:text-sm font-extrabold text-slate-800">Git & GitHub</p>
                  </div>
                </motion.div>

                {/* 6. Lower Middle Left (UI/UX) */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, x: -20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ delay: 1.8, duration: 0.5 }} 
                  className="absolute top-[62%] md:top-[65%] left-2 md:left-[6%] pointer-events-auto p-2.5 md:p-3 bg-white/90 backdrop-blur-xl border border-blue-100 rounded-2xl shadow-xl shadow-blue-900/10 hidden md:flex items-center gap-2 md:gap-3"
                >
                  <div className="p-1.5 md:p-2 bg-blue-100 text-blue-700 rounded-lg"><FiLayout size={18} /></div>
                  <div>
                    <h4 className="text-[10px] md:text-[11px] font-bold text-blue-600 uppercase tracking-widest">UI/UX</h4>
                    <p className="text-[11px] md:text-sm font-extrabold text-slate-800">Figma & Tailwind</p>
                  </div>
                </motion.div>

                {/* 7. Lower Middle Right (Cloud) */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, x: 20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ delay: 1.9, duration: 0.5 }} 
                  className="absolute top-[62%] md:top-[65%] right-2 md:right-[6%] pointer-events-auto p-2.5 md:p-3 bg-white/90 backdrop-blur-xl border border-blue-100 rounded-2xl shadow-xl shadow-blue-900/10 hidden md:flex items-center gap-2 md:gap-3"
                >
                  <div className="p-1.5 md:p-2 bg-blue-100 text-blue-700 rounded-lg"><FiServer size={18} /></div>
                  <div>
                    <h4 className="text-[10px] md:text-[11px] font-bold text-blue-600 uppercase tracking-widest">Cloud</h4>
                    <p className="text-[11px] md:text-sm font-extrabold text-slate-800">AWS & Hosting</p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* LEFT MAIN INFO BOX (Intro) */}
          <AnimatePresence>
            {hasEntered && (
              <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8, duration: 0.6 }} className="absolute bottom-[3%] left-2 md:left-[3%] z-40 w-[240px] md:w-[300px] p-4 md:p-6 bg-white/90 backdrop-blur-xl border border-white rounded-2xl shadow-2xl shadow-blue-900/5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-1 bg-blue-600 rounded-full"></div>
                  <span className="text-[9px] md:text-[10px] font-bold text-blue-600 tracking-widest uppercase">Engineer</span>
                </div>
                <h3 className="text-base md:text-xl font-extrabold text-slate-900 leading-tight">Full-Stack Developer</h3>
                <p className="mt-1.5 md:mt-2 text-[11px] md:text-sm text-slate-600 font-medium leading-relaxed">
                  Engineering Digital Excellence. Passionate about automating processes and optimizing code performance.
                </p>
                <div className="flex gap-2.5 md:gap-3 mt-3 md:mt-5">
                  <a href="https://github.com/PraGeeYa" target="_blank" rel="noreferrer" className="p-1.5 md:p-2.5 bg-slate-100 text-blue-900 rounded-full hover:bg-blue-600 hover:text-white transition-all"><FiGithub size={16}/></a>
                  <a href="https://linkedin.com/in/prageeth-weerasekara" target="_blank" rel="noreferrer" className="p-1.5 md:p-2.5 bg-slate-100 text-blue-900 rounded-full hover:bg-blue-600 hover:text-white transition-all"><FiLinkedin size={16}/></a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* RIGHT MAIN INFO BOX (Current Status) */}
          <AnimatePresence>
            {hasEntered && (
              <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1, duration: 0.6 }} className="absolute bottom-[3%] right-2 md:right-[3%] z-40 w-[240px] md:w-[280px] p-4 md:p-6 bg-white/90 backdrop-blur-xl border border-white rounded-2xl shadow-2xl shadow-blue-900/5 border-r-4 border-r-blue-600">
                <h4 className="text-[10px] md:text-[11px] font-bold text-blue-600 uppercase tracking-widest mb-2 md:mb-4">Current Status</h4>
                <ul className="space-y-2.5 md:space-y-4 text-[11px] md:text-sm text-slate-700 font-medium">
                  <li className="flex items-center gap-2 md:gap-3">
                     <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg"><FiBriefcase size={14}/></div> 
                     <span className="leading-tight">Working at <br/><span className="font-bold text-slate-900">Capital Maharaja Group</span></span>
                  </li>
                  <li className="flex items-center gap-2 md:gap-3">
                     <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg"><FiBookOpen size={14}/></div> 
                     <span className="leading-tight">Undergrad at <br/><span className="font-bold text-slate-900">SLIIT (Y3S2)</span></span>
                  </li>
                  <li className="flex items-center gap-2 md:gap-3">
                     <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg"><FiMapPin size={14}/></div> 
                     <span className="font-bold text-slate-900">Colombo, Sri Lanka</span>
                  </li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* --- MAIN CONTENT --- */}
        <AnimatePresence>
          {hasEntered && (
            <motion.div initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} className="relative z-30 w-full max-w-7xl px-6 md:px-12 mx-auto mt-20">
              
              {/* --- ABOUT & SKILLS SECTION --- */}
              <section id="about" className="mb-32 pt-10">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter uppercase text-slate-900 mb-8">
                  <span className="text-blue-600/50 block text-xl md:text-3xl font-semibold tracking-widest mb-[-5px] ml-1">ARSENAL</span>
                  /Technical Skills
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {skills.map((skillGroup, index) => (
                    <div key={index} className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all">
                      <div className="flex items-center gap-3 mb-4 text-blue-600">
                        {skillGroup.icon}
                        <h3 className="text-lg font-bold text-slate-900">{skillGroup.category}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {skillGroup.items.map((item, i) => (
                          <span key={i} className="px-3 py-1 text-xs font-bold text-slate-600 bg-slate-50 border border-slate-200 rounded-full">{item}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* --- SELECTED WORK --- */}
              <section id="work" className="mb-32 pt-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
                  <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter uppercase text-slate-900">
                    <span className="text-blue-600/50 block text-xl md:text-3xl font-semibold tracking-widest mb-[-5px] ml-1">PORTFOLIO</span>
                    /Selected Work
                  </h2>
                  <a href="https://github.com/PraGeeYa" target="_blank" rel="noreferrer" className="mt-6 md:mt-0 flex items-center gap-2 px-6 py-3 border-2 border-blue-200 text-blue-900 rounded-full hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all font-bold shadow-sm">
                    View GitHub <FiExternalLink />
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                  {projects.map((project, idx) => (
                    <a href={project.link} target="_blank" rel="noreferrer" key={idx} className="group flex flex-col justify-between bg-white p-6 rounded-3xl shadow-sm hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-300 hover:-translate-y-2 cursor-pointer border border-blue-50">
                      <div>
                        <div className="w-full h-48 bg-slate-50 rounded-2xl mb-6 flex items-center justify-center overflow-hidden relative border border-slate-100">
                          <div className="text-blue-100 font-extrabold text-7xl group-hover:scale-110 transition-transform duration-500">{project.name.charAt(0)}</div>
                          <div className="absolute inset-0 bg-blue-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                            <div className="bg-white p-4 rounded-full text-blue-600 transform group-hover:scale-110 transition-transform shadow-lg"><FiArrowRight size={24} className="-rotate-45" /></div>
                          </div>
                        </div>
                        <h3 className="text-xl font-extrabold mb-2 text-slate-900">{project.name}</h3>
                        <p className="text-sm text-slate-500 mb-4 line-clamp-2">{project.desc}</p>
                      </div>
                      <span className="inline-block px-3 py-1.5 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-500 bg-slate-50 uppercase tracking-wider w-fit">{project.tech}</span>
                    </a>
                  ))}
                </div>
              </section>

              {/* --- EXPERIENCE & EDUCATION --- */}
              <section id="experience" className="mb-32 pt-10">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter uppercase mb-12 text-slate-900">
                  <span className="text-blue-600/50 block text-xl md:text-3xl font-semibold tracking-widest mb-[-5px] ml-1">JOURNEY</span>
                  /Experience & Education
                </h2>

                <div className="flex flex-col border-t-2 border-slate-200">
                  {journey.map((item, idx) => (
                    <div key={idx} className="group relative flex flex-col md:flex-row justify-between items-start md:items-center py-8 border-b-2 border-slate-200 hover:px-6 hover:bg-white hover:border-blue-600 transition-all duration-300 cursor-default rounded-lg mt-1">
                      <div className="z-20">
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded-md ${item.type === 'Experience' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>{item.type}</span>
                        </div>
                        <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">{item.company}</h3>
                        <p className="text-slate-500 mt-1 font-bold text-base">{item.role}</p>
                      </div>
                      <div className="mt-4 md:mt-0 text-blue-900 font-extrabold text-sm px-4 py-1.5 bg-blue-50 border border-blue-100 rounded-full z-20 shadow-sm">
                        {item.period}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                  <h3 className="text-xl font-extrabold mb-6 flex items-center gap-2"><FiAward className="text-blue-600"/> Verified Certifications</h3>
                  <div className="flex flex-wrap gap-4">
                    {certifications.map((cert, idx) => (
                      <div key={idx} className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-700">
                        <span className="text-green-500">✓</span> {cert}
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* --- CONTACT --- */}
              <section id="contact" className="py-24 flex flex-col items-center text-center bg-blue-600 rounded-[3rem] shadow-2xl shadow-blue-600/20 mb-20 px-4 relative overflow-hidden">
                <div className="absolute top-[-50%] left-[-10%] w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
                <div className="absolute bottom-[-50%] right-[-10%] w-96 h-96 bg-blue-700 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
                
                <div className="relative z-10 inline-flex items-center gap-2 px-5 py-2 mb-8 text-sm font-bold bg-white/10 text-white backdrop-blur-md rounded-full border border-white/20">
                  <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></span>
                  Available for New Project
                </div>
                
                <h2 className="relative z-10 text-5xl md:text-6xl font-black tracking-tighter mb-6 uppercase text-white">Have a Project <br className="hidden md:block" /> in Mind?</h2>
                <p className="relative z-10 text-blue-100 max-w-2xl text-base mb-10 font-medium leading-relaxed">
                  Together, we can create something clear and impactful. Let's collaborate to bring our ideas to life in a way that resonates with everyone.
                </p>
                <a href="mailto:prageeth.kweerasekara@gmail.com" className="relative z-10 flex items-center gap-3 px-10 py-5 bg-white text-blue-600 rounded-full hover:scale-105 transition-transform text-lg font-extrabold shadow-xl">
                  Contact Me <FiArrowRight className="-rotate-45 text-blue-600" size={24} />
                </a>
              </section>

              {/* --- FOOTER --- */}
              <footer className="flex flex-col md:flex-row items-center justify-between gap-6 py-8 border-t border-slate-200 mb-8">
                <div className="flex items-center gap-4 px-5 py-2.5 bg-white rounded-full shadow-sm border border-slate-100 font-extrabold text-slate-800">
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-blue-50"><img src="/prageeth.png" alt="Prageeth" className="w-full h-full object-cover" /></div>
                  Prageeth Weerasekara
                </div>
                <div className="flex gap-4">
                  <a href="https://github.com/PraGeeYa" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-full shadow-sm border border-slate-100 hover:bg-blue-50 hover:text-blue-600 transition-colors font-bold text-sm text-slate-600"><FiGithub size={18} /> GitHub</a>
                  <a href="https://linkedin.com/in/prageeth-weerasekara" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-full shadow-sm border border-slate-100 hover:bg-blue-50 hover:text-blue-600 transition-colors font-bold text-sm text-slate-600"><FiLinkedin size={18} /> LinkedIn</a>
                </div>
              </footer>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </ReactLenis>
  );
}

export default App;