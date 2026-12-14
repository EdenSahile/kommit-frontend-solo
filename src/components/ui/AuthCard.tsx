import type { ReactNode } from 'react'
import { Link } from 'react-router'

import SecurityNotice from '@/components/ui/SecurityNotice'

function AuthCard({
  title,
  footerQuestion,
  footerLink,
  footerTo,
  children,
}: {
  title: string
  footerQuestion: string
  footerLink: string
  footerTo: string
  children: ReactNode
}) {
  return (
    <div className="flex w-full max-w-[400px] flex-col items-center px-4 py-8">
      <div className="flex w-full flex-col items-center gap-8 rounded-lg border border-[rgba(194,198,214,0.15)] bg-white p-[33px] shadow-card">
        <h1 className="w-full text-center text-2xl leading-[33.6px] font-bold text-ink">
          {title}
        </h1>
        {children}
        <p className="text-center text-sm leading-5 text-ink-soft">
          {footerQuestion}
          <Link className="text-brand" to={footerTo}>
            {footerLink}
          </Link>
        </p>
      </div>
      <SecurityNotice />
    </div>
  )
}

export default AuthCard
