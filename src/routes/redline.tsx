import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/redline')({ component: Redline })

// Placeholder until the full Redline page is built.
function Redline() {
  return (
    <div className="stub">
      <a href="/" translate="no" className="site-name">
        Polimath Labs
      </a>
      <div>
        <h1 translate="no" className="site-lead">
          Redline
        </h1>
        <p className="site-about">AI code review in your own CI, with your own models and keys.</p>
        <p className="site-contact">
          Read the setup on{' '}
          <a href="https://github.com/polimath-labs/redline" className="site-link">
            GitHub
          </a>
        </p>
      </div>
    </div>
  )
}
