import { useState, useEffect } from 'react';
import { motion, LayoutGroup, useScroll, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageSquare, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS } from '../data/company';
import { isProgrammaticScrolling } from '../utils/smoothScroll';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Keep the clicked nav underline locked while gliding to that section
      if (isProgrammaticScrolling()) return;

      // Scroll-spy: detect which section is currently in view
      if (window.scrollY < 120) {
        setActiveHref('#home');
        return;
      }

      const offset = 180;
      let current = '#home';
      for (const link of NAV_LINKS) {
        const id = link.href.replace('#', '');
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = link.href;
          }
        }
      }
      setActiveHref(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 border-b transition-colors duration-300 ${
        scrolled
          ? 'bg-primary/95 backdrop-blur-md border-white/10 shadow-lg'
          : 'bg-transparent border-transparent'
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-accent-light via-accent to-accent-dark z-50"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Left: Logo */}
          <a
            href="#home"
            onClick={() => setActiveHref('#home')}
            className="flex items-center shrink-0"
          >
            <img
              src={COMPANY_INFO.logo}
              alt={COMPANY_INFO.name}
              className="h-20 md:h-24 w-auto object-contain"
            />
          </a>

          {/* Center: Floating Pill Nav Links */}
          <LayoutGroup id="navbar-links">
            <div className="hidden md:flex items-center gap-1 bg-surface/95 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-white/20">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setActiveHref(link.href)}
                    className={`relative px-3.5 py-1 text-sm font-semibold rounded-full transition-colors duration-300 ${
                      isActive
                        ? 'text-accent-dark'
                        : 'text-secondary/80 hover:text-primary'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-underline"
                        transition={{
                          type: 'spring',
                          stiffness: 200,
                          damping: 26,
                          mass: 0.85,
                        }}
                        className="absolute left-3.5 right-3.5 -bottom-0.5 h-[1.5px] bg-accent rounded-full"
                      />
                    )}
                  </a>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Right: Pill CTA Button & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={() => setActiveHref('#contact')}
              className="hidden sm:inline-flex items-center gap-2 bg-accent hover:bg-accent-light text-primary font-bold text-sm px-5 py-2.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-accent/25"
            >
              <MessageSquare className="w-4 h-4 fill-primary/15" />
              <span>Get a Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden text-surface p-2 rounded-full bg-secondary/80 hover:bg-secondary transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown with Smooth Top-Left Unfold Effect */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0, scale: 0.94 }}
            animate={{ opacity: 1, height: 'auto', scale: 1 }}
            exit={{ opacity: 0, height: 0, scale: 0.94 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top left' }}
            className="md:hidden bg-primary/98 backdrop-blur-md border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-5 space-y-2">
              {NAV_LINKS.map((link, index) => {
                const isActive = activeHref === link.href;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{
                      duration: 0.25,
                      delay: index * 0.045,
                      ease: 'easeOut',
                    }}
                    onClick={() => {
                      setActiveHref(link.href);
                      setMobileOpen(false);
                    }}
                    className={`block text-sm font-semibold px-4 py-2 rounded-full transition-colors ${
                      isActive
                        ? 'bg-surface text-accent-dark'
                        : 'text-gray-200 hover:text-accent'
                    }`}
                  >
                    {link.label}
                  </motion.a>
                );
              })}
              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{
                  duration: 0.25,
                  delay: NAV_LINKS.length * 0.045,
                  ease: 'easeOut',
                }}
                onClick={() => {
                  setActiveHref('#contact');
                  setMobileOpen(false);
                }}
                className="flex items-center justify-center gap-2 bg-accent hover:bg-accent-light text-primary font-bold text-sm px-5 py-2.5 rounded-full mt-3 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Get a Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
