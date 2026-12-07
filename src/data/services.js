export const EXPERTISE_ITEMS = [
  {
    number: '01',
    tag: 'VASTU ALIGNED',
    icon: 'SunMedium',
    title: 'Vastu Planning',
    description:
      'Scientific Vastu-compliant placement of kitchen, bedrooms, staircase, and septic tank for natural light and positive flow.',
    highlights: ['Kitchen & Bedroom Vastu', 'Staircase & Septic Tank', 'Natural Ventilation'],
  },
  {
    number: '02',
    tag: '2D / 3D VISUALIZATION',
    icon: 'Compass',
    title: 'Architectural & 3D Design',
    description:
      'Clean 2D floor plans and realistic 3D exterior elevations so you can preview your building before construction begins.',
    highlights: ['2D Floor Blueprints', 'Realistic 3D Elevation', 'Space Optimization'],
  },
  {
    number: '03',
    tag: 'ON-SITE QUALITY',
    icon: 'HardHat',
    title: 'Civil Engineering',
    description:
      'Dedicated on-site civil engineer inspections at every milestone—from soil & foundation to RCC roof slab casting.',
    highlights: ['Structural Layout', 'RCC & Steel Checks', 'Roof Slab Casting'],
  },
  {
    number: '04',
    tag: 'TURNKEY BUILD',
    icon: 'Building2',
    title: 'Turnkey Construction',
    description:
      'End-to-end homes, duplexes, commercial & hospital structures, remodeling, and building extensions with ISI materials.',
    highlights: ['Homes & Commercial', 'Hospital & Institutional', 'Remodeling & Extensions'],
  },
];

export const SERVICES_DATA = [
  {
    id: 'turnkey',
    number: '01',
    tag: 'MOST POPULAR',
    title: 'Full Material Contract',
    subtitle: 'Turnkey Complete',
    rate: '₹2,200 – ₹2,500',
    unit: 'sq. ft.',
    minRate: 2200,
    maxRate: 2500,
    featured: true,
    description:
      'Complete end-to-end execution from excavation to final handover with branded materials and zero hassle.',
    specs: [
      'Branded TMT Bars (ISI Mark) & ACC / Ultratech / Ambuja Cement',
      'First-Class Red Bricks & Complete Civil Structure',
      'Standard Branded Tiles, Plumbing & Electrical Fittings',
      'Asian Paints / Berger (Interior & Exterior Finishing)',
    ],
  },
  {
    id: 'labour',
    number: '02',
    tag: 'WITHOUT MATERIAL',
    title: 'Labour & Mistri Contract',
    subtitle: 'Labour + Supervision',
    rate: '₹350+',
    unit: 'sq. ft.',
    minRate: 350,
    maxRate: null,
    featured: false,
    description:
      'You supply the materials while our skilled rajmistri teams and civil engineers execute every structural stage.',
    specs: [
      'Skilled Rajmistri (Masons), Bar Benders, Shuttering Carpenters & Helpers',
      'Foundation Excavation, Shuttering & Roof Slab Casting',
      'Precision Brickwork (Judai) & Smooth Plastering',
      'Regular Civil Engineer Supervision & Strict Quality Control',
    ],
  },
  {
    id: 'planning',
    number: '03',
    tag: '2D / 3D & VASTU',
    title: '2D Plans, 3D Elevation & Vastu',
    subtitle: 'Architectural Blueprints',
    rate: '₹15 – ₹20',
    unit: 'sq. ft.',
    minRate: 15,
    maxRate: 20,
    featured: false,
    description:
      'Clean 2D layouts, realistic 3D exterior elevation previews, and Vastu-compliant plans before work begins.',
    specs: [
      'Custom 2D Floor Plans for Homes, Duplexes & Shops',
      'Realistic 3D Exterior Elevation & Spatial Visualization',
      'Vastu Placement (Kitchen, Bedrooms, Staircase & Septic Tank)',
      'Space-Optimized Structural & Column Grid Blueprints',
    ],
  },
];

export const WORK_PROCESS = [
  {
    step: '01',
    icon: 'PhoneCall',
    title: 'Consultation',
    description:
      'Site visit, plot measurement, understanding your family needs, budget, and Vastu preferences.',
  },
  {
    step: '02',
    icon: 'Compass',
    title: 'Vastu & 2D Plan',
    description:
      'Detailed 2D floor layout, room dimensions, and structural column grid aligned with Vastu.',
  },
  {
    step: '03',
    icon: 'Layers',
    title: '3D & Quotation',
    description:
      'Modern 3D elevation preview, branded material specifications, and transparent milestone billing.',
  },
  {
    step: '04',
    icon: 'HardHat',
    title: 'Site Execution',
    description:
      'Foundation to finishing by skilled mistri teams under dedicated civil engineer supervision.',
  },
  {
    step: '05',
    icon: 'KeyRound',
    title: 'Handover',
    description:
      'Thorough quality inspection, final account clarity, and guaranteed on-time key handover.',
  },
];
