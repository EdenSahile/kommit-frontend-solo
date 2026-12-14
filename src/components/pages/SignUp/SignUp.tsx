import { useState } from 'react'
import { Link } from 'react-router'

import AuthCard from '@/components/ui/AuthCard'
import { Button } from '@/components/ui/button'
import PageShell from '@/components/ui/PageShell'
import TextField from '@/components/ui/TextField'
import { signUpTexts } from '@/data/auth'
import { homeTexts } from '@/data/home'

function SignUp() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const isSubmitDisabled =
    name.trim() === '' || email === '' || password === ''

  return (
    <PageShell
      headerAction={
        <Button variant="brandOutline" size="nav" render={<Link to="/signin" />}>
          {homeTexts.signIn}
        </Button>
      }
    >
      <AuthCard
        title={signUpTexts.title}
        footerQuestion={signUpTexts.footerQuestion}
        footerLink={signUpTexts.footerLink}
        footerTo="/signin"
      >
        <form className="flex w-full flex-col items-center gap-8">
          <TextField
            id="signup-name"
            label={signUpTexts.fields.name.label}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <TextField
            id="signup-email"
            type="email"
            label={signUpTexts.fields.email.label}
            placeholder={signUpTexts.fields.email.placeholder}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <TextField
            id="signup-password"
            type="password"
            label={signUpTexts.fields.password.label}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Button
            type="submit"
            variant="brand"
            size="auth"
            disabled={isSubmitDisabled}
          >
            {signUpTexts.submit}
          </Button>
        </form>
      </AuthCard>
    </PageShell>
  )
}

export default SignUp
