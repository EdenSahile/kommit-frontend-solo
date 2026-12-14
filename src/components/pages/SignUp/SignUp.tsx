import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'

import AuthCard from '@/components/ui/AuthCard'
import { Button, buttonVariants } from '@/components/ui/button'
import PageShell from '@/components/ui/PageShell'
import SubmitLabel from '@/components/ui/SubmitLabel'
import TextField from '@/components/ui/TextField'
import { signUpTexts } from '@/data/auth'
import { homeTexts } from '@/data/home'
import { signUp } from '@/lib/api/auth'
import { ApiError } from '@/lib/api/client'
import { queryKeys } from '@/lib/api/queryKeys'
import { describeAuthError } from '@/logic/auth/apiError/apiError'
import { visibleFormatErrors } from '@/logic/auth/formatErrorDisplay/formatErrorDisplay'
import { isSignUpSubmitDisabled } from '@/logic/auth/submit/submit'
import { validateSignUpFormat } from '@/logic/auth/validation/validation'

function SignUp() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const [values, setValues] = useState({ name: '', email: '', password: '' })
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState(false)

  const signUpMutation = useMutation({
    mutationFn: signUp,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.session })
      await navigate('/', { state: { arrivalAction: 'signUp' } })
    },
  })

  const formatErrors = validateSignUpFormat(values)
  const shownFormatErrors = visibleFormatErrors(formatErrors, hasSubmittedOnce)

  const serverError = signUpMutation.error
    ? describeAuthError(
        signUpMutation.error instanceof ApiError ? signUpMutation.error.code : null,
      )
    : null

  const emailError =
    shownFormatErrors.email ??
    (serverError?.target === 'email' ? serverError.message : undefined)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setHasSubmittedOnce(true)

    if (Object.keys(formatErrors).length > 0) return

    signUpMutation.mutate({ ...values, name: values.name.trim() })
  }

  const setField = (field: keyof typeof values) => (value: string) => {
    if (signUpMutation.isError) signUpMutation.reset()
    setValues((current) => ({ ...current, [field]: value }))
  }

  return (
    <PageShell
      headerAction={
        <Link
          to="/signin"
          className={buttonVariants({ variant: 'brandOutline', size: 'nav' })}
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
        <form className="flex w-full flex-col items-center gap-8" onSubmit={handleSubmit}>
          <TextField
            id="signup-name"
            autoComplete="given-name"
            label={signUpTexts.fields.name.label}
            value={values.name}
            error={shownFormatErrors.name}
            onChange={(event) => setField('name')(event.target.value)}
          />
          <TextField
            id="signup-email"
            type="email"
            autoComplete="email"
            label={signUpTexts.fields.email.label}
            placeholder={signUpTexts.fields.email.placeholder}
            value={values.email}
            error={emailError}
            onChange={(event) => setField('email')(event.target.value)}
          />
          <TextField
            id="signup-password"
            type="password"
            autoComplete="new-password"
            label={signUpTexts.fields.password.label}
            value={values.password}
            error={shownFormatErrors.password}
            onChange={(event) => setField('password')(event.target.value)}
          />
          {serverError?.target === 'form' ? (
            <p role="alert" className="w-full text-xs text-warning">
              {serverError.message}
            </p>
          ) : null}
          <Button
            type="submit"
            variant="brand"
            size="auth"
            disabled={isSignUpSubmitDisabled(values, signUpMutation.isPending)}
          >
            <SubmitLabel
              isPending={signUpMutation.isPending}
              label={signUpTexts.submit}
              pendingLabel={signUpTexts.pendingLabel}
            />
          </Button>
        </form>
      </AuthCard>
    </PageShell>
  )
}

export default SignUp
