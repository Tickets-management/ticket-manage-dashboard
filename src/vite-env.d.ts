/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL de l'API Tickets Manage, sans / final */
  readonly VITE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
