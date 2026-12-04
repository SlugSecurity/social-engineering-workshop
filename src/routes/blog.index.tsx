import { createFileRoute, Link } from "@tanstack/react-router";

import { Scene } from "@/components/Scene";
import { PageIntro } from "@/components/SiteChrome";
import { posts } from "@/lib/content";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — The Slow Lane" },
      {
        name: "description",
        content: "Every post from Sammy the Slug: campus life, rainy days, finals advice and more.",
      },
      { property: "og:title", content: "Blog — The Slow Lane" },
      {
        property: "og:description",
        content: "Every post from Sammy the Slug: campus life, rainy days, finals advice and more.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <>
      <PageIntro
        kicker="The blog"
        title="Dispatches from the forest floor"
        lead="I post when I get there. Thank you for your patience."
      />
      <div className="mx-auto max-w-6xl space-y-8 px-5">
        {posts.map((post) => (
          <Link
            key={post.slug}
            to="/blog/$slug/"
            params={{ slug: post.slug }}
            className="group grid overflow-hidden rounded-2xl border-2 border-border bg-card transition-transform hover:-translate-y-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
          >
            <Scene kind={post.scene} label="" className="aspect-[3/2] size-full" />
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-redwood">
                {post.tag} · {post.date} · {post.readTime}
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-primary group-hover:underline sm:text-3xl">
                {post.title}
              </h2>
              <p className="mt-3 text-muted-foreground">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
