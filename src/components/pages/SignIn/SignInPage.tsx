import { Link } from 'react-router'

import SignInForm from '@/components/pages/SignIn/SignInForm'
import AuthCard from '@/components/ui/AuthCard'
import { buttonVariants } from '@/components/ui/button'
import { cn } from 'cn'
import Layout from '@/components/ui/Layout'
import { signInTexts } from '@/data/auth'
import { homeTexts } from '@/data/home'

function SignInPage() {
  return (
    <Layout
      headerAction={
        <Link to="/signup" className={cn(buttonVariants({ variant: 'brand', size: 'nav' }))}>
          {homeTexts.signUp}
        </Link>
      }
    >
      <AuthCard
        title={signInTexts.title}
        footerQuestion={signInTexts.footerQuestion}
        footerLink={signInTexts.footerLink}
        footerTo="/signup"
      >
        <SignInForm />
      </AuthCard>
    </Layout>
  )
}

export default SignInPage
