//frontend/vite.config.js
import path from "path"
import { fileURLToPath } from "url"
import react from "@vitejs/plugin-react"
import { defineConfig, loadEnv } from "vite"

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
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(currentDirectory, "./src"),
      },
    },
  };
})
