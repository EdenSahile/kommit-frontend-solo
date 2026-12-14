import { useState } from 'react'
import { Link } from 'react-router'

import AuthCard from '@/components/ui/AuthCard'
import { Button } from '@/components/ui/button'
import PageShell from '@/components/ui/PageShell'
import TextField from '@/components/ui/TextField'
import { signInTexts } from '@/data/auth'
import { homeTexts } from '@/data/home'

function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const isSubmitDisabled = email === '' || password === ''

  return (
    <PageShell
      headerAction={
        <Button variant="brand" size="nav" render={<Link to="/signup" />}>
          {homeTexts.signUp}
        </Button>
      }
    >
      <AuthCard
        title={signInTexts.title}
        footerQuestion={signInTexts.footerQuestion}
        footerLink={signInTexts.footerLink}
        footerTo="/signup"
      >
        <form className="flex w-full flex-col items-center gap-8">
          <TextField
            id="signin-email"
            type="email"
            label={signInTexts.fields.email.label}
            placeholder={signInTexts.fields.email.placeholder}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <TextField
            id="signin-password"
            type="password"
            label={signInTexts.fields.password.label}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Button
            type="submit"
            variant="brand"
            size="auth"
            disabled={isSubmitDisabled}
          >
            {signInTexts.submit}
          </Button>
        </form>
      </AuthCard>
    </PageShell>
  )
}

export default SignIn
