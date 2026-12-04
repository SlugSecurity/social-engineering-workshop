import { createFileRoute, Link } from "@tanstack/react-router";

import { Scene } from "@/components/Scene";
import { posts, spots } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Slow Lane — a blog by Sammy the Slug" },
      {
        name: "description",
        content:
          "Campus life at six and a half inches per minute. The personal blog of Sammy the Slug, banana slug and proud mascot of UC Santa Cruz.",
      },
      { property: "og:title", content: "The Slow Lane — a blog by Sammy the Slug" },
      {
        property: "og:description",
        content: "Campus life at six and a half inches per minute, by Sammy the Slug.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const facts = [
  "Mascot since 1986",
  "Top speed: 6.5 inches a minute",
  "No known predators",
  "Powered by redwood fog",
  "One foot, zero regrets",
];

function Index() {
  const latest = posts.slice(0, 3);
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-redwood">
            Santa Cruz, California · pace: unhurried
          </p>
          <h1 className="mt-4 text-5xl font-semibold leading-[1.02] text-primary sm:text-7xl">
            Hi, I'm Sammy. I take the{" "}
            <span className="relative inline-block">
              slow lane
              <span className="slime-trail absolute inset-x-0 -bottom-2" />
            </span>
            .
          </h1>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground">
            I'm a banana slug, a lifelong resident of the redwoods, and the proud mascot of UC Santa
            Cruz. This is where I write about campus, rain, and getting places eventually.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/blog/"
              className="sticker rounded-full bg-secondary px-6 py-3 font-semibold text-secondary-foreground transition-transform hover:-translate-y-0.5"
            >
              Read the blog
            </Link>
            <Link
              to="/about/"
              className="rounded-full border-2 border-primary px-6 py-3 font-semibold text-primary transition-colors hover:bg-accent"
            >
              Meet Sammy
            </Link>
          </div>
        </div>
        <div className="relative">
          <Scene
            kind="forest"
            label="Sammy the banana slug resting on a log among redwood trees"
            className="sticker aspect-[3/2] w-full rounded-3xl"
          />
          <p className="sticker absolute -bottom-5 -left-3 -rotate-6 rounded-full bg-secondary px-4 py-2 font-display text-lg font-semibold text-secondary-foreground sm:-left-6">
            No known predators
          </p>
        </div>
      </section>

      <section aria-label="Quick facts" className="bg-secondary">
        <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-8 gap-y-2 px-5 py-4 text-sm font-semibold text-secondary-foreground">
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold text-primary sm:text-4xl">Fresh off the trail</h2>
          <Link to="/blog/" className="font-semibold text-primary underline underline-offset-4">
            All posts
          </Link>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {latest.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug/"
              params={{ slug: post.slug }}
              className="group flex flex-col overflow-hidden rounded-2xl border-2 border-border bg-card transition-transform hover:-translate-y-1"
            >
              <Scene kind={post.scene} label="" className="aspect-[3/2] w-full" />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-redwood">
                  {post.tag} · {post.date}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-primary group-hover:underline">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 grid max-w-6xl gap-8 px-5 md:grid-cols-2">
        <div className="rounded-3xl border-2 border-slug bg-card p-8 text-foreground">
          <h2 className="text-3xl font-semibold text-slug">Why a slug?</h2>
          <p className="mt-4 opacity-90">
            Because the students picked me. They wanted a mascot that stood for curiosity and fun
            instead of teeth and claws. I have tried to live up to it ever since.
          </p>
          <Link
            to="/about/"
            className="mt-6 inline-block font-semibold text-slug underline underline-offset-4"
          >
            Read my story
          </Link>
        </div>
        <div className="rounded-3xl border-2 border-fern bg-moss p-8">
          <h2 className="text-3xl font-semibold text-primary">Where to find me</h2>
          <ul className="mt-4 space-y-2 text-foreground">
            {spots.slice(0, 3).map((spot) => (
              <li key={spot.name} className="flex gap-2">
                <span aria-hidden="true">→</span>
                <span>
                  <strong>{spot.name}</strong>, {spot.kind.toLowerCase()}
                </span>
              </li>
            ))}
          </ul>
          <Link
            to="/spots/"
            className="mt-6 inline-block font-semibold text-primary underline underline-offset-4"
          >
            See all my favorite spots
          </Link>
        </div>
      </section>
    </>
  );
}
