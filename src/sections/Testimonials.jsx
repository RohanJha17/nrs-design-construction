import { useState, useRef, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { TESTIMONIALS_DATA } from '../data/testimonials';

export default function Testimonials() {
  const loopItems = [...TESTIMONIALS_DATA, ...TESTIMONIALS_DATA];
  const [isPaused, setIsPaused] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const isHoldingRef = useRef(false);
  const timerRef = useRef(null);

  const clearHoverTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const startTenSecTimer = () => {
    clearHoverTimer();
    timerRef.current = setTimeout(() => {
      if (!isHoldingRef.current) {
        setIsPaused(false);
      }
    }, 10000);
  };

  useEffect(() => {
    return () => clearHoverTimer();
  }, []);

  const handleMouseEnter = () => {
    setIsPaused(true);
    startTenSecTimer();
  };

  const handleMouseLeave = () => {
    clearHoverTimer();
    isHoldingRef.current = false;
    setIsHolding(false);
    setIsPaused(false);
  };

  const handleHoldStart = () => {
    clearHoverTimer();
    isHoldingRef.current = true;
    setIsHolding(true);
    setIsPaused(true);
  };

  const handleHoldEnd = () => {
    isHoldingRef.current = false;
    setIsHolding(false);
    // Still hovering after releasing hold -> start 10s auto-resume timer
    startTenSecTimer();
  };

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          number="06"
          eyebrow="Client Trust"
          titleBold="WORDS FROM"
          titleItalic="our clients"
          subtitle="Stories of trust, timely handover, and craftsmanship from families across Bihar."
        />
      </div>

      {/* Full-width Auto-Scrolling Marquee (20s Hover Pause + Permanent Hold on Grab) */}
      <div
        className="w-full overflow-hidden py-2"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
        }}
      >
        <div
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseDown={handleHoldStart}
          onMouseUp={handleHoldEnd}
          onTouchStart={handleHoldStart}
          onTouchEnd={handleMouseLeave}
          style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
          className={`animate-marquee items-stretch gap-6 px-3 ${
            isHolding ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {loopItems.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="group relative shrink-0 w-[310px] sm:w-[370px] rounded-2xl p-6 sm:p-7 bg-secondary/35 border border-surface/10 hover:border-accent/55 hover:-translate-y-1.5 hover:shadow-[0_14px_40px_-10px_rgba(198,161,91,0.28)] transition-all duration-300 flex flex-col justify-between overflow-hidden select-none"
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
                {/* Stars + Quote Icon */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star key={starIdx} className="w-4 h-4 text-accent fill-accent" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-accent/35 group-hover:text-accent/70 transition-colors" />
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-surface/80 leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Client Footer */}
              <div className="relative z-10 mt-6 pt-4 border-t border-surface/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/15 border border-accent/40 text-accent font-bold text-xs flex items-center justify-center shrink-0">
                  {item.initials}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-surface">{item.name}</h4>
                  <p className="text-[11px] text-accent/90 font-medium">{item.project}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
