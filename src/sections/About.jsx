import { motion } from 'framer-motion';
import { ShieldCheck, Target, Compass, Award, Zap, Users, Instagram } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import AnimatedCounter from '../components/AnimatedCounter';
import { ABOUT_DATA, COMPANY_INFO } from '../data/company';

const STAT_ICON_MAP = {
  Award,
  Zap,
  Compass,
  Users,
};

export default function About() {
  return (
    <section id="our-story" className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="01"
          eyebrow="The Firm"
          titleBold="A NEW ERA OF"
          titleItalic="modern construction"
          breakLine
          subtitle="Architects, civil engineers, and builders committed to honest craftsmanship."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Architectural Image + Proprietor Badge */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-5 relative flex flex-col gap-3"
          >
            <div className="group/img relative rounded-2xl overflow-hidden border border-primary/10 hover:border-accent/60 shadow-xl hover:shadow-[0_18px_45px_-12px_rgba(198,161,91,0.35)] transition-all duration-500 bg-primary">
              <img
                src="/images/founder-portrait.png"
                alt="Ritik Jha Parashar - Proprietor & Regd. Civil Engineer at NRS Design & Construction"
                className="w-full aspect-[4/4.5] lg:h-[528px] object-cover object-[50%_52%] block transition-transform duration-700 ease-out group-hover/img:scale-[1.02]"
              />

              {/* Subtle Vignette on Hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover/img:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-primary/25 via-transparent to-primary/20"
              />

              {/* Top-Left Instagram Button (Appears on Hover) */}
              <a
                href={COMPANY_INFO.founderInstagram || 'https://www.instagram.com/'}
                target="_blank"
                rel="noreferrer"
                aria-label="Follow Er. Ritik Jha on Instagram"
                className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full bg-accent hover:bg-accent-light text-primary flex items-center justify-center shadow-lg shadow-black/40 opacity-0 -translate-y-2 scale-90 group-hover/img:opacity-100 group-hover/img:translate-y-0 group-hover/img:scale-100 hover:scale-110 active:scale-95 transition-all duration-300 ease-out"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>

            {/* Name Plate Card Outside Image Card */}
            <div className="group bg-primary border border-accent/35 hover:border-accent/65 rounded-xl p-4 shadow-xl transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary border border-accent/30 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:border-accent group-hover:text-primary transition-colors duration-300">
                  <Award className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-surface">{COMPANY_INFO.proprietor}</span>
                    <span className="px-2 py-0.5 rounded-full bg-accent/15 border border-accent/40 text-accent text-[9px] font-bold uppercase tracking-wider">
                      Founder
                    </span>
                  </div>
                  <div className="text-[11px] text-accent font-medium">
                    {COMPANY_INFO.role}
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {COMPANY_INFO.qualifications.map((deg) => (
                      <span
                        key={deg}
                        className="text-[10px] text-surface/75 bg-surface/5 border border-surface/10 px-2 py-0.5 rounded-md whitespace-nowrap"
                      >
                        {deg}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Story, Vision/Mission & Trust Factors */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-5"
          >
            <h3 className="font-serif text-xl sm:text-2xl lg:text-[1.6rem] font-bold text-primary leading-snug">
              {ABOUT_DATA.headline}
            </h3>

            <div className="space-y-2 text-sm sm:text-base text-secondary/80 leading-relaxed">
              {ABOUT_DATA.storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Vision & Mission Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white rounded-xl p-5 border border-primary/10 hover:border-accent/60 hover:scale-[1.03] shadow-sm hover:shadow-[0_14px_35px_-10px_rgba(198,161,91,0.35)] transition-all duration-300">
                <div className="flex items-center gap-2.5 mb-2">
                  <Compass className="w-4 h-4 text-accent" />
                  <h4 className="text-xs font-bold uppercase tracking-widest text-primary">
                    Our Vision
                  </h4>
                </div>
                <p className="text-xs text-secondary/75 leading-relaxed">{ABOUT_DATA.vision}</p>
              </div>

              <div className="bg-white rounded-xl p-5 border border-primary/10 hover:border-accent/60 hover:scale-[1.03] shadow-sm hover:shadow-[0_14px_35px_-10px_rgba(198,161,91,0.35)] transition-all duration-300">
                <div className="flex items-center gap-2.5 mb-2">
                  <Target className="w-4 h-4 text-accent" />
                  <h4 className="text-xs font-bold uppercase tracking-widest text-primary">
                    Our Mission
                  </h4>
                </div>
                <p className="text-xs text-secondary/75 leading-relaxed">{ABOUT_DATA.mission}</p>
              </div>
            </div>

            {/* Trust Factors Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {ABOUT_DATA.trustFactors.map((factor, idx) => (
                <motion.div
                  key={factor}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.7, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-2.5 bg-white/80 border border-primary/10 hover:border-accent/70 hover:shadow-[0_8px_22px_-6px_rgba(198,161,91,0.32)] transition-all duration-300 rounded-lg px-3.5 py-2.5"
                >
                  <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                  <span className="text-xs font-semibold text-primary">{factor}</span>
                </motion.div>
              ))}
            </div>

            {/* Compact Stat Cards (replacing button) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {ABOUT_DATA.stats.map((stat) => {
                const StatIcon = STAT_ICON_MAP[stat.icon];
                return (
                  <div
                    key={stat.label}
                    className="group relative rounded-xl p-3.5 bg-primary border border-primary hover:border-accent/70 hover:-translate-y-1 shadow-md hover:shadow-[0_12px_30px_-8px_rgba(198,161,91,0.4)] transition-all duration-300 overflow-hidden"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background:
                          'radial-gradient(circle at top right, rgba(198,161,91,0.18), transparent 70%)',
                      }}
                    />
                    <div className="relative z-10 flex items-start justify-between gap-1.5 mb-2.5">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-surface/65 leading-tight">
                        {stat.label}
                      </span>
                      <div className="w-7 h-7 rounded-lg bg-secondary/80 border border-surface/10 text-surface/75 flex items-center justify-center shrink-0 group-hover:border-accent/50 group-hover:text-accent transition-colors">
                        {StatIcon && <StatIcon className="w-3.5 h-3.5" strokeWidth={1.75} />}
                      </div>
                    </div>
                    <div className="relative z-10 text-2xl font-extrabold text-surface group-hover:text-accent transition-colors">
                      <AnimatedCounter value={stat.value} />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
