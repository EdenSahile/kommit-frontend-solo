import type { ReactNode } from 'react'

import SiteFooter from '@/components/ui/SiteFooter'
import SiteHeader from '@/components/ui/SiteHeader'

function PageShell({
  headerAction,
  children,
}: {
  headerAction?: ReactNode
  children?: ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col items-center bg-surface">
      <SiteHeader action={headerAction} />
      <main className="flex w-full flex-1 flex-col items-center">{children}</main>
      <SiteFooter />
    </div>
  )
}

export default PageShell
