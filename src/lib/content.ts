import type { SceneKind } from "@/components/Scene";

export type Post = {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  tag: string;
  scene: SceneKind;
  excerpt: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "fog-walk",
    title: "I left for class at dawn. I arrived Thursday.",
    date: "November 18, 2026",
    readTime: "3 min slither",
    tag: "Campus life",
    scene: "fog",
    excerpt:
      "A field report on crossing upper campus at six and a half inches per minute, and why I would not change a thing.",
    body: [
      "People ask me how I get around a campus that is mostly hills and redwoods. The honest answer is: slowly, and with great dignity.",
      "This week I set off from the footbridge at dawn, when the fog sits low between the trees and everything smells like wet bark. By the time the bike riders came whooshing past, I had covered a respectable four feet.",
      "Here is what you miss when you rush. A spider web strung with dew like a tiny chandelier. A mushroom that was not there yesterday. The exact moment the fog lifts and the bay shows up, blue and enormous, as if it had been waiting for you.",
      "Did I make it to lecture? Eventually. Did anyone mind? The professor has known me for decades. She just nodded and said, \"Sammy. Take a seat when you get there.\"",
      "Moral of the story: leave early, look around, and never apologize for your pace.",
    ],
  },
  {
    slug: "finals-survival",
    title: "A slug's guide to surviving finals week",
    date: "December 1, 2026",
    readTime: "4 min slither",
    tag: "Advice",
    scene: "library",
    excerpt:
      "Hydrate. Find a quiet corner of the library. Do not, under any circumstances, eat the flashcards.",
    body: [
      "Finals are here, and the library is fuller than a tide pool at low tide. I have been through more finals weeks than anyone on this campus, so allow me to share what I know.",
      "One: stay moist. For you that means water and sleep. For me it means not sitting under the heating vent again. We all have our lessons.",
      "Two: pick one spot and stick to it. Literally, in my case. A good window seat with redwoods outside does more for your brain than a fourth coffee.",
      "Three: go outside between chapters. Ten minutes on a trail resets everything. If you see me out there, wave. I will wave back in about a minute.",
      "Four: remember that nobody has ever looked back and wished they had panicked more. Slow and steady has carried my species for millions of years. It can carry you through organic chemistry.",
      "You have got this. I believe in you with my whole foot.",
    ],
  },
  {
    slug: "why-a-slug",
    title: "How a banana slug got the job",
    date: "October 9, 2026",
    readTime: "3 min slither",
    tag: "History",
    scene: "field",
    excerpt:
      "They offered the students a sea lion. The students said no thanks, we already have a mascot, and he is yellow.",
    body: [
      "Every mascot has an origin story. Mine involves a vote, a very polite rebellion, and a sea lion who took it well.",
      "For years, students here had been cheering for the banana slug. It started as a joke with a point: this was a place that cared more about learning and playing for fun than about fierce, growling mascots.",
      "When the campus joined bigger league sports, the official choice was the sea lion. A fine animal. Loud, though. The students pushed back, and in 1986 they voted. The slug won by a landslide, which is the only kind of slide I do quickly.",
      "I have been official ever since. I have appeared on T-shirts around the world, including one worn in a certain famous 1994 movie, which I am told I was very good in.",
      "So if you ever wonder why a small, soft, bright yellow mollusk represents a university, the answer is simple. The students picked me. I try to deserve it every day.",
    ],
  },
  {
    slug: "rainy-season",
    title: "It is raining. This is my Super Bowl.",
    date: "November 4, 2026",
    readTime: "2 min slither",
    tag: "Seasons",
    scene: "forest",
    excerpt: "The first big storm of the year is here and I have never looked better.",
    body: [
      "You can keep your sunny beach days. The first real rain of the season came through last night and I have been out since four in the morning.",
      "The forest floor is soft, the ferns are dripping, and every log is a five-star hotel. My cousins are out in force. We nod at each other as we pass, which takes a while, so it is more of a shared moment.",
      "To the students in soggy shoes: I see you. I respect you. Bring a jacket, watch your step on the paths, and please look down now and then. We are right there, glowing.",
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export type Spot = {
  name: string;
  kind: string;
  why: string;
  slime: number;
};

export const spots: Spot[] = [
  {
    name: "The upper campus trails",
    kind: "Home turf",
    why: "Redwoods overhead, soft duff underfoot, fog most mornings. This is where I do my best thinking and all of my commuting.",
    slime: 5,
  },
  {
    name: "McHenry Library",
    kind: "Study spot",
    why: "Floor-to-ceiling windows looking straight into the trees. It feels like reading inside the forest, but drier, which is the one drawback.",
    slime: 4,
  },
  {
    name: "Porter Meadow",
    kind: "Big sky",
    why: "A wide open hillside with the whole bay laid out below. I come here at sunset. I leave by sunrise.",
    slime: 4,
  },
  {
    name: "The Quarry Amphitheater",
    kind: "Events",
    why: "An old limestone quarry turned outdoor stage. The acoustics are wonderful and the rock walls stay nice and cool.",
    slime: 4,
  },
  {
    name: "The Arboretum",
    kind: "Garden",
    why: "Plants from all over the world and more hummingbirds than you can count. I am told not to eat the collection. I am mostly compliant.",
    slime: 3,
  },
  {
    name: "East Field",
    kind: "Game day",
    why: "Ocean view from the sideline. I cheer from the grass and I have never once been late to a game I left for the day before.",
    slime: 5,
  },
];
