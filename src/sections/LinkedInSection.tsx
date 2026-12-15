import { motion } from 'framer-motion';
import { siteProfile } from '@/data/profile';
import { ActionButton } from '@/components/ui/ActionButton';
import { Watermark } from '@/components/ui/Watermark';

export function LinkedInSection() {
  return (
    <section
      id="linkedin"
      className="surface-gold-linkedin relative overflow-hidden py-20 text-[var(--text-dark)] sm:py-24 lg:py-28"
    >
      <Watermark
        text="in"
        tone="gold"
        className="text-[140px] sm:text-[200px] lg:text-[240px]"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#4a3714] uppercase">
            LINKEDIN
          </p>

          <h2 className="font-serif-editorial mt-3 text-[40px] leading-[1.06] font-bold tracking-tight sm:text-[48px] lg:text-[52px]">
            <span className="block text-[#241b11]">Vamos nos</span>
            <span className="block font-medium italic text-[#faf5eb]">conectar</span>
          </h2>

          <p className="mt-5 max-w-md text-[16px] leading-[1.7] text-[#322614]">
            Conteúdo sobre gestão hospitalar, Lean Six Sigma e melhoria de processos. Me acompanhe e
            troque ideias comigo.
          </p>

          <div className="mt-8">
            <ActionButton
              href={siteProfile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="dark"
            >
              Abrir meu LinkedIn
            </ActionButton>
          </div>
        </motion.div>

        {/* Right Floating Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-6 lg:justify-end"
        >
          <motion.article
            whileHover={{ rotate: 0, y: -5 }}
            transition={{ type: 'spring', stiffness: 240, damping: 22 }}
            className="w-full max-w-[380px] rotate-[1.8deg] overflow-hidden rounded-2xl border border-[#ffffff]/60 bg-[var(--surface-card)] shadow-[var(--shadow-card)]"
          >
            {/* Card Metallic Gold Header Banner */}
            <div
              aria-hidden="true"
              className="h-24 bg-gradient-to-r from-[#dfca8c] via-[#c7a554] to-[#b28d3b]"
            />

            <div className="px-6 pb-6">
              {/* Overlapping Avatar */}
              <div className="-mt-11 h-20 w-20 overflow-hidden rounded-full border-4 border-[var(--surface-card)] bg-[#231910] shadow-md">
                <img
                  src={siteProfile.avatarSrc}
                  alt={siteProfile.name}
                  width={80}
                  height={80}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <h3 className="font-serif-editorial mt-3.5 text-[22px] font-bold text-[#221911]">
                {siteProfile.name}
              </h3>

              <p className="mt-1 text-[13px] leading-relaxed text-[#5e5144]">
                {siteProfile.roleFull}
              </p>

              {/* Specialty Pills */}
              <div className="mt-4 flex flex-wrap gap-2">
                {siteProfile.linkedinTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#251d15]/20 bg-[#f4efe7] px-3 py-1 text-[11px] font-medium text-[#3b2f23]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5">
                <a
                  href={siteProfile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#241b12] px-5 py-2 text-[12px] font-semibold text-[#f6f1e8] transition-colors hover:bg-[#3a2c1d] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#241b12]"
                >
                  Conectar
                </a>
              </div>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
