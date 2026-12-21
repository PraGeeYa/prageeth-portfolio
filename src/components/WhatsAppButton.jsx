import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { profile } from '../data/portfolio';

// Floating "chat on WhatsApp" button, bottom-right on every page.
export default function WhatsAppButton() {
  return (
    <motion.a
      href={profile.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Prageeth on WhatsApp"
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.8, type: 'spring', stiffness: 260, damping: 18 }}
      className="group fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-xl shadow-[#25D366]/30 transition-colors hover:bg-[#1ebe5b] sm:bottom-6 sm:right-6"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-30" />
      <FaWhatsapp className="text-2xl sm:text-[1.65rem]" aria-hidden="true" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-40 group-hover:pr-1 sm:inline">
        Chat on WhatsApp
      </span>
    </motion.a>
  );
}
