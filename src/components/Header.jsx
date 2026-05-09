const Header = () => {
  return (
    <nav className="fixed w-full bg-[#0a192f]/90 backdrop-blur-md z-50 py-4 px-4 md:px-12 flex justify-between items-center border-b border-white/10 shadow-lg">
      
      {/* Custom Modern Logo */}
      <a href="#home" className="flex items-center gap-3 cursor-pointer group">
        {/* Logo Icon */}
        <div className="w-auto px-3 h-10 rounded-lg bg-secondary/10 border border-secondary/30 flex items-center justify-center text-secondary font-bold text-xl font-mono group-hover:bg-secondary/20 group-hover:border-secondary/60 transition-all duration-300 shadow-[0_0_10px_rgba(100,255,218,0.1)]">
          PraGeeYa
        </div>
      </a>

      {/* Navigation Links (Dan podi screen walath penawa) */}
      <div className="flex gap-3 md:gap-8 text-xs md:text-sm font-mono text-gray-300 flex-wrap justify-end">
        <a href="#about" className="hover:text-secondary transition-colors duration-300"><span className="text-secondary hidden md:inline">01. </span>About</a>
        <a href="#skills" className="hover:text-secondary transition-colors duration-300"><span className="text-secondary hidden md:inline">02. </span>Skills</a>
        <a href="#projects" className="hover:text-secondary transition-colors duration-300"><span className="text-secondary hidden md:inline">03. </span>Projects</a>
        <a href="#contact" className="hover:text-secondary transition-colors duration-300"><span className="text-secondary hidden md:inline">04. </span>Contact</a>
      </div>

    </nav>
  );
};

export default Header;