import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import viteTsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";

// Railway sandboxes run the dev server behind a proxy on a *.up.railway.app domain
const onRailway = Boolean(process.env.RAILWAY_ENVIRONMENT);

export default defineConfig({
  server: onRailway
    ? { host: true, allowedHosts: [".up.railway.app"] }
    : undefined,
  plugins: [
    viteTsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    tanstackStart(),
    nitro({ preset: "node-server" }),
    viteReact(),
  ],
});
