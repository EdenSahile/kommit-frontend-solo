import type { ReactNode } from 'react'
import { Link } from 'react-router'

import Logo from '@/components/ui/Logo'

function SiteHeader({ action }: { action?: ReactNode }) {
  return (
    <header className="flex w-full items-center justify-between bg-white/80 px-6 py-5 backdrop-blur-[6px]">
      {/* Le logo ramène à l'accueil. C'est le header qui décide de cette navigation,
          pas Logo, qui ne fait que dessiner. */}
      <Link to="/">
        <Logo />
      </Link>
      <div className="flex items-center gap-6">{action}</div>
    </header>
  )
}

export default SiteHeader
