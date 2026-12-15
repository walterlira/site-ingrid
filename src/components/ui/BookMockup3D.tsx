import { motion } from 'framer-motion';

interface BookMockup3DProps {
  variant: 'dark' | 'light';
  eyebrow?: string;
  coverLines: string[];
  coverAccentLine?: string;
  authorLabel: string;
  stickyCaption: string;
}

export function BookMockup3D({
  variant,
  eyebrow = 'E-BOOK',
  coverLines,
  coverAccentLine,
  authorLabel,
  stickyCaption,
}: BookMockup3DProps) {
  const isDark = variant === 'dark';

  return (
    <div className="book-perspective relative mx-auto flex w-fit items-center justify-center py-6">
      <motion.div
        whileHover={{ rotateY: isDark ? -6 : 6, rotateX: 1, y: -6 }}
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        className={`relative h-[340px] w-[242px] rounded-r-[6px] rounded-l-[3px] sm:h-[385px] sm:w-[274px] ${
          isDark
            ? 'book-3d-dark bg-gradient-to-br from-[#2b2016] via-[#1c140d] to-[#120d08]'
            : 'book-3d-light bg-gradient-to-br from-[#faf6ef] via-[#f2ebe0] to-[#e6ddd0]'
        }`}
      >
        {/* Book Spine Ridge */}
        <div
          aria-hidden="true"
          className={`absolute inset-y-0 left-0 w-4 rounded-l-[3px] ${
            isDark
              ? 'bg-gradient-to-r from-[#0c0805] via-[#342619] to-transparent opacity-85'
              : 'bg-gradient-to-r from-[#cbc0b0] via-[#f6f1e7] to-transparent opacity-90'
          }`}
        />

        {/* Subtle Inner Vertical Crease */}
        <div
          aria-hidden="true"
          className={`absolute inset-y-0 left-4 w-px ${
            isDark ? 'bg-[#d4b468]/15' : 'bg-[#7a6443]/15'
          }`}
        />

        {/* Right Page-Edge Thickness Illusion */}
        <div
          aria-hidden="true"
          className={`absolute top-1.5 -right-2 bottom-1.5 w-2 rounded-r-[2px] ${
            isDark
              ? 'bg-gradient-to-b from-[#d8ccb8] via-[#bfb29b] to-[#9b8d75]'
              : 'bg-gradient-to-b from-[#dfd6c8] via-[#c7bcb0] to-[#b5a998]'
          }`}
        />

        {/* Gold Inset Editorial Frame */}
        <div
          className={`absolute inset-4 left-7 flex flex-col justify-between border p-5 sm:inset-5 sm:left-8 sm:p-6 ${
            isDark ? 'border-[#c5a355]/50' : 'border-[#b89545]/60'
          }`}
        >
          <span
            className={`text-[9px] font-semibold tracking-[0.26em] uppercase ${
              isDark ? 'text-[#c9a85c]' : 'text-[#8c6e2f]'
            }`}
          >
            {eyebrow}
          </span>

          <div className="my-auto py-4">
            <p
              className={`font-serif-editorial text-[32px] leading-[1.06] font-bold tracking-tight sm:text-[36px] ${
                isDark ? 'text-[#f6f1e8]' : 'text-[#251d15]'
              }`}
            >
              {coverLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              {coverAccentLine && (
                <span
                  className={`block ${
                    isDark
                      ? 'font-medium italic text-[#d4b468]'
                      : 'font-bold text-[#a98638]'
                  }`}
                >
                  {coverAccentLine}
                </span>
              )}
            </p>
          </div>

          <span
            className={`text-[9px] font-semibold tracking-[0.26em] uppercase ${
              isDark ? 'text-[#d5cab9]/75' : 'text-[#5b4d3e]/80'
            }`}
          >
            {authorLabel}
          </span>
        </div>
      </motion.div>

      {/* Taped Sticky Caption Card overlapping the bottom corner */}
      <div
        className={`absolute bottom-2 z-10 max-w-[162px] rounded-[2px] px-4 py-3 text-[12px] leading-[1.35] font-medium shadow-[var(--shadow-note)] sm:max-w-[178px] sm:text-[12.5px] ${
          isDark
            ? '-right-3 rotate-[2.5deg] bg-[#f4ece9] text-[#281e16] sm:-right-8'
            : '-left-3 -rotate-[2.5deg] bg-[#efe3e1] text-[#281e16] sm:-left-8'
        }`}
      >
        <span
          aria-hidden="true"
          className="masking-tape pointer-events-none absolute -top-2.5 left-1/2 h-3.5 w-10 -translate-x-1/2 rotate-1 rounded-[1px]"
        />
        {stickyCaption}
      </div>
    </div>
  );
}
