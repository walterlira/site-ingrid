import { motion } from 'framer-motion';
import type { CtaAction, EbookProduct } from '@/types/catalog';
import { ActionButton } from '@/components/ui/ActionButton';
import { BookMockup3D } from '@/components/ui/BookMockup3D';
import { DiamondList } from '@/components/ui/DiamondList';
import { Watermark } from '@/components/ui/Watermark';

interface EbookSectionProps {
  ebook: EbookProduct;
  onTriggerAction: (action: CtaAction) => void;
}

export function EbookSection({ ebook, onTriggerAction }: EbookSectionProps) {
  const isDark = ebook.theme === 'dark';

  return (
    <section
      id={ebook.sectionId}
      className={`relative overflow-hidden py-20 sm:py-24 lg:py-28 ${
        isDark ? 'surface-espresso text-[var(--text-light)]' : 'surface-ivory-soft text-[var(--text-dark)]'
      }`}
    >
      <Watermark
        text={ebook.watermark}
        tone={isDark ? 'dark' : 'light'}
        className="text-[120px] sm:text-[180px] lg:text-[220px]"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`lg:col-span-6 ${isDark ? 'lg:order-1' : 'lg:order-2'}`}
        >
          <p
            className={`text-[11px] font-semibold tracking-[0.26em] uppercase ${
              isDark ? 'text-[var(--accent-gold-bright)]/85' : 'text-[var(--accent-gold-dark)]'
            }`}
          >
            {ebook.eyebrow}
          </p>

          <h2 className="font-serif-editorial mt-3 text-[36px] leading-[1.1] font-bold tracking-tight sm:text-[44px] lg:text-[48px]">
            {isDark ? (
              <>
                <span className="text-[var(--text-light)]">{ebook.titlePlain} </span>
                <span
                  className={`text-[var(--accent-gold-bright)] ${
                    ebook.accentItalic ? 'font-medium italic' : ''
                  }`}
                >
                  {ebook.titleAccent}
                </span>
              </>
            ) : (
              <>
                <span className="block text-[var(--text-dark)]">{ebook.titlePlain}</span>
                <span className="block text-[var(--accent-gold)]">{ebook.titleAccent}</span>
              </>
            )}
          </h2>

          <p
            className={`mt-5 max-w-lg text-[16px] leading-[1.7] ${
              isDark ? 'text-[var(--text-light-muted)]' : 'text-[var(--text-dark-muted)]'
            }`}
          >
            {ebook.description}
          </p>

          <div className="mt-7">
            <DiamondList items={ebook.highlights} tone={isDark ? 'dark' : 'light'} />
          </div>

          <div className="mt-9">
            <ActionButton variant="gold" onClick={() => onTriggerAction(ebook.action)}>
              {ebook.ctaLabel}
            </ActionButton>
          </div>
        </motion.div>

        {/* 3D Book Mockup Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className={`lg:col-span-6 ${isDark ? 'lg:order-2' : 'lg:order-1'}`}
        >
          <BookMockup3D
            variant={ebook.theme}
            eyebrow={ebook.eyebrow}
            coverLines={ebook.coverLines}
            coverAccentLine={ebook.coverAccentLine}
            authorLabel={ebook.authorLabel}
            stickyCaption={ebook.stickyCaption}
          />
        </motion.div>
      </div>
    </section>
  );
}
