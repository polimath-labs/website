import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div
      className="relative min-h-dvh bg-surface text-foreground flex flex-col justify-between px-6 md:px-16 lg:px-24 overflow-x-hidden"
    >
      <div className="grain pointer-events-none fixed inset-0 z-50 opacity-[0.05]" aria-hidden="true" />
      <a href="/" className="pt-12 flex items-center gap-3 no-underline text-inherit">
        <img src="/logos/favicon/favicon.svg" alt="Polimath Labs" className="h-8 w-8" />
        <span className="text-lg font-medium tracking-tight">Polimath Labs</span>
      </a>

      <div className="flex flex-col md:flex-row md:items-start justify-between gap-16 py-16 w-full">
        <main className="md:w-1/2">
          <p className="text-lg md:text-xl leading-relaxed text-muted">
            <span className="text-foreground font-medium">Polimath Labs</span> is
            a team focused on building useful projects, and developing technical competence. </p>

          <p className="mt-6 text-lg md:text-xl leading-relaxed text-muted">
            We build and study how things underneath it work.
            We care about software that works well, stays simple, and respects
            the people using it.
          </p>

          <p className="mt-6 text-lg md:text-xl leading-relaxed text-muted">
            We work from Kigali with a small team and a long view. We take on
            fewer things, take them seriously, and stick around to maintain
            what we ship.
          </p>
        </main>

        <aside className="hidden md:flex flex-col gap-6 text-sm text-muted ml-auto">
          <div>
            <p className="text-foreground font-bold mb-1">Based in</p>
            <p className="leading-relaxed">Kigali, Rwanda</p>
          </div>
          <div>
            <p className="text-foreground font-bold mb-1">Projects</p>
            <a
              href="https://loanstack.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="block leading-relaxed hover:text-foreground transition-colors duration-300"
            >
              Loanstack
            </a>
            <a
              href="https://github.com/polimath-labs/redline"
              target="_blank"
              rel="noopener noreferrer"
              className="block leading-relaxed hover:text-foreground transition-colors duration-300"
            >
              Redline
            </a>
          </div>
          <div>
            <p className="text-foreground font-bold mb-1">Contact</p>
            <a
              href="mailto:team@polimath.dev"
              className="leading-relaxed hover:text-foreground transition-colors duration-300"
            >
              team@polimath.dev
            </a>
          </div>
        </aside>
      </div>

      <footer className="pb-10 text-sm text-muted">
        &copy; 2026 Polimath Labs
      </footer>
    </div>
  )
}
