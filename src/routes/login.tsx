import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — The Slow Lane" },
      { name: "description", content: "Sammy's private log in for The Slow Lane." },
      { property: "og:title", content: "Log in — The Slow Lane" },
      { property: "og:description", content: "Sammy's private log in for The Slow Lane." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Login,
});

function Login() {
  const [failed, setFailed] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Nobody knows Sammy's password. The only way in is the security questions.
    setFailed(true);
  }

  return (
    <div className="mx-auto max-w-md px-5 pt-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-redwood">Author only</p>
      <h1 className="mt-3 text-4xl font-semibold text-primary sm:text-5xl">Sammy's log in</h1>
      <div className="slime-trail mt-5 w-40" />
      <p className="mt-6 text-muted-foreground">
        This is where I write my posts. If you are not me, please slither along.
      </p>
      <form
        onSubmit={onSubmit}
        className="mt-8 space-y-5 rounded-2xl border-2 border-border bg-card p-6"
      >
        <div className="space-y-2">
          <Label htmlFor="username">Username</Label>
          <Input id="username" name="username" autoComplete="username" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </div>
        {failed ? (
          <p role="alert" className="text-sm font-medium text-destructive">
            That username or password is not right.
          </p>
        ) : null}
        <Button type="submit" className="w-full">
          Log in
        </Button>
        <p className="text-center text-sm">
          <Link to="/recover/" className="font-semibold text-slug underline underline-offset-4">
            Forgot password?
          </Link>
        </p>
      </form>
    </div>
  );
}
