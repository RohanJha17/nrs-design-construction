import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  ArrowUpRight,
  ChevronDown,
  Check,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { COMPANY_INFO, getWhatsAppUrl } from '../data/company';

const SERVICE_OPTIONS = [
  'Full Material Contract (Turnkey)',
  'Labour & Mistri Contract',
  '2D Floor Plan & Vastu Planning',
  '3D Elevation & Structural Design',
  'Commercial / Institutional & Hospital Build',
  'Remodeling, Extension & Roof Slab Work',
];

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  service: SERVICE_OPTIONS[0],
  area: '',
  message: '',
  botcheck: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('');
  const [serviceOpen, setServiceOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handlePrefill = (e) => {
      const { area, service } = e.detail || {};
      setForm((prev) => ({
        ...prev,
        ...(area ? { area } : {}),
        ...(service ? { service } : {}),
      }));
      setStatus('idle');
      setErrorMsg('');
    };

    window.addEventListener('nrs:prefill-enquiry', handlePrefill);
    return () => window.removeEventListener('nrs:prefill-enquiry', handlePrefill);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServiceOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setServiceOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const showSuccessToast = () => {
    toast.success(
      <div className="pr-1">
        <div className="text-sm font-bold text-surface leading-snug">
          Blueprint Received! Enquiry Submitted
        </div>
        <div className="text-xs text-surface/70 mt-1 leading-relaxed">
          Er. Ritik Santosh &amp; the NRS Engineering team will reach out within 24 hours.
        </div>
      </div>,
      {
        icon: (
          <span className="w-7 h-7 rounded-full bg-accent text-primary flex items-center justify-center shrink-0 shadow-sm">
            <CheckCircle2 className="w-4 h-4" />
          </span>
        ),
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.botcheck) return; // Honeypot spam guard

    if (!form.name.trim() || !/^\d{10}$/.test(form.phone.replace(/\D/g, '').slice(-10))) {
      const msg = 'Please enter your name and a valid 10-digit phone number.';
      setErrorMsg(msg);
      setStatus('error');
      toast.error(msg);
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    const hasKey =
      COMPANY_INFO.web3formsKey &&
      COMPANY_INFO.web3formsKey !== 'YOUR_WEB3FORMS_ACCESS_KEY';

    if (!hasKey) {
      // Preview mode before Web3Forms Access Key is added
      setTimeout(() => {
        setStatus('success');
        showSuccessToast();
      }, 450);
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: COMPANY_INFO.web3formsKey,
          subject: `New Project Enquiry from ${form.name} — ${form.service}`,
          from_name: 'NRS Design & Construction Website',
          name: form.name,
          phone: form.phone,
          email: form.email || 'Not provided',
          service: form.service,
          plot_area: form.area ? `${form.area} sq. ft.` : 'Not specified',
          message: form.message || 'No additional notes.',
        }),
      });
      const result = await response.json();
      if (result.success) {
        setStatus('success');
        showSuccessToast();
      } else {
        const err = result.message || 'Could not submit enquiry. Please try WhatsApp.';
        setErrorMsg(err);
        setStatus('error');
        toast.error(err);
      }
    } catch {
      const err = 'Network error. Please reach out directly via WhatsApp or Phone.';
      setErrorMsg(err);
      setStatus('error');
      toast.error(err);
    }
  };

  const whatsappSummary = `Hi NRS Design & Construction, my name is ${form.name || 'a client'}. I am interested in ${form.service}${form.area ? ` (approx. ${form.area} sq.ft)` : ''}. ${form.message}`;

  return (
    <section id="contact" className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="07"
          eyebrow="Get In Touch"
          titleBold="LET'S PLAN YOUR"
          titleItalic="dream home"
          breakLine
          subtitle="Share your plot details or project idea — get a transparent estimate within 24 hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Direct Contact Cards + Google Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                className="group flex items-center gap-3.5 bg-white rounded-xl p-4 border border-primary/10 hover:border-accent/65 hover:-translate-y-0.5 active:scale-[0.99] hover:shadow-[0_10px_28px_-8px_rgba(198,161,91,0.3)] transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-primary text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-primary group-hover:scale-105 transition-all duration-300">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-secondary/60">
                    Call Directly
                  </div>
                  <div className="text-sm font-bold text-primary">{COMPANY_INFO.phone}</div>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="group flex items-center gap-3.5 bg-white rounded-xl p-4 border border-primary/10 hover:border-accent/65 hover:-translate-y-0.5 active:scale-[0.99] hover:shadow-[0_10px_28px_-8px_rgba(198,161,91,0.3)] transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-primary text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-primary group-hover:scale-105 transition-all duration-300">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-secondary/60">
                    Email Us
                  </div>
                  <div className="text-sm font-bold text-primary truncate">
                    {COMPANY_INFO.email}
                  </div>
                </div>
              </a>

              <div className="group flex items-center gap-3.5 bg-white rounded-xl p-4 border border-primary/10 hover:border-accent/65 hover:shadow-[0_10px_28px_-8px_rgba(198,161,91,0.3)] transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-primary text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-primary transition-colors">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-secondary/60">
                    Office Location
                  </div>
                  <div className="text-sm font-bold text-primary">{COMPANY_INFO.location}</div>
                </div>
              </div>

              <div className="group flex items-center gap-3.5 bg-white rounded-xl p-4 border border-primary/10 hover:border-accent/65 hover:shadow-[0_10px_28px_-8px_rgba(198,161,91,0.3)] transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-primary text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-primary transition-colors">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-secondary/60">
                    Working Hours
                  </div>
                  <div className="text-sm font-bold text-primary">{COMPANY_INFO.workingHours}</div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="flex-1 min-h-[220px] rounded-2xl overflow-hidden border border-primary/10 shadow-sm bg-white">
              <iframe
                title="NRS Design & Construction Location - Madhubani, Bihar"
                src="https://www.google.com/maps?q=Nagar+Nigam,+Madhubani,+Bihar&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[220px] border-0"
              />
            </div>
          </motion.div>

          {/* Right Column: Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7 bg-primary text-surface rounded-2xl p-6 sm:p-8 lg:p-10 border border-accent/25 shadow-2xl flex flex-col justify-between"
          >
            {status === 'success' ? (
              <div className="my-auto text-center py-10 space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-accent/15 border border-accent/40 text-accent flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-surface">
                  Enquiry Received!
                </h3>
                <p className="text-sm text-surface/75 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-accent font-semibold">{form.name}</span>. Our
                  civil engineering team will review your requirements and contact you shortly.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-4">
                  <a
                    href={getWhatsAppUrl(whatsappSummary)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full transition-all"
                  >
                    <span>Also Send on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setStatus('idle');
                    }}
                    className="inline-flex items-center gap-2 border border-surface/25 hover:border-accent text-surface text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-full transition-colors"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-surface">
                    Request a Free Project Quote
                  </h3>
                  <p className="text-xs text-surface/65 mt-1">
                    Fill in your details below or message us directly on WhatsApp.
                  </p>
                </div>

                {/* Honeypot anti-spam field */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={Boolean(form.botcheck)}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, botcheck: e.target.checked ? '1' : '' }))
                  }
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-surface/70 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Rajesh Kumar"
                      className="w-full rounded-xl bg-secondary/70 border border-surface/15 focus:border-accent focus:outline-none px-4 py-3 text-sm text-surface placeholder:text-surface/35 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-surface/70 mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl bg-secondary/70 border border-surface/15 focus:border-accent focus:outline-none px-4 py-3 text-sm text-surface placeholder:text-surface/35 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative" ref={dropdownRef}>
                    <label
                      htmlFor="contact-service"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-surface/70 mb-1.5"
                    >
                      Service Needed
                    </label>
                    <button
                      id="contact-service"
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={serviceOpen}
                      onClick={() => setServiceOpen((prev) => !prev)}
                      className={`w-full rounded-xl bg-secondary/70 border px-4 py-3 text-sm text-surface flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                        serviceOpen ? 'border-accent' : 'border-surface/15 hover:border-surface/30'
                      }`}
                    >
                      <span className="truncate">{form.service}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-accent shrink-0 transition-transform duration-200 ${
                          serviceOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {serviceOpen && (
                        <motion.ul
                          role="listbox"
                          initial={{ opacity: 0, y: -6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.98 }}
                          transition={{ duration: 0.16, ease: 'easeOut' }}
                          className="absolute z-30 left-0 right-0 mt-2 rounded-xl bg-primary border border-accent/45 shadow-2xl overflow-hidden py-1.5"
                        >
                          {SERVICE_OPTIONS.map((opt) => {
                            const isSelected = form.service === opt;
                            return (
                              <li key={opt}>
                                <button
                                  type="button"
                                  role="option"
                                  aria-selected={isSelected}
                                  onClick={() => {
                                    setForm((prev) => ({ ...prev, service: opt }));
                                    setServiceOpen(false);
                                  }}
                                  className={`w-full px-4 py-2.5 text-left text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'bg-accent text-primary font-bold'
                                      : 'text-surface/85 hover:bg-accent/15 hover:text-accent'
                                  }`}
                                >
                                  <span className="truncate">{opt}</span>
                                  {isSelected && <Check className="w-4 h-4 shrink-0" />}
                                </button>
                              </li>
                            );
                          })}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-area"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-surface/70 mb-1.5"
                    >
                      Plot Area (sq. ft.)
                    </label>
                    <input
                      id="contact-area"
                      type="number"
                      min="200"
                      name="area"
                      value={form.area}
                      onChange={handleChange}
                      placeholder="e.g. 1200"
                      className="w-full rounded-xl bg-secondary/70 border border-surface/15 focus:border-accent focus:outline-none px-4 py-3 text-sm text-surface placeholder:text-surface/35 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-surface/70 mb-1.5"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-secondary/70 border border-surface/15 focus:border-accent focus:outline-none px-4 py-3 text-sm text-surface placeholder:text-surface/35 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-surface/70 mb-1.5"
                  >
                    Project Details &amp; Location
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your plot location, floors (G+1, G+2), or timeline..."
                    className="w-full rounded-xl bg-secondary/70 border border-surface/15 focus:border-accent focus:outline-none px-4 py-3 text-sm text-surface placeholder:text-surface/35 transition-colors resize-none"
                  />
                </div>

                {status === 'error' && (
                  <p className="text-xs text-red-400 font-medium">{errorMsg}</p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full bg-accent hover:bg-accent-light disabled:opacity-60 text-primary font-bold text-xs sm:text-sm uppercase tracking-wider px-5 py-3.5 rounded-full inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-lg shadow-accent/25 cursor-pointer"
                  >
                    <Send className="w-4 h-4 shrink-0" />
                    <span>{status === 'submitting' ? 'Sending...' : 'Submit Enquiry'}</span>
                  </button>

                  <a
                    href={getWhatsAppUrl(whatsappSummary)}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full bg-transparent hover:bg-surface/10 border border-surface/30 hover:border-accent text-surface font-bold text-xs sm:text-sm uppercase tracking-wider px-5 py-3.5 rounded-full inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-[1.02] active:scale-95"
                  >
                    <span>Send via WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-accent" />
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
