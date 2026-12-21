import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import interUrl from '@/fonts/Inter-Variable-latin.woff2?url'
import openMonoUrl from '@/fonts/OpenMono-Medium.woff2?url'
import { site } from '@/site'
import appCss from '@/styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: site.name },
      { name: 'description', content: site.description },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'preload', href: interUrl, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
      { rel: 'preload', href: openMonoUrl, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/logos/favicon/apple-touch-icon.png' },
      { rel: 'manifest', href: '/logos/favicon/site.webmanifest' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
