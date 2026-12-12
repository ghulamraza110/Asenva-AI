import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), tailwindcss()],
    server: {
      // Local development: forward /api and /evidence to the Python app so no CORS setup is needed.
      // Set VITE_API_URL=/ in .env.local to use it.
      proxy: Object.fromEntries(
        ["/api", "/evidence"].map((path) => [path, env.DEV_API_TARGET || "http://127.0.0.1:8000"]),
      ),
    },
  };
});
