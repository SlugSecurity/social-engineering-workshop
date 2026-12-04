import { createFileRoute } from "@tanstack/react-router";

import { PageIntro } from "@/components/SiteChrome";
import { spots } from "@/lib/content";

export const Route = createFileRoute("/spots")({
  head: () => ({
    meta: [
      { title: "Favorite spots — The Slow Lane" },
      {
        name: "description",
        content: "Sammy the Slug's favorite places on the UC Santa Cruz campus, rated out of five slime trails.",
      },
      { property: "og:title", content: "Favorite spots — The Slow Lane" },
      {
        property: "og:description",
        content: "Sammy the Slug's favorite places on campus, rated out of five slime trails.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Spots,
});

function Spots() {
  return (
    <>
      <PageIntro
        kicker="Favorite spots"
        title="A slug's tour of campus"
        lead="The places I keep coming back to, rated out of five slime trails. Allow several days for the full tour."
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {spots.map((spot, index) => (
          <article
            key={spot.name}
            className="flex flex-col rounded-2xl border-2 border-border bg-card p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-4xl font-semibold text-slug-deep">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="rounded-full bg-moss px-3 py-1 text-xs font-semibold uppercase tracking-wide text-foreground">
                {spot.kind}
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-semibold text-primary">{spot.name}</h2>
            <p className="mt-3 flex-1 text-muted-foreground">{spot.why}</p>
            <p
              className="mt-5 flex gap-1.5"
              role="img"
              aria-label={`${spot.slime} out of 5 slime trails`}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  className={`h-2.5 flex-1 rounded-full ${n <= spot.slime ? "bg-slug" : "bg-muted"}`}
                />
              ))}
            </p>
          </article>
        ))}
      </div>
    </>
  );
}
