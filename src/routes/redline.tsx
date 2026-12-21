import { Link, createFileRoute } from '@tanstack/react-router'

import { RedlineReview } from '@/components/RedlineReview'
import jetBrainsMonoUrl from '@/fonts/JetBrainsMono-Variable-latin.woff2?url'
import { redline, site } from '@/site'

export const Route = createFileRoute('/redline')({
  head: () => ({
    meta: [
      { title: redline.name },
      { name: 'description', content: redline.description },
    ],
    links: [
      { rel: 'icon', type: 'image/svg+xml', href: redline.logo },
      { rel: 'preload', href: jetBrainsMonoUrl, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
    ],
  }),
  component: Redline,
})

function Redline(): React.JSX.Element {
  // Redline paints the whole page, past its ends too.
  return (
    <div className="mx-auto w-full max-w-page px-pad pt-[max(var(--spacing-pad),2rem)] pb-pad lg:p-pad [html:has(&)]:bg-redline-ink">
      <header className="flex items-baseline justify-between text-sm text-muted">
        <Link
          to="/"
          translate="no"
          className="font-name text-xl leading-none font-medium tracking-tighter text-foreground"
        >
          {site.name}
        </Link>
        <nav className="flex gap-6 *:underline *:decoration-transparent *:underline-offset-3 *:transition-colors *:duration-150 *:hover:text-foreground *:hover:decoration-foreground motion-reduce:*:transition-none">
          <a href={`${redline.repository}/tree/main/docs`} target="_blank" rel="noopener noreferrer">
            Docs
          </a>
          <a href={redline.repository} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </nav>
      </header>

      {/* 40% intro, 5% gap, 55% review. The intro stays in view while the review scrolls. */}
      <main className="mt-[clamp(3rem,10vh,8.75rem)] grid gap-14 lg:grid-cols-[minmax(0,40fr)_minmax(0,55fr)] lg:gap-x-[5%]">
        <section className="@container lg:sticky lg:top-pad lg:self-start">
          <h1 translate="no" className="-ml-[0.04em] font-mono text-wordmark font-medium">
            redline<span className="animate-blink text-redline motion-reduce:animate-none">_</span>
          </h1>
          <p className="mt-[clamp(1.5rem,4vh,2.75rem)] max-w-[22ch] text-redline-lead font-medium text-foreground/70">
            {redline.description}
          </p>
          <div className="mt-[clamp(1.75rem,5vh,3rem)] grid justify-items-start gap-3.5">
            <code className="max-w-full truncate rounded-lg border border-gh-line bg-gh-canvas px-4 py-2.5 font-mono text-sm font-medium max-sm:text-xs">
              <span className="text-muted">uses:</span> polimath-labs/redline@latest
            </code>
            <a
              href={`${redline.repository}#setup`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm underline decoration-redline underline-offset-3 transition-colors duration-150 hover:decoration-foreground motion-reduce:transition-none"
            >
              Read the setup on GitHub
            </a>
          </div>
        </section>

        <RedlineReview />
      </main>

      <footer className="mt-[clamp(3rem,min(10vw,16vh),12.5rem)] flex items-baseline justify-between gap-x-6 gap-y-2 text-sm text-muted max-sm:flex-col">
        <span>Redline is open source under the MIT licence.</span>
        <span>
          Built by{' '}
          <Link
            to="/"
            className="text-foreground underline decoration-foreground/25 underline-offset-3 transition-colors duration-150 hover:decoration-redline motion-reduce:transition-none"
          >
            {site.name}
          </Link>
        </span>
      </footer>
    </div>
  )
}
