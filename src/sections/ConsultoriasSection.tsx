import { motion } from 'framer-motion';
import { consultancyService } from '@/data/catalog';
import { dmaicSteps } from '@/data/dmaic';
import type { CtaAction } from '@/types/catalog';
import { ActionButton } from '@/components/ui/ActionButton';
import { DiamondList } from '@/components/ui/DiamondList';
import { Watermark } from '@/components/ui/Watermark';

interface ConsultoriasSectionProps {
  onTriggerAction: (action: CtaAction) => void;
}

export function ConsultoriasSection({ onTriggerAction }: ConsultoriasSectionProps) {
  return (
    <section
      id={consultancyService.sectionId}
      className="surface-espresso-left relative overflow-hidden py-20 text-[var(--text-light)] sm:py-24 lg:py-28"
    >
      <Watermark
        text={consultancyService.watermark}
        tone="dark"
        className="text-[128px] sm:text-[185px] lg:text-[220px]"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Cascading DMAIC Cards */}
        <div className="lg:col-span-6">
          <ol className="mx-auto max-w-[430px] space-y-3" aria-label="Etapas do método DMAIC">
            {dmaicSteps.map((step, index) => (
              <motion.li
                key={step.letter}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className={step.offsetClass}
              >
                <div className="group flex items-center gap-4 rounded-[4px] border border-[#e7dac5]/60 bg-[#f4ece6] px-5 py-3.5 text-[#251d15] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.62)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-gold)] hover:bg-[#faf5f0]">
                  <span className="font-serif-editorial flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] bg-[#ebe0d2] text-[22px] font-bold text-[#9d7c30] transition-colors group-hover:bg-[var(--accent-gold)] group-hover:text-[#1e1711]">
                    {step.letter}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14.5px] leading-snug font-bold text-[#251d15]">
                      {step.title}
                    </p>
                    <p className="text-[12.5px] leading-snug text-[#635547]">{step.subtitle}</p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Right Column: Consultancy Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[var(--accent-gold-bright)]/85 uppercase">
            {consultancyService.eyebrow}
          </p>

          <h2 className="font-serif-editorial mt-3 text-[36px] leading-[1.1] font-bold tracking-tight text-[var(--text-light)] sm:text-[44px] lg:text-[48px]">
            Gestão{' '}
            <span className="font-medium italic text-[var(--accent-gold-bright)]">na prática,</span>{' '}
            dentro da sua empresa
          </h2>

          <p className="mt-5 max-w-lg text-[16px] leading-[1.7] text-[var(--text-light-muted)]">
            {consultancyService.description}
          </p>

          <div className="mt-7">
            <DiamondList items={consultancyService.highlights} tone="dark" />
          </div>

          <div className="mt-9">
            <ActionButton
              variant="gold"
              onClick={() => onTriggerAction(consultancyService.action)}
            >
              {consultancyService.ctaLabel}
            </ActionButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
