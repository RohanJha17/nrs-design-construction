import { motion } from 'framer-motion';
import { PhoneCall, Compass, Layers, HardHat, KeyRound } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { WORK_PROCESS } from '../data/services';

const PROCESS_ICONS = {
  PhoneCall,
  Compass,
  Layers,
  HardHat,
  KeyRound,
};

export default function WorkProcess() {
  return (
    <section id="process" className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="05"
          eyebrow="How We Build"
          titleBold="FROM VISION TO"
          titleItalic="reality"
          subtitle="A transparent 5-step execution journey with dedicated engineer checks at every stage."
        />

        <div className="relative">
          {/* Desktop Connecting Gold Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-[1.5px] bg-gradient-to-r from-accent/20 via-accent/60 to-accent/20"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-4">
            {WORK_PROCESS.map((item, index) => {
              const Icon = PROCESS_ICONS[item.icon];
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
                  className="group relative bg-white rounded-2xl p-6 border border-primary/10 hover:border-accent/65 hover:-translate-y-1.5 shadow-sm hover:shadow-[0_14px_35px_-10px_rgba(198,161,91,0.32)] transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  {/* Subtle Golden Radial Glow on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background:
                        'radial-gradient(circle at top right, rgba(198,161,91,0.12), transparent 65%)',
                    }}
                  />

                  <div className="relative z-10">
                    {/* Top Row: Step Number + Icon */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="w-10 h-10 rounded-full bg-primary text-accent font-extrabold text-xs flex items-center justify-center border-2 border-accent/40 group-hover:bg-accent group-hover:text-primary transition-colors duration-300 shadow-md">
                        {item.step}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-surface border border-primary/10 text-primary/75 flex items-center justify-center group-hover:border-accent/45 group-hover:text-accent-dark transition-colors">
                        {Icon && <Icon className="w-4 h-4" strokeWidth={1.75} />}
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-primary group-hover:text-accent-dark transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-secondary/75 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
