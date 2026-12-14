import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'

import AuthCard from '@/components/ui/AuthCard'
import { Button, buttonVariants } from '@/components/ui/button'
import PageShell from '@/components/ui/PageShell'
import SubmitLabel from '@/components/ui/SubmitLabel'
import TextField from '@/components/ui/TextField'
import { signInTexts } from '@/data/auth'
import { homeTexts } from '@/data/home'
import { signIn } from '@/lib/api/auth'
import { ApiError } from '@/lib/api/client'
import { queryKeys } from '@/lib/api/queryKeys'
import { describeAuthError } from '@/logic/auth/apiError/apiError'
import { isSignInSubmitDisabled } from '@/logic/auth/submit/submit'

function SignIn() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const [values, setValues] = useState({ email: '', password: '' })

  const signInMutation = useMutation({
    mutationFn: signIn,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.session })
      await navigate('/', { state: { arrivalAction: 'signIn' } })
    },
  })

  // Aucun format n'est vérifié au signin (RM20) : seul le serveur tranche (RM13).
  const serverError = signInMutation.error
    ? describeAuthError(
        signInMutation.error instanceof ApiError ? signInMutation.error.code : null,
      )
    : null

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    signInMutation.mutate(values)
  }

  const setField = (field: keyof typeof values) => (value: string) => {
    if (signInMutation.isError) signInMutation.reset()
    setValues((current) => ({ ...current, [field]: value }))
  }

  return (
    <PageShell
      headerAction={
        <Link to="/signup" className={buttonVariants({ variant: 'brand', size: 'nav' })}>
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
        <form className="flex w-full flex-col items-center gap-8" onSubmit={handleSubmit}>
          <TextField
            id="signin-email"
            type="email"
            autoComplete="email"
            label={signInTexts.fields.email.label}
            placeholder={signInTexts.fields.email.placeholder}
            value={values.email}
            onChange={(event) => setField('email')(event.target.value)}
          />
          <TextField
            id="signin-password"
            type="password"
            autoComplete="current-password"
            label={signInTexts.fields.password.label}
            value={values.password}
            onChange={(event) => setField('password')(event.target.value)}
          />
          {serverError ? (
            <p role="alert" className="w-full text-xs text-warning">
              {serverError.message}
            </p>
          ) : null}
          <Button
            type="submit"
            variant="brand"
            size="auth"
            disabled={isSignInSubmitDisabled(values, signInMutation.isPending)}
          >
            <SubmitLabel
              isPending={signInMutation.isPending}
              label={signInTexts.submit}
              pendingLabel={signInTexts.pendingLabel}
            />
          </Button>
        </form>
      </AuthCard>
    </PageShell>
  )
}

export default SignIn
