import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaExternalLinkAlt, FaGithub, FaLinkedin, FaCode, FaServer, FaUserGraduate } from 'react-icons/fa';
import { TypeAnimation } from 'react-type-animation';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

// Components Import
import Header from './components/Header';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor'; // <--- අලුතින් එකතු කරපු Custom Cursor එක

function App() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesOptions = useMemo(
    () => ({
      background: { color: { value: 'transparent' } },
      fpsLimit: 120,
      interactivity: {
        events: {
          onClick: { enable: true, mode: 'push' },
          onHover: { enable: true, mode: 'grab' },
        },
        modes: {
          push: { quantity: 4 },
          grab: { distance: 150, links: { opacity: 0.5 } },
        },
      },
      particles: {
        color: { value: '#64ffda' },
        links: { color: '#64ffda', distance: 150, enable: true, opacity: 0.2, width: 1 },
        move: { enable: true, outModes: { default: 'bounce' }, speed: 1.5 },
        number: { density: { enable: true, area: 800 }, value: 60 },
        opacity: { value: 0.4 },
        shape: { type: 'circle' },
        size: { value: { min: 1, max: 3 } },
      },
      detectRetina: true,
    }),
    []
  );

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const projects = [
    {
      title: 'DriveEase',
      desc: 'A luxury car rental full-stack web application with advanced UI/UX developed for seamless vehicle booking.',
      tech: ['React', 'Spring Boot', 'Tailwind CSS', 'MUI'],
      github: 'https://github.com/PraGeeYa/Drive-ease.git',
    },
    {
      title: 'Smart Campus Resource Hub (AuraLive)',
      desc: 'Lead Developer for a hostel management system featuring complaints and maintenance tracking components.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB'],
      githubLinks: [
        { label: 'Frontend', url: 'https://github.com/Nethna-Oshad/AuraLive-Hostel-Management.git' },
        {
          label: 'Backend',
          url: 'https://github.com/Nethna-Oshad/it3030-paf-2026-smart-campus-group123.git',
        },
      ],
    },
    {
      title: 'THE Fresh Bakery',
      desc: 'A comprehensive bakery management system pushed to a public repository for retail automation.',
      tech: ['React', 'Spring Boot', 'MySQL'],
      github: 'https://github.com/PraGeeYa/THE-Fresh-Bakery-.git',
    },
    {
      title: 'TravelHub Management System',
      desc: 'Full-stack application for travel package exploration, booking management, and role-based administration.',
      tech: ['PHP', 'MySQL', 'Bootstrap'],
      github: 'https://github.com/PraGeeYa/TravelHub.git',
    },
    {
      title: 'Weerasekara Concrete Works',
      desc: 'Professional business website and branding project for a structural design and concrete works company.',
      tech: ['React', 'Tailwind CSS', 'UI/UX'],
      github: 'https://github.com/PraGeeYa/Weerasekara_concrete_work.git',
    },
    {
      title: 'Event Reminder App',
      desc: 'MERN stack application to help users create, update, and track events with calendar integration.',
      tech: ['MongoDB', 'Express', 'React', 'Node.js'],
      github: 'https://github.com/PraGeeYa/Event-Reminder-.git',
    },
    {
      title: 'Finance Tracker',
      desc: 'Native Android mobile application for expense tracking and budget visualization.',
      tech: ['Kotlin', 'Android Studio'],
      github: 'https://github.com/PraGeeYa/Financial-tracker.git',
    },
    {
      title: 'Simple 2D Game',
      desc: 'Top-down 2D car game developed using Kotlin featuring a continuous game loop and score tracking.',
      tech: ['Kotlin', 'JavaFX', 'LibGDX'],
      github: 'https://github.com/PraGeeYa/Simple-sample-game.git',
    },
  ];

  const techArsenal = [
    { category: 'Languages', skills: 'Java, Python, C++, C, PHP, Kotlin, JavaScript, SQL' },
    { category: 'Frontend Frameworks', skills: 'React.js, Tailwind CSS, Material UI (MUI), HTML5, CSS3' },
    { category: 'Backend Services', skills: 'Spring Boot, Node.js, Express.js' },
    { category: 'Databases', skills: 'MongoDB, MySQL, PostgreSQL' },
    { category: 'Virtualization & Servers', skills: 'VMware, VirtualBox, Debian, DNS/DHCP Configuration' },
    { category: 'Tools & Version Control', skills: 'Git, GitHub, Figma, Android Studio, Maven' },
  ];

  return (
    <div className="min-h-screen bg-[#0a192f] relative text-gray-300 selection:bg-[#64ffda] selection:text-[#0a192f]">
      
      {/* මෙන්න Custom Cursor එක දාලා තියෙන තැන */}
      <CustomCursor />

      {init && (
        <div className="fixed inset-0 z-0">
          <Particles id="tsparticles" options={particlesOptions} className="h-full w-full" />
        </div>
      )}

      <div className="relative z-10">
        <Header />

        <section id="home" className="min-h-screen flex flex-col justify-center items-center px-6 pt-32 md:pt-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 md:p-16 rounded-3xl shadow-2xl max-w-6xl w-full hover:border-[#64ffda]/20 transition-all duration-500"
          >
            <div className="w-full text-center md:text-left mb-12 border-b border-white/5 pb-8">
              <p className="text-[#64ffda] font-mono mb-2 tracking-widest uppercase text-sm">Welcome to my universe</p>
              <h1 className="text-4xl md:text-7xl font-extrabold text-gray-100">
                <TypeAnimation
                  sequence={[
                    'Prageeth Weerasekara.',
                    2000,
                    'A Full-Stack Developer.',
                    2000,
                    'An IT Undergraduate.',
                    2000,
                    'Work at Capital Maharaja.',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </h1>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-16">
              <div className="w-full md:w-2/5 flex justify-center">
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-64 h-64 md:w-96 md:h-96 relative"
                >
                  <div className="absolute inset-0 bg-[#64ffda]/10 blur-3xl rounded-full"></div>
                  <div className="absolute inset-0 border-2 border-[#64ffda]/30 rounded-3xl translate-x-5 translate-y-5"></div>
                  <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/10 z-10 shadow-2xl">
                    <img src="/PraGeeYa.jpeg" alt="Prageeth Weerasekara" className="w-full h-full object-cover" />
                  </div>
                </motion.div>
              </div>

              <div className="w-full md:w-3/5 text-center md:text-left">
                <h2 className="text-2xl md:text-4xl font-bold text-gray-200 mb-6 flex items-center gap-3 justify-center md:justify-start">
                  Engineering Digital Excellence
                </h2>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                  I am a results-driven Full-Stack Web Developer currently serving at Capital Maharaja Group.
                  Simultaneously, I am pursuing my B.Sc (Hons) in IT at SLIIT (Year 4). I specialize in designing
                  high-performing systems, emphasizing cutting-edge solutions and robust backend architectures.
                </p>

                <div className="flex flex-wrap gap-4 mt-10 justify-center md:justify-start font-mono">
                  <div className="flex items-center gap-2 text-sm bg-white/5 px-4 py-2 rounded-full border border-white/10">
                    <FaCode className="text-[#64ffda]" /> React / Spring Boot
                  </div>
                  <div className="flex items-center gap-2 text-sm bg-white/5 px-4 py-2 rounded-full border border-white/10">
                    <FaServer className="text-[#64ffda]" /> Node.js / PHP
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 mt-12 justify-center md:justify-start">
                  <a
                    href="#projects"
                    className="px-8 py-4 rounded-xl bg-[#64ffda] text-[#0a192f] font-bold hover:bg-[#64ffda]/80 hover:-translate-y-1 transition-all shadow-lg shadow-[#64ffda]/10"
                  >
                    Explore Projects
                  </a>
                  <a
                    href="/cv.pdf"
                    download="Prageeth_Weerasekara_CV.pdf"
                    className="px-8 py-4 rounded-xl border border-[#64ffda] text-[#64ffda] hover:bg-[#64ffda]/10 transition-all"
                  >
                    Get Resume
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-3xl font-bold text-gray-100 mb-12 flex items-center gap-4">
              <span className="text-[#64ffda] font-mono text-xl">01.</span> Professional Journey
              <div className="h-[1px] bg-gray-700 flex-grow ml-4 opacity-30"></div>
            </h2>
            <div className="grid md:grid-cols-2 gap-12 text-gray-400 leading-relaxed text-lg">
              <div className="space-y-6">
                <p>
                  As an IT undergraduate and professional developer, I bridge the gap between academic theory and
                  industry practice. My role at Capital Maharaja Group has sharpened my ability to work under pressure
                  and thrive in energetic team environments.
                </p>
                <p>
                  I am passionate about automating processes, optimizing code performance, and elevating user
                  satisfaction. Whether it is managing merge conflicts on GitHub or configuring Debian servers in
                  virtualization environments, I aim for technical precision.
                </p>
              </div>
              <div className="space-y-6">
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-[#64ffda]/40 transition-all shadow-xl">
                  <div className="flex items-center gap-4 mb-4">
                    <FaUserGraduate className="text-[#64ffda] text-2xl" />
                    <h3 className="text-white font-bold text-xl">Education</h3>
                  </div>
                  <div className="border-l-2 border-[#64ffda]/30 pl-4 space-y-4">
                    <div>
                      <h4 className="text-[#64ffda] font-bold">B.Sc (Hons) in IT</h4>
                      <p className="text-sm">SLIIT, Malabe | 2023 - Present</p>
                      <p className="text-xs text-gray-500 mt-1">Year 3 Semester 2 Undergraduate</p>
                    </div>
                    <div>
                      <h4 className="text-[#64ffda] font-bold">G.C.E. Advanced Level</h4>
                      <p className="text-sm">Technology Stream | Passed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-3xl font-bold text-gray-100 mb-12 flex items-center gap-4">
              <span className="text-[#64ffda] font-mono text-xl">02.</span> Technical Arsenal
              <div className="h-[1px] bg-gray-700 flex-grow ml-4 opacity-30"></div>
            </h2>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {techArsenal.map((item, index) => (
                <motion.div
                  key={index}
                  variants={cardVariant}
                  whileHover={{ y: -10 }}
                  className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-[#64ffda] hover:bg-white/10 transition-all group"
                >
                  <h3 className="text-gray-100 font-bold text-lg mb-4 group-hover:text-[#64ffda]">{item.category}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.skills}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-3xl font-bold text-gray-100 mb-12 flex items-center gap-4">
              <span className="text-[#64ffda] font-mono text-xl">03.</span> Portfolio Showcase
              <div className="h-[1px] bg-gray-700 flex-grow ml-4 opacity-30"></div>
            </h2>
            <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" className="grid md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  variants={cardVariant}
                  whileHover={{ y: -12 }}
                  className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-[#64ffda]/50 transition-all flex flex-col group"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-[#64ffda]/10 p-3 rounded-xl">
                      <FaCode className="text-[#64ffda] text-2xl" />
                    </div>

                    <div className="flex items-center gap-4">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="text-gray-400 hover:text-[#64ffda] hover:scale-110 transition-all duration-300"
                          title="View Source Code"
                        >
                          <FaGithub className="text-2xl" />
                        </a>
                      )}

                      {project.githubLinks && (
                        <div className="flex gap-2">
                          {project.githubLinks.map((link, i) => (
                            <a
                              key={i}
                              href={link.url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs font-mono text-[#64ffda] border border-[#64ffda]/30 hover:bg-[#64ffda]/10 px-3 py-1.5 rounded-full flex items-center gap-2 transition-all duration-300"
                              title={link.label}
                            >
                              <FaGithub className="text-base" /> {link.label}
                            </a>
                          ))}
                        </div>
                      )}

                      <FaExternalLinkAlt className="text-gray-600 group-hover:text-[#64ffda] transition-colors cursor-pointer" />
                    </div>
                  </div>

                  <h3 className="text-gray-100 text-2xl font-bold mb-4">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-8 flex-grow leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono text-[#64ffda] border border-[#64ffda]/20 px-3 py-1 rounded-full bg-[#64ffda]/5 uppercase tracking-tighter"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        <section className="py-24 px-6 max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" variants={fadeUp}>
            <h2 className="text-3xl font-bold text-gray-100 mb-12 flex items-center gap-4">
              <span className="text-[#64ffda] font-mono text-xl">04.</span> Certifications
              <div className="h-[1px] bg-gray-700 flex-grow ml-4 opacity-30"></div>
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {['Full Stack Java Development', 'Front End Development', 'ReactJS for Beginners'].map((cert, index) => (
                <div key={index} className="bg-white/5 p-6 rounded-xl border-l-4 border-[#64ffda] hover:bg-white/10 transition-all">
                  <h4 className="text-gray-100 font-bold">{cert}</h4>
                  <p className="text-xs text-gray-500 mt-2">Verified Professional Credential</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="contact" className="py-40 text-center px-6">
          <motion.div initial="hidden" whileInView="visible" variants={fadeUp}>
            <p className="text-[#64ffda] font-mono mb-4 text-sm tracking-widest">WANT TO COLLABORATE?</p>
            <h2 className="text-5xl md:text-7xl font-bold text-gray-100 mb-10">Get In Touch</h2>
            <div className="flex flex-col gap-6 items-center mb-16">
              <p className="text-gray-400 max-w-xl text-lg">
                My inbox is always open for new opportunities or just a friendly hello.
              </p>
              <div className="flex gap-8 text-2xl mt-4">
                <a href="https://github.com/PraGeeYa" target="_blank" rel="noreferrer" className="hover:text-[#64ffda] transition-all">
                  <FaGithub />
                </a>
                <a href="mailto:prageeth.kweerasekara@gmail.com" className="hover:text-[#64ffda] transition-all">
                  <FaEnvelope />
                </a>
                <a href="#" className="hover:text-[#64ffda] transition-all">
                  <FaLinkedin />
                </a>
              </div>
            </div>
            <a
              href="mailto:prageeth.kweerasekara@gmail.com"
              className="px-12 py-5 bg-transparent border-2 border-[#64ffda] text-[#64ffda] rounded-xl hover:bg-[#64ffda]/10 transition-all font-mono text-xl font-bold"
            >
              Send a Message
            </a>
          </motion.div>
        </section>

        <Footer />
      </div>
    </div>
  );
}

export default App;