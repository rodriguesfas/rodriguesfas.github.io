import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

export default defineConfig({
  site: "https://rodriguesfas.github.io",
  base: "/",
  publicDir: "./static",
  output: "static",
  trailingSlash: "ignore",
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes("/pesquisa/") && !page.includes("/404"),
      i18n: {
        defaultLocale: "pt-BR",
        locales: {
          "pt-BR": "pt-BR",
          en: "en-US",
        },
      },
    }),
  ],
  i18n: {
    defaultLocale: "pt-BR",
    locales: ["pt-BR", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark-dimmed",
      },
      wrap: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        ignored: [
          "**/phd/**",
          "**/.venv/**",
          "**/static/disciplinas-slides/**",
          "**/build/**",
          "**/dist/**",
          "**/.make/**",
          "**/test-results/**",
          "**/playwright-report/**",
        ],
      },
    },
  },
});
