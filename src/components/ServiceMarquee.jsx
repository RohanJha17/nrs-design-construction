const MARQUEE_ITEMS = [
  'ARCHITECTURAL DESIGN',
  'TURNKEY CONSTRUCTION',
  'CIVIL ENGINEERING',
  'VASTU PLANNING',
  '2D & 3D ELEVATION',
  'LABOUR CONTRACTING',
  'ROOF SLAB CASTING',
  'REMODELING & EXTENSIONS',
];

export default function ServiceMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Core Services"
      className="w-full overflow-hidden bg-primary border-y border-surface/10 py-3.5 select-none"
    >
      <div className="animate-marquee items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-surface/75 px-6 sm:px-8 whitespace-nowrap">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 shadow-[0_0_8px_rgba(198,161,91,0.7)]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
