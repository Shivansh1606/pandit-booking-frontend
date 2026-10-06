import path from "path"
import { fileURLToPath } from "url"
import react from "@vitejs/plugin-react"
import { defineConfig, loadEnv } from "vite"
import { VitePWA } from "vite-plugin-pwa"

const currentDirectory = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig(({ mode }) => {
  const environment = loadEnv(mode, currentDirectory, "VITE_");
  const apiUrl = process.env.VITE_API_BASE_URL || environment.VITE_API_BASE_URL;
  if (mode === "production" && apiUrl && !/^https:\/\//.test(apiUrl) && !/^\/(?!\/)/.test(apiUrl)) {
    throw new Error("Production VITE_API_BASE_URL must use HTTPS or a same-origin /api path.");
  }
  return {
    css: {
      preprocessorOptions: {
        tailwindcss: {
          config: "./tailwind.config.js",
        },
      },
    },
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['images/hawanKarao-rb2.png'],
        manifest: {
          name: 'Hawan Karao',
          short_name: 'Hawan Karao',
          description: 'Book Verified Pandit Ji Online',
          theme_color: '#f97316',
          background_color: '#ffffff',
          display: 'standalone',
          icons: [
            {
              src: '/images/hawanKarao-rb2.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any maskable'
            },
            {
              src: '/images/hawanKarao-rb2.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any maskable'
            }
          ]
        }
      })
    ],
    resolve: {
      alias: {
        "@": path.resolve(currentDirectory, "./src"),
      },
    },
  };
})
