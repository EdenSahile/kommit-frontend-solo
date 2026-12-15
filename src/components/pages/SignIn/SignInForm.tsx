import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import SubmitLabel from '@/components/ui/SubmitLabel'
import TextField from '@/components/ui/TextField'
import { signInTexts } from '@/data/auth'
import { signIn } from '@/lib/api/auth'
import { ApiError } from '@/lib/api/client'
import { queryKeys } from '@/lib/api/queryKeys'
import { describeAuthError } from '@/logic/auth/apiError/apiError'
import { isSignInSubmitDisabled } from '@/logic/auth/submit/submit'
import { signInSchema, type SignInFormValues } from '@/logic/auth/validation/validation'

function SignInForm() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const signInMutation = useMutation({
    mutationFn: signIn,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.session })
      await navigate('/', { state: { arrivalAction: 'signIn' } })
    },
  })

  const { register, handleSubmit, watch } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
  })

  const values = watch()

  // Aucun format n'est vérifié au signin (RM20) : seul le serveur tranche (RM13).
  const serverError = signInMutation.error
    ? describeAuthError(
        signInMutation.error instanceof ApiError ? signInMutation.error.code : null,
        signInMutation.error instanceof ApiError ? signInMutation.error.apiMessage : null,
      )
    : null

  const clearServerError = () => {
    if (signInMutation.isError) signInMutation.reset()
  }

  return (
    <form
      noValidate
      className="flex w-full flex-col items-center gap-8"
      onSubmit={handleSubmit((submitted) => signInMutation.mutate(submitted))}
    >
      <TextField
        id="signin-email"
        type="email"
        autoComplete="email"
        label={signInTexts.fields.email.label}
        placeholder={signInTexts.fields.email.placeholder}
        {...register('email', { onChange: clearServerError })}
      />
      <TextField
        id="signin-password"
        type="password"
        autoComplete="current-password"
        label={signInTexts.fields.password.label}
        {...register('password', { onChange: clearServerError })}
      />
      {/* Le signin a 1 champ de moins que le signup : la maquette réserve sa place pour
          que les 2 cartes gardent la même hauteur. */}
      <div className="h-[65px] w-full shrink-0" />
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
  )
}

export default SignInForm
