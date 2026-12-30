import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vitest/config"

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: { entry: "src/index.ts", formats: ["es"], fileName: "index" },
    rollupOptions: { external: ["vue", /^@zag-js\//, "@internationalized/date", "tailwind-merge"] },
  },
  test: { include: ["test/**/*.test.ts"] },
})
