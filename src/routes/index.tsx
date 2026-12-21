import { createFileRoute } from '@tanstack/react-router'

import { LoanstackPreview } from '#/components/loanstack-preview'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="home">
      <section className="home-intro">
        <h1>
          <a href="/" className="site-name home-name">
            <img src="/logos/favicon/favicon.svg" alt="" width={512} height={512} className="home-logo" />
            <span translate="no">Polimath Labs</span>
          </a>
        </h1>

        <div>
          <p className="site-lead">
            We are a team focused on building useful projects, and developing technical competence.
          </p>
          <p className="site-about">
            We build cool things and study how they work. We care about software that works well,
            stays simple, and respects the people using it.
          </p>
          <p className="site-contact">
            Reach out at{' '}
            <a href="mailto:hello@polimath.dev" className="site-link">
              hello@polimath.dev
            </a>
          </p>
        </div>
      </section>

      <section className="home-projects" aria-label="Projects">
        <a
          href="https://loanstack.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="project-card loanstack-card"
        >
          <div className="loanstack-head">
            <h2 translate="no" className="loanstack-title">
              Loanstack
            </h2>
            <img src="/logos/loanstack.svg" alt="" width={52} height={52} className="loanstack-logo" />
          </div>
          <p className="loanstack-line">Loan management for microfinance organizations in Rwanda.</p>
          <LoanstackPreview />
        </a>

        <a href="/redline" className="project-card redline-card">
          <img src="/logos/redline.svg" alt="" width={40} height={40} className="redline-logo" />
          <h2 translate="no" className="redline-title">
            Redline
          </h2>
          <span className="redline-link">Read more</span>
          <p className="redline-line">AI code review in your own CI, with your own models and keys.</p>
        </a>
      </section>
    </div>
  )
}
