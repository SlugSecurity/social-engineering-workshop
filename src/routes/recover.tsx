import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { checkAnswers, getWorkshop, PASSED_KEY, type CheckResult } from "@/lib/workshop";

export const Route = createFileRoute("/recover")({
  head: () => ({
    meta: [
      { title: "Forgot password — The Slow Lane" },
      { name: "description", content: "Answer Sammy's security questions to get back in." },
      { property: "og:title", content: "Forgot password — The Slow Lane" },
      { property: "og:description", content: "Answer Sammy's security questions to get back in." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Recover,
});

function Recover() {
  const { questions, showWhichAnswersAreWrong } = getWorkshop();
  const navigate = useNavigate();
  const [result, setResult] = useState<CheckResult | null>(null);
  const [checking, setChecking] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const answers = questions.map((_, index) => String(form.get(`answer-${index}`) ?? ""));
    setChecking(true);
    try {
      const outcome = await checkAnswers(questions, answers);
      if (outcome.passed) {
        sessionStorage.setItem(PASSED_KEY, "yes");
        await navigate({ to: "/congrats/" });
        return;
      }
      setResult(outcome);
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-5 pt-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-redwood">
        Forgot password
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-primary sm:text-5xl">Prove you're me</h1>
      <div className="slime-trail mt-5 w-40" />
      <p className="mt-6 text-muted-foreground">
        I forget my password about once a season, so I set up {questions.length} security questions
        only I would know. Answer all of them correctly and you're in.
      </p>
      <form onSubmit={onSubmit} className="mt-8 space-y-5">
        <ol className="space-y-5">
          {questions.map((item, index) => {
            const isWrong = showWhichAnswersAreWrong && result?.wrong.includes(index) === true;
            return (
              <li key={item.question} className="rounded-2xl border-2 border-border bg-card p-5">
                <Label htmlFor={`answer-${index}`} className="text-base leading-snug">
                  <span className="mr-3 font-display text-xl text-slug-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.question}
                </Label>
                <Input
                  id={`answer-${index}`}
                  name={`answer-${index}`}
                  autoComplete="off"
                  aria-invalid={isWrong}
                  className="mt-3"
                />
                {isWrong ? (
                  <p className="mt-2 text-sm font-medium text-destructive">That's not it.</p>
                ) : null}
              </li>
            );
          })}
        </ol>
        {result ? (
          <p role="alert" className="font-medium text-destructive">
            {result.correctCount} of {questions.length} correct. You need all of them to get in.
          </p>
        ) : null}
        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" disabled={checking}>
            {checking ? "Checking…" : "Unlock my account"}
          </Button>
          <Link to="/login/" className="text-sm font-semibold underline underline-offset-4">
            Back to log in
          </Link>
        </div>
      </form>
    </div>
  );
}
