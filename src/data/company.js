export const COMPANY_INFO = {
  name: 'NRS Design & Construction',
  tagline: 'Architects • Civil Engineers • Planners & Contractors',
  proprietor: 'Er. Ritik Santosh',
  role: 'Proprietor & Regd. Civil Engineer',
  qualifications: [
    'M.Tech (Const. Tech & Mgmt)',
    'B.Tech (Civil)',
    'Diploma (Civil)',
  ],
  location: 'Nagar Nigam, Madhubani, Bihar',
  serviceAreas: 'Madhubani, Darbhanga, Sitamarhi & Mithilanchal, Bihar',
  phone: '+91 82986 85562',
  whatsappNumber: '919122247557',
  email: 'nrsdesignconstruction@gmail.com',
  instagram: 'https://www.instagram.com/_nrs_construction_7324/',
  founderInstagram: 'https://www.instagram.com/er_ritik_jha_official/',
  facebook: 'https://www.facebook.com/share/1FG2DwosPy/?mibextid=wwXIfr',
  workingHours: 'Mon – Sat: 9:00 AM – 7:00 PM',
  web3formsKey: 'e1bfc487-978f-41f1-8484-33f46e262701',
  logo: '/images/logo.png',
  favicon: '/favicon.svg',
};

export function getWhatsAppUrl(
  message = 'Hi NRS Design & Construction, I want to discuss a project.'
) {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'NRS Home', href: '#home' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Specialties', href: '#specialties' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Portfolio', href: '#portfolio' },
];

export const HERO_STATS = [
  { value: '8+', label: 'Years Experience' },
  { value: '50+', label: 'Projects Completed' },
  { value: '100%', label: 'Client Satisfaction' },
];

export const ABOUT_DATA = {
  headline: 'Built on Honest Materials. Engineered for Peace of Mind.',
  storyParagraphs: [
    'Built at the intersection of architectural clarity and strict civil engineering, NRS Design & Construction creates residential and commercial spaces engineered for lasting value.',
    'From Vastu-aligned 2D floor plans and accurate 3D elevations to roof slab casting, full-material turnkey homes, and commercial complexes — our team delivers strong foundations and trusted construction quality across Madhubani, Darbhanga, Sitamarhi, and the Mithilanchal region.',
  ],
  vision:
    'To set the benchmark for transparent, structurally sound, and timeless architecture across Bihar.',
  mission:
    'Deliver every project on schedule with ISI-grade materials, stage-wise billing, and dedicated engineering supervision.',
  trustFactors: [
    'Regd. Civil Engineer Supervision',
    'Branded ISI Steel & Cement',
    'Transparent Stage-Wise Billing',
    'Guaranteed On-Time Handover',
  ],
  stats: [
    { label: 'Projects Delivered', value: '50+', icon: 'Award' },
    { label: 'Happy Clients', value: '45+', icon: 'Zap' },
    { label: 'Years Experience', value: '8+', icon: 'Compass' },
    { label: 'Core Specialists', value: '12+', icon: 'Users' },
  ],
};
