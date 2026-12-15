export type ProductCategory = 'ebook' | 'consultancy';

export type CtaAction =
  | {
      mode: 'external_link';
      url: string;
      platformLabel?: string;
    }
  | {
      mode: 'whatsapp';
      phone: string;
      message: string;
    }
  | {
      mode: 'coming_soon';
      title: string;
      description: string;
      fallbackWhatsappMessage?: string;
    }
  | {
      /** Reservado para Fase 2: Carrinho de Compras e Checkout */
      mode: 'add_to_cart';
      productId: string;
    };

export interface ProductBase {
  id: string;
  slug: string;
  category: ProductCategory;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  /** Em centavos — reservado para exibir/calcular na Fase 2 (sempre validado no backend) */
  priceInCents?: number;
  action: CtaAction;
}

export interface EbookProduct extends ProductBase {
  category: 'ebook';
  sectionId: string;
  theme: 'dark' | 'light';
  titlePlain: string;
  titleAccent: string;
  accentItalic?: boolean;
  coverLines: string[];
  coverAccentLine?: string;
  authorLabel: string;
  stickyCaption: string;
  watermark: string;
}

export interface ConsultancyService extends ProductBase {
  category: 'consultancy';
  sectionId: string;
  watermark: string;
}

/** Contrato pronto para o store de carrinho na Fase 2 */
export interface CartItem {
  productId: string;
  quantity: number;
}

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface HeroStickyCard {
  id: string;
  labelLines: string[];
  targetSectionId: string;
  positionClass: string;
  rotationClass: string;
}

export interface DmaicStep {
  letter: string;
  title: string;
  subtitle: string;
  offsetClass: string;
}

export interface SiteProfile {
  name: string;
  roleShort: string;
  roleFull: string;
  specialtyEyebrow: string;
  avatarSrc: string;
  avatarAlt: string;
  linkedinUrl: string;
  linkedinTags: string[];
  whatsappNumber: string;
  copyrightYear: number;
}
