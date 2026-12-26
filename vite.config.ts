import { copyFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

// GitHub Pages serves a file per URL. Copy the SPA shell to every routable
// page (so /about/ and /cv/ answer 200) and to 404.html for anything else.
const prerenderedRoutes = ["about", "cv"];

function spaShells(): Plugin {
  let outDir = "";
  return {
    name: "spa-shells",
    apply: "build",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const shell = join(outDir, "index.html");
      copyFileSync(shell, join(outDir, "404.html"));
      for (const route of prerenderedRoutes) {
        mkdirSync(join(outDir, route), { recursive: true });
        copyFileSync(shell, join(outDir, route, "index.html"));
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), spaShells()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
