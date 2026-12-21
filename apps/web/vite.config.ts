import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";
import { VitePWA } from "vite-plugin-pwa";

const IMAGES_ORIGIN = "https://cdn.brawlify.com";
const DAY_IN_SECONDS = 60 * 60 * 24;

/** Gera o _headers que o Cloudflare Pages lê, com os mesmos endereços que o app usa */
function securityHeaders(env: Record<string, string>): Plugin {
  const origin = (name: string) => {
    const value = env[name];
    if (!value) throw new Error(`Variável ${name} não definida: o build precisa dela`);
    return new URL(value).origin;
  };
  return {
    name: "security-headers",
    apply: "build",
    generateBundle() {
      const csp = [
        "default-src 'self'",
        "script-src 'self'",
        // Gráficos e notificações usam estilo inline, que não executa código
        "style-src 'self' 'unsafe-inline'",
        `img-src 'self' data: ${IMAGES_ORIGIN}`,
        // O service worker baixa as imagens com fetch, por isso elas também entram aqui
        `connect-src 'self' ${origin("VITE_SUPABASE_URL")} ${origin("VITE_API_URL")} ${IMAGES_ORIGIN}`,
        // O Vite embute as fontes pequenas no CSS
        "font-src 'self' data:",
        "worker-src 'self'",
        "manifest-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'none'",
      ].join("; ");
      this.emitFile({
        type: "asset",
        fileName: "_headers",
        source: [
          "/*",
          `  Content-Security-Policy: ${csp}`,
          "  X-Content-Type-Options: nosniff",
          "  Referrer-Policy: strict-origin-when-cross-origin",
          "  Permissions-Policy: camera=(), microphone=(), geolocation=()",
          "",
        ].join("\n"),
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    securityHeaders(loadEnv(mode, import.meta.dirname, "VITE_")),
    VitePWA({
      // Quem atualiza é o usuário, pelo aviso na tela: recarregar sozinho apagaria um draft em andamento
      registerType: "prompt",
      injectRegister: false,
      manifest: {
        id: "/",
        name: "Brawl Ranked",
        short_name: "Brawl Ranked",
        description: "Suas ranqueadas por mapa e brawler, com sugestões para o draft",
        lang: "pt-BR",
        start_url: "/",
        display: "standalone",
        background_color: "#0f5be0",
        theme_color: "#062259",
        icons: [
          { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
          {
            src: "/icon-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,woff2}"],
        navigateFallback: "/index.html",
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.origin === "https://cdn.brawlify.com",
            handler: "CacheFirst",
            options: {
              cacheName: "brawl-images",
              expiration: {
                maxEntries: 600,
                maxAgeSeconds: 30 * DAY_IN_SECONDS,
                purgeOnQuotaError: true,
              },
              cacheableResponse: { statuses: [200] },
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "./src") },
  },
}));
