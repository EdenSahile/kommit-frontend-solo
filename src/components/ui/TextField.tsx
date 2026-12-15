import type { ComponentProps } from 'react'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

type TextFieldProps = ComponentProps<'input'> & {
  id: string
  label: string
  error?: string
}

function TextField({ id, label, error, ...inputProps }: TextFieldProps) {
  const errorId = `${id}-error`

  return (
    <div className="flex w-full flex-col items-start gap-1.5">
      <Label
        htmlFor={id}
        className="text-xs leading-4 font-semibold tracking-[0.6px] text-ink-soft uppercase"
      >
        {label}
      </Label>
      <Input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />
      {error ? (
        <p id={errorId} role="alert" className="w-full text-xs text-warning">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export default TextField
