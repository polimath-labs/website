import type { FileRouteTypes } from './routeTree.gen'

type Site = {
  name: string
  description: string
  logo: string
  email: string
}

type Product = {
  name: string
  description: string
  logo: string
}

// A product with its own site.
type ExternalProduct = Product & {
  url: string
}

// A product with a page on this site and a public repository.
type OpenSourceProduct = Product & {
  path: FileRouteTypes['to']
  repository: string
}

export const site: Site = {
  name: 'Polimath Labs',
  description: 'We are a team focused on building useful projects, and developing technical competence.',
  logo: '/logos/favicon/favicon.svg',
  email: 'hello@polimath.dev',
}

export const loanstack: ExternalProduct = {
  name: 'Loanstack',
  description: 'Loan management for microfinance organizations in Rwanda.',
  logo: '/logos/loanstack.svg',
  url: 'https://loanstack.org/',
}

export const redline: OpenSourceProduct = {
  name: 'Redline',
  description: 'AI code review in your own CI, with your own models and keys.',
  logo: '/logos/redline.svg',
  path: '/redline',
  repository: 'https://github.com/polimath-labs/redline',
}
