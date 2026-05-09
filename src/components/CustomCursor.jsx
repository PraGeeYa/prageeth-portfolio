import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      // ලින්ක් එකක් හෝ බට්න් එකක් උඩට ගියාම Hover State එක True කරනවා
      if (
        e.target.tagName.toLowerCase() === 'a' ||
        e.target.tagName.toLowerCase() === 'button' ||
        e.target.closest('a') ||
        e.target.closest('button')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Animation ගුණාංග
  const variants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      scale: 1,
    },
    hover: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      scale: 2.2, // ලින්ක් එකක් උඩදි රවුම ලොකු වෙනවා
      backgroundColor: "rgba(100, 255, 218, 0.1)", // ඇතුළට ලා පාටක් එනවා
      border: "1px solid rgba(100, 255, 218, 0.5)",
    }
  };

  return (
    <>
      {/* මේක Mobile වලදි පේන්නේ නැති වෙන්න (hidden md:block) දාලා තියෙන්නේ */}
      <div className="hidden md:block">
        {/* වටේ තියෙන ලොකු රවුම (Spring Animation එකක් එක්ක පස්සෙන් එනවා) */}
        <motion.div
          className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-[#64ffda] pointer-events-none z-[9999]"
          variants={variants}
          animate={isHovering ? "hover" : "default"}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 28,
            mass: 0.5
          }}
        />
        
        {/* මැද තියෙන පොඩි Dot එක (Mouse එකත් එක්කම යනවා) */}
        <motion.div
          className="fixed top-0 left-0 w-2 h-2 bg-[#64ffda] rounded-full pointer-events-none z-[9999]"
          animate={{
            x: mousePosition.x - 4,
            y: mousePosition.y - 4,
            opacity: isHovering ? 0 : 1 // ලින්ක් එකක් උඩදි පොඩි dot එක නැති වෙනවා
          }}
          transition={{ type: "tween", ease: "backOut", duration: 0.05 }}
        />
      </div>
    </>
  );
};

export default CustomCursor;