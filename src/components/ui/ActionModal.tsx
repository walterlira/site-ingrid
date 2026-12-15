import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { ModalNoticePayload } from '@/services/ctaActions';
import { siteProfile } from '@/data/profile';
import { ActionButton } from './ActionButton';

interface ActionModalProps {
  notice: ModalNoticePayload | null;
  onClose: () => void;
}

export function ActionModal({ notice, onClose }: ActionModalProps) {
  useEffect(() => {
    if (!notice) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [notice, onClose]);

  return (
    <AnimatePresence>
      {notice && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="action-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#150f0a]/70 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-[var(--border-gold-subtle)] bg-[var(--bg-ivory-soft)] p-7 text-[var(--text-dark)] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar janela"
              className="absolute top-4 right-4 rounded-full p-2 text-[var(--text-dark-muted)] transition-colors hover:bg-[#251d15]/8 hover:text-[var(--text-dark)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-[10px] font-semibold tracking-[0.22em] text-[var(--accent-gold-dark)] uppercase">
              INGRID DIAS · ATUALIZAÇÃO
            </span>

            <h3
              id="action-modal-title"
              className="font-serif-editorial mt-2 text-2xl font-bold text-[var(--text-dark)]"
            >
              {notice.title}
            </h3>

            <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--text-dark-muted)]">
              {notice.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {notice.whatsappUrl ? (
                <ActionButton
                  href={notice.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="gold"
                >
                  Falar no WhatsApp
                </ActionButton>
              ) : (
                <ActionButton
                  href={siteProfile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="dark"
                >
                  Falar pelo LinkedIn
                </ActionButton>
              )}

              <ActionButton variant="outline" showPointer={false} onClick={onClose}>
                Voltar ao site
              </ActionButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
