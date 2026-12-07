import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import { getWhatsAppUrl, HERO_STATS } from '../data/company';

const HERO_IMAGES = [
  '/images/hero-bg1.png',
  '/images/hero-bg2.png',
  '/images/hero-bg3.png',
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-primary">
      {/* Full-Width Auto-Crossfade Background Slideshow & Gradient Overlay */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_IMAGES[activeSlide]}
            src={HERO_IMAGES[activeSlide]}
            alt="Luxury Residential & Commercial Architecture by NRS Design & Construction"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.2, ease: 'easeInOut' },
              scale: { duration: 6, ease: 'easeOut' },
            }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(135deg, rgba(23,26,30,0.94) 0%, rgba(23,26,30,0.80) 55%, rgba(23,26,30,0.68) 100%)',
          }}
        />
      </div>

      {/* Left-Aligned Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mr-auto px-8 sm:px-14 lg:px-24 xl:px-32 pt-24 md:pt-28 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <motion.span
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="font-mono inline-flex items-center gap-2 bg-accent/15 border border-accent/30 px-4 py-1.5 rounded-full text-accent text-[11px] font-medium uppercase tracking-[0.14em] mb-4"
          >
            <span className="relative flex items-center justify-center w-3.5 h-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <Sparkles className="relative w-3.5 h-3.5 text-accent" />
            </span>
            Architecture &amp; Civil Engineering
          </motion.span>

          <h1 className="font-sans text-4xl sm:text-5xl lg:text-[4.15rem] font-extrabold uppercase tracking-tight text-surface leading-[1.06]">
            Designed With Vision.
            <br />
            Built For{' '}
            <span className="relative inline-block font-serif italic font-normal normal-case text-gold-metallic text-5xl sm:text-6xl lg:text-[4.85rem] tracking-normal pb-2 pr-2">
              Generations.
              <svg
                viewBox="0 0 280 18"
                fill="none"
                aria-hidden="true"
                className="absolute left-0 -bottom-1 w-full h-3.5"
              >
                <defs>
                  <linearGradient id="heroSwooshGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#9A7B3A" />
                    <stop offset="50%" stopColor="#E8C86B" />
                    <stop offset="100%" stopColor="#9A7B3A" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M2 14 C 75 3, 195 3, 278 12"
                  stroke="url(#heroSwooshGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
                />
              </svg>
            </span>
          </h1>

          <p className="text-surface/80 text-sm sm:text-base md:text-lg mt-6 max-w-xl leading-relaxed">
            Strong foundations, accurate 3D designs, and Vastu-aligned turnkey construction — your
            reliable building partner across Madhubani, Darbhanga, Sitamarhi, and Mithilanchal.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3.5 mt-9">
            <a
              href="#portfolio"
              className="w-full sm:w-[260px] whitespace-nowrap justify-center bg-accent hover:bg-accent-light text-primary font-bold px-6 py-3 rounded-full text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-accent/25 inline-flex items-center gap-2"
            >
              <span>Our Portfolio</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-[260px] whitespace-nowrap justify-center bg-transparent hover:bg-surface/10 border border-surface/35 hover:border-accent text-surface font-bold px-6 py-3 rounded-full text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 inline-flex items-center gap-2"
            >
              <svg
                className="w-4 h-4 shrink-0"
                viewBox="0 0 24 24"
                fill="#25D366"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span>WhatsApp Us Now</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Trust Micro-Badges */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 mt-8">
            {[
              'Free Site Consultation',
              'Transparent Stage-Wise Billing',
              'On-Time Handover',
            ].map((item) => (
              <div key={item} className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-surface/75 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Trust Stats */}
          <div className="flex flex-wrap justify-center sm:justify-start gap-8 sm:gap-12 mt-3.5 pt-6 border-t border-surface/15 text-center sm:text-left">
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-extrabold text-accent">
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-xs text-surface/65 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right-Side Floating Stat Cards (Desktop) */}
      <div className="hidden lg:flex flex-col items-end gap-4 absolute right-36 xl:right-48 bottom-20 z-10">
        {/* Card 1 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.82, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 2.0, ease: 'easeOut' }}
          className="mr-16"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.0, repeat: Infinity, ease: 'easeInOut' }}
            className="bg-transparent border border-surface/20 hover:border-accent/50 rounded-lg px-4 py-3 transition-colors"
          >
            <div className="text-xl font-extrabold text-accent leading-none">50+</div>
            <div className="text-[11px] text-surface/75 font-medium mt-1">Projects Delivered</div>
          </motion.div>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.82, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 2.2, ease: 'easeOut' }}
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="bg-transparent border border-surface/20 hover:border-accent/50 rounded-lg px-4 py-3 transition-colors"
          >
            <div className="text-xl font-extrabold text-accent leading-none">45+</div>
            <div className="text-[11px] text-surface/75 font-medium mt-1">Happy Clients</div>
          </motion.div>
        </motion.div>

        {/* Card 3 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.82, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 2.4, ease: 'easeOut' }}
          className="mr-10"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 1.0 }}
            className="bg-transparent border border-surface/20 hover:border-accent/50 rounded-lg px-4 py-3 transition-colors"
          >
            <div className="text-xl font-extrabold text-accent leading-none">99%</div>
            <div className="text-[11px] text-surface/75 font-medium mt-1">Client Satisfaction</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
