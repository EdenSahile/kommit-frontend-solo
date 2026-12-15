import { CircleAlertIcon, CircleCheckIcon, LoaderCircleIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'

export type ConnectionStatus = 'idle' | 'ok' | 'ko'

type ConnectionCheckProps = {
  label: string
  isChecking: boolean
  status: ConnectionStatus
  detail: string
  onCheck: () => void
}

function ConnectionCheck({ label, isChecking, status, detail, onCheck }: ConnectionCheckProps) {
  return (
    <div className="flex items-center gap-4">
      <Button onClick={onCheck} disabled={isChecking} className="w-64">
        {isChecking && <LoaderCircleIcon className="animate-spin" />}
        {label}
      </Button>

      {status === 'ok' && (
        <span className="flex items-center gap-2 text-emerald-600">
          <CircleCheckIcon className="size-4" />
          {detail}
        </span>
      )}

      {status === 'ko' && (
        <span className="text-destructive flex items-center gap-2">
          <CircleAlertIcon className="size-4" />
          {detail}
        </span>
      )}
    </div>
  )
}

export default ConnectionCheck
