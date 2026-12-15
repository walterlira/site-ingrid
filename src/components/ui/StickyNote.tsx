import { PointerIcon } from './PointerIcon';

interface StickyNoteProps {
  lines: string[];
  href: string;
  className?: string;
  rotationClass?: string;
}

export function StickyNote({
  lines,
  href,
  className = '',
  rotationClass = '',
}: StickyNoteProps) {
  return (
    <a
      href={href}
      className={`group relative flex min-h-[78px] min-w-[132px] flex-col justify-between rounded-[2px] bg-[var(--surface-note)] px-4 pt-3.5 pb-2.5 text-left text-[var(--text-dark)] shadow-[var(--shadow-note)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:bg-[#f6ecea] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-gold)] ${rotationClass} ${className}`}
    >
      {/* Translucent masking tape at top */}
      <span
        aria-hidden="true"
        className="masking-tape pointer-events-none absolute -top-2.5 left-1/2 h-4 w-11 -translate-x-1/2 -rotate-2 rounded-[1px]"
      />

      <span className="font-serif-editorial text-[14.5px] leading-[1.2] font-semibold text-[#2a2118]">
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </span>

      <span className="mt-2 flex justify-end text-[#5a4a3b] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <PointerIcon className="h-3.5 w-3.5" />
      </span>
    </a>
  );
}
