import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const isGitHubActions =
  typeof process !== "undefined" && Boolean(process.env.GITHUB_ACTIONS);

export default defineConfig({
  plugins: [react()],
  base: isGitHubActions ? "/ds881-curriculo-GRR20243095/" : "/",
  server: {
    host: "0.0.0.0",
    port: 8080
  },
  preview: {
    host: "0.0.0.0",
    port: 8080
  }
});
