import { cloudflare } from "@cloudflare/vite-plugin"
import { reactRouter } from "@react-router/dev/vite"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

const awsPureJsXmlParser = {
  name: "aws-xml-parser-pure-js",
  resolveId(source: string, importer?: string) {
    if (
      source === "./xml-parser" &&
      importer &&
      /@aws-sdk[/\\]xml-builder[/\\]dist-es[/\\]index\.js$/.test(importer)
    ) {
      return importer.replace(/index\.js$/, "xml-parser.js")
    }
  },
}

export default defineConfig({
  plugins: [
    { ...awsPureJsXmlParser, enforce: "pre" },
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    tailwindcss(),
    reactRouter(),
  ],
  environments: {
    ssr: {
      resolve: {
        mainFields: ["browser", "module", "jsnext:main", "jsnext"],
      },
      optimizeDeps: {
        rolldownOptions: {
          plugins: [awsPureJsXmlParser],
          resolve: {
            aliasFields: [["browser"]],
          },
        },
      },
    },
  },
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    minify: true,
  },
})
