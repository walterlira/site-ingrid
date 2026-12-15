import type { ConsultancyService, CtaAction, EbookProduct } from '@/types/catalog';
import { siteProfile } from './profile';

const env = import.meta.env;

function resolveEbookAction(
  hotmartUrl: string | undefined,
  ebookTitle: string,
): CtaAction {
  const cleanUrl = hotmartUrl?.trim();
  if (cleanUrl) {
    return {
      mode: 'external_link',
      url: cleanUrl,
      platformLabel: 'Hotmart',
    };
  }

  return {
    mode: 'coming_soon',
    title: ebookTitle,
    description:
      'O link de aquisição direta deste e-book está sendo finalizado. Em breve ele estará disponível aqui com acesso imediato.',
    fallbackWhatsappMessage: `Olá, Ingrid! Tenho interesse no e-book "${ebookTitle}". Pode me enviar mais detalhes?`,
  };
}

function resolveConsultancyAction(): CtaAction {
  const customUrl = env.VITE_CONSULTANCY_URL?.trim();
  if (customUrl) {
    return {
      mode: 'external_link',
      url: customUrl,
      platformLabel: 'Agenda',
    };
  }

  if (siteProfile.whatsappNumber) {
    return {
      mode: 'whatsapp',
      phone: siteProfile.whatsappNumber,
      message:
        'Olá, Ingrid! Gostaria de agendar uma conversa sobre Consultoria em Gestão e Lean Six Sigma para minha empresa.',
    };
  }

  return {
    mode: 'coming_soon',
    title: 'Consultoria em Gestão & Lean Six Sigma',
    description:
      'Para agendar um diagnóstico de processos e conversar sobre a rotina da sua equipe, conecte-se pelo LinkedIn ou configure o WhatsApp comercial em .env.local.',
  };
}

export const ebookNr01: EbookProduct = {
  id: 'ebook-nr-01-na-pratica',
  slug: 'nr-01-na-pratica',
  category: 'ebook',
  sectionId: 'ebook-nr01',
  theme: 'dark',
  eyebrow: 'E-BOOK',
  title: 'NR 01 na Prática',
  titlePlain: 'NR 01',
  titleAccent: 'na Prática',
  accentItalic: true,
  description:
    'Um guia direto sobre riscos psicossociais e saúde mental no trabalho, para você aplicar na rotina da sua equipe.',
  highlights: [
    'O que a NR 01 pede sobre riscos psicossociais',
    'Como reconhecer sinais de sobrecarga no dia a dia',
    'Primeiros passos para colocar em prática',
  ],
  ctaLabel: 'Quero o e-book',
  coverLines: ['NR 01', 'na'],
  coverAccentLine: 'Prática',
  authorLabel: 'INGRID DIAS',
  stickyCaption: 'Riscos psicossociais e saúde mental no trabalho',
  watermark: 'NR1',
  action: resolveEbookAction(env.VITE_HOTMART_NR01_URL, 'NR 01 na Prática'),
};

export const ebookMenteGestor: EbookProduct = {
  id: 'ebook-mente-de-um-gestor',
  slug: 'mente-de-um-gestor',
  category: 'ebook',
  sectionId: 'ebook-mente',
  theme: 'light',
  eyebrow: 'E-BOOK',
  title: 'Mente de um Gestor',
  titlePlain: 'Mente de',
  titleAccent: 'um Gestor',
  accentItalic: false,
  description:
    'Como pensa quem lidera de verdade: decisões, rotina e visão de processo, com a experiência de quem vive a gestão por dentro.',
  highlights: [
    'Decidir com dados e com calma',
    'Organizar a rotina e liberar o time',
    'Enxergar o gargalo antes que ele pare a operação',
  ],
  ctaLabel: 'Quero ler',
  coverLines: ['Mente', 'de um'],
  coverAccentLine: 'Gestor',
  authorLabel: 'INGRID DIAS',
  stickyCaption: 'Gestão vista por dentro',
  watermark: 'Mente',
  action: resolveEbookAction(env.VITE_HOTMART_MENTE_URL, 'Mente de um Gestor'),
};

export const consultancyService: ConsultancyService = {
  id: 'consultoria-lean-six-sigma',
  slug: 'consultoria-gestao-lean-six-sigma',
  category: 'consultancy',
  sectionId: 'consultorias',
  eyebrow: 'CONSULTORIAS',
  title: 'Gestão na prática, dentro da sua empresa',
  description:
    'Ajudo equipes a otimizar rotinas, eliminar gargalos e crescer de forma sustentável, com o método do Lean Six Sigma.',
  highlights: [
    'Diagnóstico de processos e rotinas',
    'Melhoria contínua com Lean Six Sigma',
    'Indicadores e acompanhamento para a liderança',
  ],
  ctaLabel: 'Agendar uma conversa',
  watermark: '6σ',
  action: resolveConsultancyAction(),
};

/** Catálogo unificado — na Fase 2 será sincronizado com o backend/carrinho */
export const catalogItems = [ebookNr01, ebookMenteGestor, consultancyService] as const;
