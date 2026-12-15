import { motion } from 'framer-motion';
import { heroStickyCards, siteProfile } from '@/data/profile';
import { ActionButton } from '@/components/ui/ActionButton';
import { StickyNote } from '@/components/ui/StickyNote';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="surface-hero relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[var(--accent-gold-dark)] uppercase">
            {siteProfile.specialtyEyebrow}
          </p>

          <h1 className="font-serif-editorial mt-5 text-[42px] leading-[1.03] font-bold tracking-[-0.015em] text-[var(--text-dark)] sm:text-[54px] lg:text-[60px]">
            <span className="block">BEM-VINDOS</span>
            <span className="block">AO MEU</span>
            <span className="block">MUNDO</span>
            <span className="block text-[var(--accent-gold)]">DA GESTÃO</span>
          </h1>

          <p className="mt-6 max-w-lg text-[16px] leading-[1.7] text-[var(--text-dark-muted)] sm:text-[16.5px]">
            Olá, sou <strong className="font-semibold text-[var(--text-dark)]">Ingrid Dias</strong>.
            Ajudo sua empresa a dominar a gestão na prática, otimizando rotinas e eliminando
            gargalos para alcançar o crescimento sustentável.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <ActionButton href="#consultorias" variant="gold">
              Conhecer as consultorias
            </ActionButton>
            <ActionButton href="#ebook-nr01" variant="outline" showPointer={false}>
              Ver os e-books
            </ActionButton>
          </div>
        </motion.div>

        {/* Right Column: Circular Portrait + Interactive Sticky Notes */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center lg:col-span-6"
        >
          {/* Desktop / Tablet Orbital Composition */}
          <div className="relative mx-auto flex h-[300px] w-[300px] items-center justify-center sm:h-[400px] sm:w-[440px]">
            {/* Ambient Soft Halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-10 rounded-full bg-[radial-gradient(circle,rgba(196,162,84,0.24)_0%,rgba(236,230,220,0)_72%)]"
            />

            {/* Central Framed Portrait */}
            <div className="relative z-10 h-[238px] w-[238px] rounded-full border-2 border-[var(--accent-gold)]/75 bg-[#f7f2ea] p-2.5 shadow-[0_24px_56px_-18px_rgba(32,23,13,0.34)] sm:h-[282px] sm:w-[282px]">
              <div className="h-full w-full overflow-hidden rounded-full border border-[#ffffff]/80">
                <img
                  src={siteProfile.avatarSrc}
                  alt={siteProfile.avatarAlt}
                  width={282}
                  height={282}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* 4 Tilted Sticky Notes (visible in orbital layout from sm upwards) */}
            <div className="hidden sm:block">
              {heroStickyCards.map((card, index) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.22 + index * 0.08 }}
                  className={`absolute z-20 ${card.positionClass}`}
                >
                  <StickyNote
                    lines={card.labelLines}
                    href={`#${card.targetSectionId}`}
                    rotationClass={card.rotationClass}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Clean 2x2 Grid of Sticky Notes for Small Mobile Screens */}
          <div className="mt-6 grid w-full max-w-sm grid-cols-2 gap-4 sm:hidden">
            {heroStickyCards.map((card) => (
              <StickyNote
                key={card.id}
                lines={card.labelLines}
                href={`#${card.targetSectionId}`}
                className="min-w-0"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
