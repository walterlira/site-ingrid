import type { CtaAction } from '@/types/catalog';

export interface ModalNoticePayload {
  title: string;
  description: string;
  whatsappUrl?: string;
}

export function buildWhatsappUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function openExternalSafely(url: string): void {
  window.open(url, '_blank', 'noopener,noreferrer');
}

/**
 * Ponto único de execução de CTAs.
 * Fase 1: abre Hotmart / WhatsApp / LinkedIn ou exibe modal informativo.
 * Fase 2: ao trocar `mode` para `'add_to_cart'`, aciona o store de carrinho.
 */
export function executeCtaAction(
  action: CtaAction,
  options: {
    onOpenModal: (payload: ModalNoticePayload) => void;
    whatsappNumber?: string;
  },
): void {
  switch (action.mode) {
    case 'external_link':
      openExternalSafely(action.url);
      return;

    case 'whatsapp':
      openExternalSafely(buildWhatsappUrl(action.phone, action.message));
      return;

    case 'coming_soon': {
      const whatsappUrl =
        options.whatsappNumber && action.fallbackWhatsappMessage
          ? buildWhatsappUrl(options.whatsappNumber, action.fallbackWhatsappMessage)
          : undefined;

      options.onOpenModal({
        title: action.title,
        description: action.description,
        whatsappUrl,
      });
      return;
    }

    case 'add_to_cart':
      // Gancho reservado para Fase 2 (CartContext / Zustand + Checkout API)
      options.onOpenModal({
        title: 'Carrinho em implantação',
        description: 'O checkout integrado estará disponível na próxima etapa da plataforma.',
      });
      return;
  }
}
