import { Link, createFileRoute } from '@tanstack/react-router'

import { LoanstackPreview } from '@/components/LoanstackPreview'
import { loanstack, redline, site } from '@/site'

export const Route = createFileRoute('/')({
  // Each page sets its own icon: route links add up instead of replacing the root's.
  head: () => ({ links: [{ rel: 'icon', type: 'image/svg+xml', href: site.logo }] }),
  component: Home,
})

function Home(): React.JSX.Element {
  return (
    <div className="lg:grid lg:min-h-dvh">
      <div className="grid gap-14 px-pad pt-[max(var(--spacing-pad),4rem)] pb-pad lg:m-auto lg:min-h-[min(100dvh,75rem)] lg:w-full lg:max-w-page lg:grid-cols-[5fr_7fr] lg:gap-[clamp(3rem,5vw,6rem)] lg:p-pad">
        {/* The intro stays in view while the cards scroll. */}
        <section className="flex flex-col justify-between gap-16 lg:sticky lg:top-pad lg:max-h-[calc(100dvh-2*var(--spacing-pad))]">
          <h1>
            <Link to="/" className="flex items-center gap-[0.5em] font-name text-name font-medium whitespace-nowrap">
              <img src={site.logo} alt="" width={512} height={512} className="size-[0.8em] lg:hidden" />
              <span translate="no">{site.name}</span>
            </Link>
          </h1>

          <div>
            <p className="text-lead font-medium">{site.description}</p>
            <p className="mt-5 text-about text-muted">
              We build cool things and study how they work. We care about software that works well, stays simple, and
              respects the people using it.
            </p>
            <p className="mt-8 text-contact text-muted">
              Reach out at{' '}
              <a
                href={`mailto:${site.email}`}
                className="border-b border-foreground/25 pb-0.5 text-foreground hover:border-foreground"
              >
                {site.email}
              </a>
            </p>
          </div>
        </section>

        <section className="grid content-start gap-3 lg:grid-rows-[1fr_auto]" aria-label="Projects">
          {/* Grain sits inside each card, under its content. */}
          <a
            href={loanstack.url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block overflow-hidden rounded-lg border border-card-line lg:flex lg:flex-col bg-card bg-radial-[70%_60%_at_100%_0%] from-loanstack/30 to-transparent to-70% p-7 transition-colors duration-200 *:relative before:pointer-events-none before:absolute before:inset-0 before:bg-[url('/grain.png')] before:opacity-7 before:content-[''] hover:border-loanstack/70 motion-reduce:transition-none max-sm:p-5 lg:p-[clamp(1.5rem,4vh,2.5rem)]"
          >
            <div className="flex items-start justify-between gap-6">
              <h2 translate="no" className="text-card-title font-semibold">
                {loanstack.name}
              </h2>
              <img src={loanstack.logo} alt="" width={52} height={52} className="size-13 rounded-xl" />
            </div>
            <p className="mt-3.5 text-card-line text-card-text">{loanstack.description}</p>
            <LoanstackPreview />
          </a>

          <Link
            to={redline.path}
            className="group relative grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 overflow-hidden rounded-lg border border-card-line bg-card bg-radial-[50%_140%_at_100%_0%] from-redline/16 to-transparent to-70% px-7 py-5.5 transition-colors duration-200 *:relative before:pointer-events-none before:absolute before:inset-0 before:bg-[url('/grain.png')] before:opacity-7 before:content-[''] hover:border-redline/60 motion-reduce:transition-none lg:grid-cols-[auto_1fr_auto]"
          >
            <img src={redline.logo} alt="" width={40} height={40} className="row-span-2 size-10 self-start" />
            <h2 translate="no" className="text-2xl leading-tight font-semibold tracking-tight">
              {redline.name}
            </h2>
            <span className="text-sm text-muted group-hover:text-foreground max-lg:hidden">Read more</span>
            <p className="col-start-2 text-base text-muted lg:col-end-4">{redline.description}</p>
          </Link>
        </section>
      </div>
    </div>
  )
}
