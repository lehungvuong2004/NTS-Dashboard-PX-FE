/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TEN_DON_VI: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
