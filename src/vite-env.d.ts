/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_LINKEDIN_URL?: string;
  readonly VITE_HOTMART_NR01_URL?: string;
  readonly VITE_HOTMART_MENTE_URL?: string;
  readonly VITE_WHATSAPP_NUMBER?: string;
  readonly VITE_CONSULTANCY_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
