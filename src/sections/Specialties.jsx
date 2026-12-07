import { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  HardHat,
  Building2,
  SunMedium,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EXPERTISE_ITEMS } from '../data/services';
import { getWhatsAppUrl } from '../data/company';

const ICON_MAP = {
  Compass,
  HardHat,
  Building2,
  SunMedium,
};

export default function Specialties() {
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollCards = (direction) => {
    if (!sliderRef.current) return;
    const scrollAmount = sliderRef.current.clientWidth * 0.82;
    sliderRef.current.scrollBy({
      left: direction * scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section id="specialties" className="py-16 md:py-24 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          number="02"
          eyebrow="Capabilities"
          titleBold="WHAT WE"
          titleItalic="craft"
          subtitle="End-to-end civil expertise — from Vastu-aligned layouts to on-time turnkey delivery."
        />

        <div className="relative">
          {/* Left Arrow Button (Mobile & Tablet) */}
          <button
            type="button"
            aria-label="Previous card"
            disabled={!canScrollLeft}
            onClick={() => scrollCards(-1)}
            className="lg:hidden absolute -left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-primary/90 border border-accent/50 text-accent hover:bg-accent hover:text-primary disabled:opacity-25 disabled:cursor-not-allowed disabled:hover:bg-primary/90 disabled:hover:text-accent flex items-center justify-center shadow-lg backdrop-blur-sm transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow Button (Mobile & Tablet) */}
          <button
            type="button"
            aria-label="Next card"
            disabled={!canScrollRight}
            onClick={() => scrollCards(1)}
            className="lg:hidden absolute -right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-primary/90 border border-accent/50 text-accent hover:bg-accent hover:text-primary disabled:opacity-25 disabled:cursor-not-allowed disabled:hover:bg-primary/90 disabled:hover:text-accent flex items-center justify-center shadow-lg backdrop-blur-sm transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Horizontal Scroll on Mobile/Tablet, 4-Column Grid on Desktop */}
          <div
            ref={sliderRef}
            onScroll={updateScrollState}
            className="flex lg:grid lg:grid-cols-4 gap-5 lg:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 lg:pb-0"
          >
            {EXPERTISE_ITEMS.map((item, index) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
                  className="group relative shrink-0 w-[84%] sm:w-[48%] lg:w-auto snap-center rounded-2xl p-6 sm:p-7 bg-secondary/35 border border-surface/10 hover:border-accent/55 hover:-translate-y-1.5 hover:shadow-[0_14px_40px_-10px_rgba(198,161,91,0.28)] transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  {/* Subtle Golden Radial Glow on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background:
                        'radial-gradient(circle at top right, rgba(198,161,91,0.14), transparent 65%)',
                    }}
                  />

                  <div className="relative z-10">
                    {/* Top Row: Icon Box + Pill Tag */}
                    <div className="flex items-center justify-between gap-2 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-primary border border-accent/30 text-accent flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-primary transition-colors duration-300">
                        {Icon && <Icon className="w-5 h-5" strokeWidth={1.75} />}
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-surface/5 border border-surface/10 text-[10px] font-semibold uppercase tracking-widest text-surface/55 group-hover:border-accent/30 group-hover:text-surface/80 transition-colors">
                        {item.tag}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-xl font-bold text-surface group-hover:text-accent transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-surface/65 mt-2.5 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Divider */}
                    <div className="border-t border-surface/10 my-5" />

                    {/* Highlights with Gold Dots */}
                    <ul className="space-y-2.5">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-2.5 text-xs font-medium text-surface/80"
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom Request an Estimate Link */}
                  <a
                    href={getWhatsAppUrl(
                      `Hi NRS Design & Construction, I am interested in ${item.title}.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="relative z-10 mt-6 pt-4 border-t border-surface/10 flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-surface/75 group-hover:text-accent transition-colors duration-300"
                  >
                    <span>Request an Estimate</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
