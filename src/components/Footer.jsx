import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS, getWhatsAppUrl } from '../data/company';

const FOOTER_SERVICES = [
  'Full Material Turnkey',
  'Labour & Mistri Contract',
  '2D Floor Plan & Vastu',
  '3D Front Elevation',
  'Commercial Construction',
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary border-t border-surface/10 text-surface/75">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Circular Action Icons */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-block mb-4">
              <img
                src={COMPANY_INFO.logo}
                alt={COMPANY_INFO.name}
                className="h-20 md:h-24 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-surface/65 leading-relaxed max-w-xs mb-3">
              From Vastu blueprints to final handover — building durable homes and commercial spaces
              with transparent pricing.
            </p>
            <p className="text-xs text-surface/50 mb-8">
              {COMPANY_INFO.role}:{' '}
              <span className="text-surface font-medium">{COMPANY_INFO.proprietor}</span>
            </p>

            <div className="relative inline-flex items-center gap-3.5">
              {/* True circular soft radial Gold ambient glow (no edge clipping) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full"
                style={{
                  background:
                    'radial-gradient(circle closest-side, rgba(198,161,91,0.14) 0%, rgba(198,161,91,0.05) 45%, transparent 100%)',
                }}
              />

              <div className="relative group">
                <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 ease-out bg-secondary text-surface text-xs font-semibold px-3 py-1.5 rounded-lg shadow-xl border border-surface/10 whitespace-nowrap z-10">
                  Call Directly
                </span>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  aria-label="Call NRS Design & Construction"
                  className="relative w-10 h-10 rounded-full bg-gradient-to-b from-[#E0BF6A] via-[#C6A15B] to-[#8D6C2E] text-white flex items-center justify-center shadow-md shadow-black/40 transition-all duration-300 hover:scale-110 hover:brightness-110 active:scale-95"
                >
                  <Phone className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12" />
                </a>
              </div>

              <div className="relative group">
                <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 ease-out bg-secondary text-surface text-xs font-semibold px-3 py-1.5 rounded-lg shadow-xl border border-surface/10 whitespace-nowrap z-10">
                  Chat on WhatsApp
                </span>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Chat on WhatsApp"
                  className="relative w-10 h-10 rounded-full bg-gradient-to-b from-[#E0BF6A] via-[#C6A15B] to-[#8D6C2E] text-white flex items-center justify-center shadow-md shadow-black/40 transition-all duration-300 hover:scale-110 hover:brightness-110 active:scale-95"
                >
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </a>
              </div>

              <div className="relative group">
                <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 ease-out bg-secondary text-surface text-xs font-semibold px-3 py-1.5 rounded-lg shadow-xl border border-surface/10 whitespace-nowrap z-10">
                  Follow on Instagram
                </span>
                <a
                  href={COMPANY_INFO.instagram || 'https://www.instagram.com/'}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="NRS Design & Construction on Instagram"
                  className="relative w-10 h-10 rounded-full bg-gradient-to-b from-[#E0BF6A] via-[#C6A15B] to-[#8D6C2E] text-white flex items-center justify-center shadow-md shadow-black/40 transition-all duration-300 hover:scale-110 hover:brightness-110 active:scale-95"
                >
                  <Instagram className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12" />
                </a>
              </div>

              <div className="relative group">
                <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 ease-out bg-secondary text-surface text-xs font-semibold px-3 py-1.5 rounded-lg shadow-xl border border-surface/10 whitespace-nowrap z-10">
                  Follow on Facebook
                </span>
                <a
                  href={COMPANY_INFO.facebook || 'https://www.facebook.com/'}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="NRS Design & Construction on Facebook"
                  className="relative w-10 h-10 rounded-full bg-gradient-to-b from-[#E0BF6A] via-[#C6A15B] to-[#8D6C2E] text-white flex items-center justify-center shadow-md shadow-black/40 transition-all duration-300 hover:scale-110 hover:brightness-110 active:scale-95"
                >
                  <Facebook className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-surface/45 mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-surface/85 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-surface/45 mb-5">
              Services
            </h4>
            <ul className="space-y-3 text-sm">
              {FOOTER_SERVICES.map((service) => (
                <li key={service}>
                  <a href="#pricing" className="text-surface/85 hover:text-accent transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-surface/45 mb-5">
              Direct Contact
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-3 text-surface/85 hover:text-accent transition-colors"
                >
                  <Phone className="w-4 h-4 text-accent shrink-0" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-3 text-surface/85 hover:text-accent transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-surface/85">
                <MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <span>{COMPANY_INFO.location}</span>
              </li>
            </ul>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs px-5 py-2.5 rounded-full mt-5 transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-lg shadow-[#25D366]/25"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-surface/10 pt-6 pb-14 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-[11px] text-surface/50">
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p className="text-[11px] text-surface/40">
            {COMPANY_INFO.tagline} | Madhubani, Bihar
          </p>
        </div>
      </div>
    </footer>
  );
}
