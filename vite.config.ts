// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig, type LovableViteTanstackOptions } from "@lovable.dev/vite-tanstack-config";

type NitroOptions = Exclude<NonNullable<LovableViteTanstackOptions["nitro"]>, boolean>;
type NitroOptionsWithAssetProxy = NitroOptions & {
  routeRules: Record<string, { proxy: string }>;
};

// On Vercel, images uploaded through Lovable (src/assets/*.asset.json → /__l5e/...)
// aren't in the build, so proxy them from the live Lovable-hosted site.
// Only applied on Vercel builds; Lovable's own builds are unchanged.
const vercelNitroSettings = {
  routeRules: {
    "/__l5e/**": { proxy: "https://midriftconcreteworks.com/__l5e/**" },
  },
} satisfies NitroOptionsWithAssetProxy;

const vercelNitro = process.env["VERCEL"]
  ? { nitro: vercelNitroSettings }
  : {};

const config = {
  ...vercelNitro,
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
};

// The wrapper forwards Nitro options at runtime but omits routeRules from its
// public type; keep the assertion at this integration boundary.
export default defineConfig(config as unknown as LovableViteTanstackOptions);
