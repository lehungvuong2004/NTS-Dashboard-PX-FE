/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_MA_DON_VI: string;
  readonly VITE_TEN_DON_VI: string;
  readonly VITE_API_BASE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
