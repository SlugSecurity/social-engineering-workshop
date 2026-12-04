import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Scene } from "@/components/Scene";
import { PASSED_KEY } from "@/lib/workshop";

export const Route = createFileRoute("/congrats")({
  head: () => ({
    meta: [
      { title: "Congratulations — The Slow Lane" },
      { name: "description", content: "You passed the test." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Congratulations — The Slow Lane" },
      { property: "og:description", content: "You passed the test." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Congrats,
});

function Congrats() {
  const navigate = useNavigate();
  const [allowed, setAllowed] = useState(false);

  // Only people who answered every question in this browser tab get to see the page.
  useEffect(() => {
    if (sessionStorage.getItem(PASSED_KEY) === "yes") {
      setAllowed(true);
    } else {
      void navigate({ to: "/login/", replace: true });
    }
  }, [navigate]);

  if (!allowed) return null;

  return (
    <div className="mx-auto max-w-2xl px-5 pt-16 text-center">
      <Scene
        kind="field"
        label="Sammy the banana slug cheering with a pennant"
        className="sticker mx-auto aspect-[3/2] w-full max-w-md rounded-3xl"
      />
      <h1 className="mt-12 text-4xl font-semibold text-slug sm:text-6xl">Congratulations!</h1>
      <p className="mt-4 text-2xl font-medium text-primary">You have passed the test.</p>
      <p className="mt-6 text-muted-foreground">
        You got into Sammy's account using nothing but facts he shared in public. That is exactly
        how social engineering works, so think twice about what your own security questions give
        away.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block font-semibold text-slug underline underline-offset-4"
      >
        Back to the blog
      </Link>
    </div>
  );
}
