import { useQuery } from '@tanstack/react-query'
import { CircleAlertIcon, LoaderCircleIcon } from 'lucide-react'
import { useEffect, useState } from 'react'

import { serverStatusTexts } from '@/data/serverStatus'
import { getHealth } from '@/lib/api/health'
import { queryKeys } from '@/lib/api/queryKeys'
import {
  describeServerStatus,
  WAKING_THRESHOLD_MS,
} from '@/logic/serverStatus/serverStatus'

function ServerStatusBanner() {
  const [isSlowToAnswer, setIsSlowToAnswer] = useState(false)

  const serverCheck = useQuery({
    queryKey: queryKeys.serverStatus,
    queryFn: getHealth,
    staleTime: Infinity,
  })

  useEffect(() => {
    const timer = setTimeout(() => setIsSlowToAnswer(true), WAKING_THRESHOLD_MS)

    return () => clearTimeout(timer)
  }, [])

  const status = describeServerStatus({
    isError: serverCheck.isError,
    isSuccess: serverCheck.isSuccess,
    isSlowToAnswer,
  })

  if (status === 'online' || status === 'unknown') {
    return null
  }

  const isSuspended = status === 'suspended'

  return (
    <div
      role="status"
      className={`flex w-full items-center justify-center gap-3 px-6 py-3 text-sm ${
        isSuspended
          ? 'bg-destructive/10 text-destructive'
          : 'bg-amber-50 text-amber-800'
      }`}
    >
      {isSuspended ? (
        <CircleAlertIcon className="size-4 shrink-0" />
      ) : (
        <LoaderCircleIcon className="size-4 shrink-0 animate-spin" />
      )}
      <p className="max-w-3xl">
        {isSuspended ? serverStatusTexts.suspended : serverStatusTexts.waking}
      </p>
    </div>
  )
}

export default ServerStatusBanner
