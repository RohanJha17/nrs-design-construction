import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { smoothScrollTo } from '../utils/smoothScroll';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const aboutEl = document.getElementById('our-story');
      const threshold = aboutEl
        ? Math.max(240, aboutEl.offsetTop - window.innerHeight * 0.5)
        : 500;
      setVisible(window.scrollY >= threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    smoothScrollTo(0, 850);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.85 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 group"
        >
          <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 ease-out bg-secondary text-surface text-xs font-semibold px-3 py-1.5 rounded-lg shadow-xl border border-surface/10 whitespace-nowrap">
            Back to Top
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="w-11 h-11 rounded-full bg-gradient-to-b from-[#E0BF6A] via-[#C6A15B] to-[#8D6C2E] text-white flex items-center justify-center shadow-lg shadow-black/40 ring-1 ring-white/15 transition-transform duration-300 hover:scale-110 hover:brightness-110 active:scale-95 cursor-pointer"
          >
            <ArrowUp
              className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5"
              strokeWidth={2.5}
            />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
