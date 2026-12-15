import { Link } from 'react-router'

import SignUpForm from '@/components/pages/SignUp/SignUpForm'
import AuthCard from '@/components/ui/AuthCard'
import { buttonVariants } from '@/components/ui/button'
import { cn } from 'cn'
import Layout from '@/components/ui/Layout'
import { signUpTexts } from '@/data/auth'
import { homeTexts } from '@/data/home'

function SignUpPage() {
  return (
    <Layout
      headerAction={
        <Link
          to="/signin"
          className={cn(buttonVariants({ variant: 'brandOutline', size: 'nav' }))}
        >
          {homeTexts.signIn}
        </Link>
      }
    >
      <AuthCard
        title={signUpTexts.title}
        footerQuestion={signUpTexts.footerQuestion}
        footerLink={signUpTexts.footerLink}
        footerTo="/signin"
      >
        <SignUpForm />
      </AuthCard>
    </Layout>
  )
}

export default SignUpPage
