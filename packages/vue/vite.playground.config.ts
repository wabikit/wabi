import tailwindcss from "@tailwindcss/vite"
import vue from "@vitejs/plugin-vue"
import { renderToString } from "@vue/server-renderer"
import { defineConfig, type Plugin } from "vite"

/** Server-renders hydration.html, to test SSR and hydration for real. */
const ssrPage: Plugin = {
  name: "wabi-ssr-page",
  transformIndexHtml: {
    order: "pre",
    async handler(html, { path, originalUrl, server }) {
      if (path !== "/hydration.html" || !server) return html
      const { createPage } = await server.ssrLoadModule("/hydration-page.ts")
      return html.replace("<!--ssr-->", await renderToString(createPage(new URL(originalUrl ?? path, "http://localhost").search)))
    },
  },
}

export default defineConfig({
  root: "playground",
  plugins: [vue(), tailwindcss(), ssrPage],
  server: { port: 5188, strictPort: true },
})
