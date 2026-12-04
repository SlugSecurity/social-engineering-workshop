import { Link } from "@tanstack/react-router";

const nav = [
  { to: "/", label: "Home" },
  { to: "/blog/", label: "Blog" },
  { to: "/about/", label: "About" },
  { to: "/spots/", label: "Favorite spots" },
  { to: "/login/", label: "Log in" },
] as const;

function Mark() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="size-10 shrink-0">
      <rect width="64" height="64" rx="14" fill="var(--accent)" />
      <g fill="none" stroke="var(--slug)" strokeWidth="4" strokeLinecap="round">
        <path d="M42 26 L39 12" />
        <path d="M48 26 L53 13" />
      </g>
      <circle cx="39" cy="11" r="4" fill="var(--slug)" />
      <circle cx="53" cy="12" r="4" fill="var(--slug)" />
      <path
        d="M8 50 C6 44 16 38 28 38 C36 38 39 34 41 28 C43 22 52 22 54 29 C56 38 52 46 46 50 C40 53 14 54 8 50 Z"
        fill="var(--slug)"
      />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b-2 border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="flex items-center gap-3">
          <Mark />
          <span className="font-display text-2xl font-semibold leading-none text-primary">
            The Slow Lane
            <span className="mt-1 block font-sans text-xs font-medium tracking-wide text-muted-foreground">
              a blog by Sammy the Slug
            </span>
          </span>
        </Link>
        <nav aria-label="Main" className="flex flex-wrap gap-1 text-sm font-semibold">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-full px-3 py-1.5 text-primary transition-colors hover:bg-accent data-[status=active]:bg-secondary data-[status=active]:text-secondary-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t-2 border-border bg-card text-foreground">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <div>
          <p className="font-display text-3xl font-semibold text-slug">Fiat Slug.</p>
          <p className="mt-2 max-w-md text-sm opacity-85">
            Written slowly, from somewhere under a redwood in Santa Cruz, California.
          </p>
        </div>
        <p className="max-w-xs text-xs opacity-70 sm:text-right">
          A fan-made site for fun. Not affiliated with or endorsed by UC Santa Cruz.
        </p>
      </div>
    </footer>
  );
}

export function PageIntro({ kicker, title, lead }: { kicker: string; title: string; lead: string }) {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 pb-10">
      <p className="text-sm font-semibold uppercase tracking-widest text-redwood">{kicker}</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold text-primary sm:text-6xl">{title}</h1>
      <div className="slime-trail mt-5 w-40" />
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{lead}</p>
    </div>
  );
}
