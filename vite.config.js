import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Change "memory-lane" to whatever your GitHub repo is named
  base: "/memory-lane/",
  assetsInclude: ["**/*.HEIC", "**/*.heic", "**/*.JPG"],
});
