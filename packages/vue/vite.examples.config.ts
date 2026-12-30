import { fileURLToPath } from "node:url"
import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vite"

const path = (relative: string) => fileURLToPath(new URL(relative, import.meta.url))

/** Bundles the documentation examples for the docs site, which serves them as static files. */
export default defineConfig({
  plugins: [vue()],
  resolve: { alias: { "@wabikit/vue": path("src/index.ts") } },
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  publicDir: false,
  build: {
    outDir: path("../../docs/public/vue-examples"),
    emptyOutDir: true,
    // The docs read it to announce every file of an example at once.
    manifest: "manifest.json",
    lib: { entry: path("examples/mount.ts"), formats: ["es"], fileName: "mount" },
    rollupOptions: { output: { chunkFileNames: "[name]-[hash].js" } },
  },
})
