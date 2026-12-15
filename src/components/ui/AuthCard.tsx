import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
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
    <div className="flex w-full flex-col items-center px-4 py-8">
      {/* --card-spacing porte le padding de 33px de la maquette, que Card répartit
          lui-même sur ses 4 côtés et sur ceux de ses sections. */}
      <Card className="w-full max-w-[400px] min-h-[479px] gap-8 rounded-[8px] border border-[rgba(194,198,214,0.15)] bg-white shadow-card ring-0 [--card-spacing:33px]">
        <CardHeader>
          {/* CardTitle rendrait un div : le titre de la carte est le titre principal
              de l'écran, il doit rester un h1. */}
          <h1 className="text-center text-2xl leading-[33.6px] font-bold text-ink">
            {title}
          </h1>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-8">
          {children}
          <p className="text-center text-sm leading-5 text-ink-soft">
            {footerQuestion}
            <Link className="text-brand" to={footerTo}>
              {footerLink}
            </Link>
          </p>
        </CardContent>
      </Card>
      <SecurityNotice />
    </div>
  )
}

export default AuthCard
