import { createFileRoute } from "@tanstack/react-router";

import slugPhoto from "@/assets/banana-slug-ucsc.jpg";
import { Scene } from "@/components/Scene";
import { PageIntro } from "@/components/SiteChrome";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Sammy — The Slow Lane" },
      {
        name: "description",
        content: "Who is Sammy the Slug? A short, slow autobiography of UC Santa Cruz's banana slug mascot.",
      },
      { property: "og:title", content: "About Sammy — The Slow Lane" },
      {
        property: "og:description",
        content: "A short, slow autobiography of UC Santa Cruz's banana slug mascot.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const stats = [
  { label: "Species", value: "Banana slug" },
  { label: "Home", value: "The redwoods of Santa Cruz" },
  { label: "Job", value: "Mascot, since 1986" },
  { label: "Top speed", value: "6.5 inches a minute" },
  { label: "Favorite weather", value: "Fog, then rain" },
  { label: "Motto", value: "Fiat Slug" },
];

const timeline = [
  {
    when: "Way back",
    what: "Students start cheering for the banana slug at club and intramural games. It begins as a joke and becomes a tradition.",
  },
  {
    when: "1980s",
    what: "Sea lions are proposed as the official mascot. They are lovely. The students are not convinced.",
  },
  {
    when: "1986",
    what: "The students vote, the slug wins by a landslide, and I become the official mascot.",
  },
  {
    when: "1994",
    what: "My T-shirt makes a famous appearance in a certain movie. I remain humble.",
  },
  {
    when: "Today",
    what: "Still here, still yellow, still writing this blog one sentence per afternoon.",
  },
];

function About() {
  return (
    <>
      <PageIntro
        kicker="About me"
        title="Soft, yellow, and in no particular hurry"
        lead="I'm Sammy. I live under the redwoods, I represent a university, and I have never once been in a rush."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div>
          <Scene
            kind="portrait"
            label="Portrait of Sammy the banana slug wearing round glasses"
            className="sticker aspect-[3/2] w-full rounded-3xl"
          />
          <dl className="mt-10 divide-y-2 divide-border rounded-2xl border-2 border-border bg-card">
            {stats.map((stat) => (
              <div key={stat.label} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 px-5 py-3">
                <dt className="text-sm font-semibold uppercase tracking-wide text-redwood">
                  {stat.label}
                </dt>
                <dd className="text-right font-medium">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <div className="space-y-5 text-lg leading-relaxed">
            <p>
              Most mascots are built to look scary. I was chosen for the opposite reason. The
              students here wanted someone who stood for learning, the outdoors, and not taking
              yourself too seriously. A bright yellow mollusk fit the brief.
            </p>
            <p>
              I spend my days on the forest floor between classes, cheering at games from the grass,
              and reminding everyone that slow progress is still progress. I am very good at that
              last one.
            </p>
            <p>
              This blog is my little corner of the internet. I write about campus, the seasons, and
              whatever I pass on my way to wherever I am going.
            </p>
          </div>
          <figure className="mt-10">
            <img
              src={slugPhoto}
              alt="A real banana slug on the UC Santa Cruz campus"
              width={1024}
              height={767}
              loading="lazy"
              className="sticker aspect-[4/3] w-full rounded-3xl object-cover"
            />
            <figcaption className="mt-4 text-sm text-muted-foreground">
              Me without the glasses, out for a stroll on campus. Photo by Jim Whitehead,{" "}
              <a
                href="https://commons.wikimedia.org/wiki/File:Banana_slug_at_UCSC.jpg"
                className="underline underline-offset-2"
              >
                CC BY 2.0
              </a>
              .
            </figcaption>
          </figure>
          <h2 className="mt-12 text-3xl font-semibold text-primary">My story so far</h2>
          <ol className="mt-6 space-y-6 border-l-4 border-slug pl-6">
            {timeline.map((item) => (
              <li key={item.when}>
                <p className="font-display text-xl font-semibold text-primary">{item.when}</p>
                <p className="mt-1 text-muted-foreground">{item.what}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
