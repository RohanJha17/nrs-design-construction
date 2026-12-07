# NRS Design & Construction

Modern, responsive architectural & civil engineering website for **NRS Design & Construction** — serving Madhubani, Darbhanga, Sitamarhi, and across the Mithilanchal region, Bihar.

**Founder & Proprietor:** Er. Ritik Santosh *(M.Tech in Construction Tech & Mgmt, B.Tech & Diploma in Civil Engineering)*

---

## Tech Stack

- **Framework:** React 19 + Vite 7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Notifications:** React Toastify
- **Contact Form:** Web3Forms API + Direct WhatsApp integration

---

## Project Structure

```text
src/
├── components/
│   ├── AnimatedCounter.jsx
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   ├── ScrollToTop.jsx
│   ├── SectionHeading.jsx
│   ├── ServiceMarquee.jsx
│   └── WhatsAppFloat.jsx
├── data/
│   ├── company.js        # Business info, social links, hero stats, about data
│   ├── portfolio.js      # Project showcase items, galleries & trusted brands
│   ├── services.js       # Specialties, pricing packages & work process steps
│   ├── testimonials.js   # Client feedback reviews
│   └── siteData.js       # Barrel re-export
├── sections/
│   ├── Hero.jsx          # 3-image auto-crossfade hero slideshow
│   ├── About.jsx         # Founder profile, vision/mission & stats
│   ├── Specialties.jsx   # Core civil & Vastu capabilities
│   ├── Pricing.jsx       # Packages + interactive cost estimator
│   ├── Portfolio.jsx     # Filterable showcase + project details modal
│   ├── WorkProcess.jsx   # 5-step execution workflow
│   ├── Testimonials.jsx  # Auto-scrolling client feedback marquee
│   └── Contact.jsx       # Enquiry form (Web3Forms) + Google Maps
└── utils/
    └── smoothScroll.js   # Cross-device smooth anchor scrolling
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## Configuration

Update business details, social links, phone/WhatsApp numbers, or the Web3Forms key in [`src/data/company.js`](src/data/company.js).
