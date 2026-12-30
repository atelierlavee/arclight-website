import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// The one place the site's address is set. Change it here once it's live
// under another name: links in the sitemap and link previews follow.
const SITE = "https://arclight-website-5y5.pages.dev";

export default defineConfig({
  site: SITE,
  integrations: [
    starlight({
      title: "Arc Light docs",
      description: "How to install and use Arc Light, the private, self-hosted organiser for an adult video collection.",
      disable404Route: true,
      favicon: "/icon-192.png",
      customCss: ["@fontsource-variable/inter", "./src/styles/docs.css"],
      components: {
        SiteTitle: "./src/components/docs/SiteTitle.astro",
        SocialIcons: "./src/components/docs/SiteLinks.astro",
        ThemeProvider: "./src/components/docs/AlwaysDark.astro",
        ThemeSelect: "./src/components/docs/Nothing.astro",
      },
      expressiveCode: { themes: ["github-dark-default"], styleOverrides: { borderRadius: "8px" } },
      head: [
        { tag: "meta", attrs: { property: "og:image", content: `${SITE}/og.png` } },
        { tag: "link", attrs: { rel: "apple-touch-icon", href: "/apple-touch-icon.png" } },
      ],
      sidebar: [
        { label: "Start", items: ["docs", "docs/install-docker", "docs/install-mac", "docs/first-steps", "docs/phone-and-tv"] },
        { label: "Using it", items: ["docs/inbox-and-sync", "docs/browsing", "docs/watching", "docs/discovering", "docs/privacy"] },
        { label: "Setup", items: ["docs/configuration", "docs/local-ai", "docs/backups", "docs/file-names"] },
        { label: "Reference", items: ["docs/shortcuts", "docs/questions"] },
      ],
    }),
  ],
});
