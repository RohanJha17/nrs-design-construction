export default function SectionHeading({
  number,
  eyebrow,
  titleTop,
  titleBold,
  titleItalic,
  breakLine = false,
  subtitle,
  dark = false,
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
      <div>
        {eyebrow && (
          <span
            className={`font-mono inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-medium uppercase tracking-[0.14em] border mb-4 ${dark
              ? 'bg-surface/5 border-surface/15 text-surface/80'
              : 'bg-primary/5 border-primary/15 text-secondary'
              }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            {number ? `${number} — ${eyebrow}` : eyebrow}
          </span>
        )}

        <h2
          className={`font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight leading-[1.08] ${dark ? 'text-surface' : 'text-primary'
            }`}
        >
          {titleTop && (
            <>
              {titleTop}
              <br />
            </>
          )}
          {titleBold}
          {breakLine ? <br /> : ' '}
          {titleItalic && (
            <span className="font-serif italic font-normal normal-case text-accent text-4xl sm:text-5xl lg:text-[3.35rem]">
              {titleItalic}
            </span>
          )}
        </h2>
      </div>

      {subtitle && (
        <p
          className={`text-xs sm:text-sm max-w-sm leading-relaxed md:text-right ${dark ? 'text-surface/65' : 'text-secondary/75'
            }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
