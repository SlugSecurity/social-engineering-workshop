// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

import { defineConfig } from "@lovable.dev/vite-tanstack-config";

import { normalizeAnswer, type Workshop } from "./src/lib/workshop";

// The workshop's security questions live in workshop.config.json. Only fingerprints of
// the answers go into the site, so nobody can read the answers out of the page code.
type WorkshopConfig = {
  showWhichAnswersAreWrong?: boolean;
  questions: { question: string; answers: string[] }[];
};
const workshopConfig = JSON.parse(
  readFileSync(new URL("./workshop.config.json", import.meta.url), "utf8"),
) as WorkshopConfig;
const workshop: Workshop = {
  showWhichAnswersAreWrong: workshopConfig.showWhichAnswersAreWrong ?? true,
  questions: workshopConfig.questions.map((q) => ({
    question: q.question,
    answerHashes: q.answers.map((a) =>
      createHash("sha256").update(normalizeAnswer(a)).digest("hex"),
    ),
  })),
};

// Keep in step with the slugs in src/lib/content.ts.
const postSlugs = ["fog-walk", "finals-survival", "why-a-slug", "rainy-season"];

// GitHub Pages serves the site under the repository name; the workflow sets SITE_BASE.
// Unset (Lovable preview, local dev) the site sits at the root.
const base = process.env["SITE_BASE"] ?? "/";

export default defineConfig({
  vite: { base, define: { __WORKSHOP__: JSON.stringify(workshop) } },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Every page is listed so the build writes plain HTML files that any static host
    // (GitHub Pages included) can serve. Add a line here for each new page or post.
    pages: [
      { path: "/" },
      { path: "/blog" },
      { path: "/about" },
      { path: "/spots" },
      { path: "/login" },
      { path: "/recover" },
      { path: "/congrats" },
      ...postSlugs.map((slug) => ({ path: `/blog/${slug}` })),
    ],
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
  },
});
