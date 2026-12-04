import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";

import { Scene } from "@/components/Scene";
import { getPost } from "@/lib/content";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Post not found — The Slow Lane" }, { name: "robots", content: "noindex" }] };
    }
    return {
      meta: [
        { title: `${loaderData.title} — The Slow Lane` },
        { name: "description", content: loaderData.excerpt },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: loaderData.excerpt },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: PostPage,
  notFoundComponent: PostMissing,
  errorComponent: PostError,
});

function PostMissing() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="text-4xl font-semibold text-primary">I haven't written that one yet</h1>
      <p className="mt-4 text-muted-foreground">Give me a few weeks. In the meantime:</p>
      <Link to="/blog/" className="mt-6 inline-block font-semibold text-primary underline underline-offset-4">
        Back to the blog
      </Link>
    </div>
  );
}

function PostError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="text-4xl font-semibold text-primary">This post got stuck on the trail</h1>
      <Link to="/blog/" className="mt-6 inline-block font-semibold text-primary underline underline-offset-4">
        Back to the blog
      </Link>
    </div>
  );
}

function PostPage() {
  const post = Route.useLoaderData();
  return (
    <article className="mx-auto max-w-3xl px-5 pt-12">
      <Link to="/blog/" className="text-sm font-semibold text-primary underline underline-offset-4">
        ← All posts
      </Link>
      <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-redwood">
        {post.tag} · {post.date} · {post.readTime}
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-primary sm:text-5xl">{post.title}</h1>
      <div className="slime-trail mt-5 w-40" />
      <Scene
        kind={post.scene}
        label=""
        className="sticker mt-10 aspect-[3/2] w-full rounded-3xl"
      />
      <div className="mt-10 space-y-6 text-lg leading-relaxed">
        {post.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <p className="mt-10 font-display text-2xl font-semibold text-primary">— Sammy</p>
    </article>
  );
}
