import { LogOutIcon } from 'lucide-react'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import PageShell from '@/components/ui/PageShell'
import { homeTexts } from '@/data/home'

function Home() {
  const firstName: string | null = null

  const headerAction = firstName ? (
    <Button variant="tertiary" size="navIcon">
      <LogOutIcon />
      {homeTexts.signOut}
    </Button>
  ) : (
    <>
      <Button variant="brandOutline" size="nav" render={<Link to="/signin" />}>
        {homeTexts.signIn}
      </Button>
      <Button variant="brand" size="nav" render={<Link to="/signup" />}>
        {homeTexts.signUp}
      </Button>
    </>
  )

  return (
    <PageShell headerAction={headerAction}>
      <div className="flex w-full flex-col items-center gap-3 px-6 py-[60px] text-center md:px-[200px]">
        <h1 className="text-[48px] leading-[57.6px] font-bold text-ink">
          {firstName ? homeTexts.memberTitle : homeTexts.visitorTitle}
          <span className="text-brand-accent">
            {firstName ? `${firstName}${homeTexts.memberTitleAccent}` : homeTexts.visitorTitleAccent}
          </span>
        </h1>
        <p className="max-w-[544px] text-lg leading-7 text-grey-blue">
          {firstName ? homeTexts.memberSubtitle : homeTexts.visitorSubtitle}
        </p>
      </div>
    </PageShell>
  )
}

export default Home
