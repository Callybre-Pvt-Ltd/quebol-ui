/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string
  readonly VITE_SUPABASE_ANON_KEY?: string
  readonly VITE_CLERK_PUBLISHABLE_KEY?: string
  readonly VITE_API_PROXY_TARGET?: string
  readonly VITE_API_ORIGIN?: string
  readonly VITE_APP_ORIGIN?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

/** Injected at build time — the commit this bundle was built from. */
declare const __BUILD_ID__: string
