import type { ReactNode } from 'react'

import ServerStatusBanner from '@/components/ui/ServerStatusBanner'
import SiteHeader from '@/components/ui/SiteHeader'

function Layout({
  headerAction,
  children,
}: {
  headerAction?: ReactNode
  children?: ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col items-center bg-surface">
      <ServerStatusBanner />
      <SiteHeader action={headerAction} />
      <main className="flex w-full flex-1 flex-col items-center">{children}</main>
    </div>
  )
}

export default Layout
