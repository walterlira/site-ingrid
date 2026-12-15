import ingridPlaceholder from '@/assets/images/ingrid.jpeg';
import type { HeroStickyCard, NavItem, SiteProfile } from '@/types/catalog';

const env = import.meta.env;

/**
 * Para atualizar com a foto real da Ingrid Dias:
 * 1. Salve a foto (ex.: `ingrid-dias.webp` ou `ingrid-dias.jpg`) em `src/assets/images/`.
 * 2. Troque o import acima para apontar para a foto real.
 */
export const siteProfile: SiteProfile = {
  name: 'Ingrid Dias',
  roleShort: 'Gestão Hospitalar · Master Black Belt',
  roleFull: 'Especialista em Gestão Hospitalar · Master Black Belt em Lean Six Sigma',
  specialtyEyebrow: 'ESPECIALISTA EM GESTÃO HOSPITALAR · MASTER BLACK BELT',
  avatarSrc: ingridPlaceholder,
  avatarAlt: 'Retrato de Ingrid Dias, Especialista em Gestão Hospitalar e Master Black Belt',
  linkedinUrl: env.VITE_LINKEDIN_URL?.trim() || 'https://www.linkedin.com/',
  linkedinTags: ['Gestão Hospitalar', 'Lean Six Sigma', 'Processos'],
  whatsappNumber: (env.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, ''),
  copyrightYear: 2026,
};

export const navItems: NavItem[] = [
  { label: 'EBOOK NR 1', href: '#ebook-nr01', sectionId: 'ebook-nr01' },
  { label: 'MENTE DE UM GESTOR', href: '#ebook-mente', sectionId: 'ebook-mente' },
  { label: 'LINKEDIN', href: '#linkedin', sectionId: 'linkedin' },
  { label: 'CONSULTORIAS', href: '#consultorias', sectionId: 'consultorias' },
];

export const heroStickyCards: HeroStickyCard[] = [
  {
    id: 'sticky-nr01',
    labelLines: ['Ebook', 'NR 1'],
    targetSectionId: 'ebook-nr01',
    positionClass: '-top-2 -left-4 lg:-left-10',
    rotationClass: '-rotate-[5deg]',
  },
  {
    id: 'sticky-mente',
    labelLines: ['Ebook', 'Mente de um', 'Gestor'],
    targetSectionId: 'ebook-mente',
    positionClass: 'top-2 -right-3 lg:-right-10',
    rotationClass: 'rotate-[4deg]',
  },
  {
    id: 'sticky-linkedin',
    labelLines: ['LinkedIn'],
    targetSectionId: 'linkedin',
    positionClass: 'bottom-1 -left-2 lg:-left-6',
    rotationClass: 'rotate-[3.5deg]',
  },
  {
    id: 'sticky-consultorias',
    labelLines: ['Consultorias'],
    targetSectionId: 'consultorias',
    positionClass: '-bottom-2 -right-2 lg:-right-6',
    rotationClass: '-rotate-[3.5deg]',
  },
];
