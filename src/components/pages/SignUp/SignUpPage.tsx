import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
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
import { isSignUpSubmitDisabled } from '@/logic/auth/submit/submit'
import { signUpSchema, type SignUpFormValues } from '@/logic/auth/validation/validation'

function SignUpPage() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const signUpMutation = useMutation({
    mutationFn: signUp,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.session })
      await navigate('/', { state: { arrivalAction: 'signUp' } })
    },
  })

  // Les erreurs de format apparaissent à la 1re soumission, puis se corrigent pendant
  // la saisie (RM30).
  const { register, handleSubmit, watch, formState } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: { name: '', email: '', password: '' },
  })

  const values = watch()

  const serverError = signUpMutation.error
    ? describeAuthError(
        signUpMutation.error instanceof ApiError ? signUpMutation.error.code : null,
        signUpMutation.error instanceof ApiError ? signUpMutation.error.apiMessage : null,
      )
    : null

  const emailError =
    formState.errors.email?.message ??
    (serverError?.target === 'email' ? serverError.message : undefined)

  // La saisie efface le message du serveur : il portait l'état d'une requête périmée.
  const clearServerError = () => {
    if (signUpMutation.isError) signUpMutation.reset()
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
        <form
          noValidate
          className="flex w-full flex-col items-center gap-8"
          onSubmit={handleSubmit((submitted) => signUpMutation.mutate(submitted))}
        >
          <TextField
            id="signup-name"
            autoComplete="given-name"
            label={signUpTexts.fields.name.label}
            error={formState.errors.name?.message}
            {...register('name', { onChange: clearServerError })}
          />
          <TextField
            id="signup-email"
            type="email"
            autoComplete="email"
            label={signUpTexts.fields.email.label}
            placeholder={signUpTexts.fields.email.placeholder}
            error={emailError}
            {...register('email', { onChange: clearServerError })}
          />
          <TextField
            id="signup-password"
            type="password"
            autoComplete="new-password"
            label={signUpTexts.fields.password.label}
            error={formState.errors.password?.message}
            {...register('password', { onChange: clearServerError })}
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

export default SignUpPage
