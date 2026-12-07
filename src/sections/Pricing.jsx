import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Info, Calculator } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { SERVICES_DATA } from '../data/services';
import { getWhatsAppUrl } from '../data/company';
import { smoothScrollToId } from '../utils/smoothScroll';

const PRESET_AREAS = [800, 1000, 1500, 2000, 3000];

function formatCurrency(amount) {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)}L`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

function getEstimateText(area, minRate, maxRate) {
  if (maxRate) {
    return `${formatCurrency(area * minRate)} – ${formatCurrency(area * maxRate)}`;
  }
  return `${formatCurrency(area * minRate)}+`;
}

export default function Pricing() {
  const [plotArea, setPlotArea] = useState(1000);

  return (
    <section id="pricing" className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="03"
          eyebrow="Pricing & Plans"
          titleBold="BUILD YOUR WAY"
          titleItalic="honest pricing"
          breakLine
          subtitle="Clear per-sq.-ft. pricing with branded materials, engineer supervision, and zero hidden costs."
        />

        {/* Interactive Instant Cost Estimator Bar */}
        <div className="mb-10 rounded-2xl bg-primary text-surface p-5 sm:p-6 border border-accent/30 shadow-lg">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/40 text-accent flex items-center justify-center shrink-0">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-surface">Instant Project Cost Estimator</h3>
                <p className="text-xs text-surface/65">
                  Adjust your built-up area to preview live estimated budgets across all packages.
                </p>
              </div>
            </div>

            <div className="flex-1 max-w-xl">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-surface/70 font-medium">Built-up Area</span>
                <span className="text-accent font-extrabold text-sm sm:text-base">
                  {plotArea.toLocaleString('en-IN')} sq. ft.
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={5000}
                step={100}
                value={plotArea}
                onChange={(e) => setPlotArea(Number(e.target.value))}
                aria-label="Built-up area in square feet"
                className="w-full accent-[#C6A15B] cursor-pointer h-1.5 bg-secondary rounded-lg"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 mt-3">
                <div className="flex flex-wrap gap-2">
                  {PRESET_AREAS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setPlotArea(preset)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                        plotArea === preset
                          ? 'bg-accent text-primary'
                          : 'bg-secondary/80 text-surface/70 hover:text-surface border border-surface/10'
                      }`}
                    >
                      {preset.toLocaleString('en-IN')} sq.ft
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent('nrs:prefill-enquiry', {
                        detail: { area: String(plotArea) },
                      })
                    );
                    smoothScrollToId('contact', 750);
                  }}
                  className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-light text-primary font-bold text-[11px] uppercase tracking-wider px-3.5 py-1.5 rounded-full transition-all duration-200 hover:scale-[1.03] active:scale-95 cursor-pointer shrink-0"
                >
                  <span>Use in Enquiry</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {SERVICES_DATA.map((service, index) => {
            const isFeatured = service.featured;
            const estimate = getEstimateText(plotArea, service.minRate, service.maxRate);

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
                className={`group relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 overflow-hidden ${
                  isFeatured
                    ? 'bg-primary text-surface border-2 border-accent shadow-xl hover:shadow-[0_18px_45px_-10px_rgba(198,161,91,0.4)]'
                    : 'bg-white text-primary border border-primary/10 hover:border-accent/65 shadow-sm hover:shadow-[0_14px_40px_-10px_rgba(198,161,91,0.3)]'
                }`}
              >
                {/* Subtle Golden Radial Glow on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: isFeatured
                      ? 'radial-gradient(circle at top right, rgba(198,161,91,0.18), transparent 65%)'
                      : 'radial-gradient(circle at top right, rgba(198,161,91,0.12), transparent 65%)',
                  }}
                />

                <div className="relative z-10">
                  {/* Top Row: Pill Tag + Number */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-colors duration-300 ${
                        isFeatured
                          ? 'bg-accent text-primary'
                          : 'bg-primary text-surface group-hover:bg-accent group-hover:text-primary'
                      }`}
                    >
                      {service.tag}
                    </span>
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap ${
                        isFeatured ? 'text-accent' : 'text-accent-dark'
                      }`}
                    >
                      {service.subtitle}
                    </span>
                  </div>

                  {/* Title & Single-Line Rate */}
                  <h3
                    className={`text-xl sm:text-2xl font-bold ${
                      isFeatured ? 'text-surface' : 'text-primary'
                    }`}
                  >
                    {service.title}
                  </h3>

                  <div className="mt-3.5 flex items-baseline gap-2 flex-nowrap">
                    <span className="text-2xl sm:text-[1.75rem] font-extrabold tracking-tight whitespace-nowrap text-accent">
                      {service.rate}
                    </span>
                    <span
                      className={`text-xs font-medium whitespace-nowrap ${
                        isFeatured ? 'text-surface/65' : 'text-secondary/65'
                      }`}
                    >
                      / {service.unit}
                    </span>
                  </div>

                  {/* Live Estimated Budget Pill */}
                  <div
                    className={`mt-3.5 px-3.5 py-2 rounded-lg text-xs flex items-center justify-between gap-2 ${
                      isFeatured
                        ? 'bg-secondary/75 border border-accent/30'
                        : 'bg-surface border border-accent/25'
                    }`}
                  >
                    <span className={isFeatured ? 'text-surface/70' : 'text-secondary/70'}>
                      Est. ({plotArea.toLocaleString('en-IN')} sq.ft):
                    </span>
                    <span
                      className={`font-extrabold whitespace-nowrap ${
                        isFeatured ? 'text-accent' : 'text-accent-dark'
                      }`}
                    >
                      {estimate}
                    </span>
                  </div>

                  <p
                    className={`text-xs sm:text-[13px] mt-4 leading-relaxed ${
                      isFeatured ? 'text-surface/75' : 'text-secondary/75'
                    }`}
                  >
                    {service.description}
                  </p>

                  {/* Divider */}
                  <div
                    className={`border-t my-5 ${
                      isFeatured ? 'border-surface/10' : 'border-primary/10'
                    }`}
                  />

                  {/* Specs List */}
                  <ul className="space-y-2.5">
                    {service.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2.5 text-xs leading-relaxed">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isFeatured ? 'text-accent' : 'text-accent-dark'
                          }`}
                        />
                        <span className={isFeatured ? 'text-surface/85' : 'text-secondary/85'}>
                          {spec}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom CTA */}
                <a
                  href={getWhatsAppUrl(
                    `Hi NRS Design & Construction, I want a quote for ${service.title} (${service.rate}/${service.unit}) for approx ${plotArea} sq.ft. (Est. ${estimate}).`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className={`relative z-10 mt-7 w-full py-3.5 px-5 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
                    isFeatured
                      ? 'bg-accent hover:bg-accent-light text-primary shadow-lg shadow-accent/25'
                      : 'bg-primary hover:bg-secondary text-surface shadow-md'
                  }`}
                >
                  <span>Inquire For This Service</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Footnote matching official quotation */}
        <div className="mt-8 flex items-start sm:items-center justify-center gap-2 text-xs text-secondary/70 text-center">
          <Info className="w-4 h-4 text-accent-dark shrink-0 mt-0.5 sm:mt-0" />
          <p>
            Rates may vary based on site location and design complexity. Temporary water &amp;
            electricity at site to be arranged by the client.
          </p>
        </div>
      </div>
    </section>
  );
}
