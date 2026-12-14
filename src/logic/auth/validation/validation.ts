export type SignUpFormValues = {
  name: string
  email: string
  password: string
}

export type SignInFormValues = {
  email: string
  password: string
}

export type SignUpFieldName = 'name' | 'email' | 'password'
export type SignInFieldName = 'email' | 'password'

export type SignUpFormatErrors = Partial<Record<SignUpFieldName, string>>
export type SignInFormatErrors = Partial<Record<SignInFieldName, string>>

export function validateSignUpFormat(_values: SignUpFormValues): SignUpFormatErrors {
  return {}
}

export function validateSignInFormat(_values: SignInFormValues): SignInFormatErrors {
  return {}
}
