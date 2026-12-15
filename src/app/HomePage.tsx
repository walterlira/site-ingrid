import { useCallback, useState } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ActionModal } from '@/components/ui/ActionModal';
import { ebookMenteGestor, ebookNr01 } from '@/data/catalog';
import { siteProfile } from '@/data/profile';
import { ConsultoriasSection } from '@/sections/ConsultoriasSection';
import { EbookSection } from '@/sections/EbookSection';
import { HeroSection } from '@/sections/HeroSection';
import { LinkedInSection } from '@/sections/LinkedInSection';
import { executeCtaAction, type ModalNoticePayload } from '@/services/ctaActions';
import type { CtaAction } from '@/types/catalog';

export function HomePage() {
  const [activeNotice, setActiveNotice] = useState<ModalNoticePayload | null>(null);

  const handleCtaAction = useCallback((action: CtaAction) => {
    executeCtaAction(action, {
      onOpenModal: setActiveNotice,
      whatsappNumber: siteProfile.whatsappNumber,
    });
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-ivory)] text-[var(--text-dark)]">
      <Navbar />

      <main>
        <HeroSection />
        <EbookSection ebook={ebookNr01} onTriggerAction={handleCtaAction} />
        <EbookSection ebook={ebookMenteGestor} onTriggerAction={handleCtaAction} />
        <LinkedInSection />
        <ConsultoriasSection onTriggerAction={handleCtaAction} />
      </main>

      <Footer />

      <ActionModal notice={activeNotice} onClose={() => setActiveNotice(null)} />
    </div>
  );
}
