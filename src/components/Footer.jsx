
import { FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="text-center py-8 text-gray-500 font-mono text-sm border-t border-white/10 bg-[#0a192f] relative z-10">
      <p className="mb-4">Designed & Built by Prageeth Weerasekara</p>
      <div className="flex justify-center gap-6 text-xl">
        <a href="https://github.com/PraGeeYa" target="_blank" rel="noreferrer" className="hover:text-secondary hover:-translate-y-1 transition-all duration-300">
          <FaGithub />
        </a>
      </div>
    </footer>
  );
};

export default Footer;