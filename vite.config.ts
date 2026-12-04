// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// TOMADA TOTAL fora da Lovable (ordem do Vítor, 04/12): build estático para o
// GitHub Pages (https://bonicripto.github.io/bonelli-arquitetura-ad228164/).
// Só ativa com PAGES_BUILD=1 — o build da Lovable NÃO define essa variável,
// então nada muda por lá: mesmo base "/", mesmo SSR Cloudflare de sempre.
const pagesBuild = process.env.PAGES_BUILD === "1";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Pages: prerenderiza as 7 rotas em HTML estático (o Nitro continua
    // gerando o bundle do servidor, mas o que é publicado é só o estático).
    ...(pagesBuild ? { prerender: { enabled: true } } : {}),
  },
  // Pages: o site vive em /bonelli-arquitetura-ad228164/ — sem isto os assets
  // saem como /assets/... e dão 404. O basepath do router deriva daqui.
  ...(pagesBuild ? { vite: { base: "/bonelli-arquitetura-ad228164/" } } : {}),
});
