import { useQuery } from '@tanstack/react-query'

import ConnectionCheck, {
  type ConnectionStatus,
} from '@/components/pages/Health/ConnectionCheck'
import PageShell from '@/components/ui/PageShell'
import { getDbHealth, getHealth } from '@/lib/api/health'
import { queryKeys } from '@/lib/api/queryKeys'
import { healthTexts } from '@/data/home'

function HealthPage() {
  const serverCheck = useQuery({
    queryKey: queryKeys.health,
    queryFn: getHealth,
    enabled: false,
  })

  const databaseCheck = useQuery({
    queryKey: queryKeys.dbHealth,
    queryFn: getDbHealth,
    enabled: false,
  })

  let serverStatus: ConnectionStatus = 'idle'
  let serverDetail = ''

  if (serverCheck.isError) {
    serverStatus = 'ko'
    serverDetail = healthTexts.serverUnreachable
  } else if (serverCheck.data) {
    serverStatus = 'ok'
    serverDetail = healthTexts.serverOk(serverCheck.data.uptime)
  }

  let databaseStatus: ConnectionStatus = 'idle'
  let databaseDetail = ''

  if (databaseCheck.isError) {
    databaseStatus = 'ko'
    databaseDetail = healthTexts.serverUnreachable
  } else if (databaseCheck.data?.status === 'ok') {
    databaseStatus = 'ok'
    databaseDetail = healthTexts.databaseOk(databaseCheck.data.latencyMs)
  } else if (databaseCheck.data?.status === 'ko') {
    databaseStatus = 'ko'
    databaseDetail = healthTexts.databaseUnreachable
  }

  return (
    <PageShell>
      <div className="flex w-full max-w-3xl flex-col gap-8 px-6 py-[60px]">
        <div>
          <h1 className="text-2xl font-semibold text-ink">{healthTexts.title}</h1>
          <p className="text-grey-blue">{healthTexts.subtitle}</p>
        </div>

        <div className="flex flex-col gap-4">
          <ConnectionCheck
            label={healthTexts.checkServer}
            isChecking={serverCheck.isFetching}
            status={serverStatus}
            detail={serverDetail}
            onCheck={() => serverCheck.refetch()}
          />

          <ConnectionCheck
            label={healthTexts.checkDatabase}
            isChecking={databaseCheck.isFetching}
            status={databaseStatus}
            detail={databaseDetail}
            onCheck={() => databaseCheck.refetch()}
          />
        </div>
      </div>
    </PageShell>
  )
}

export default HealthPage
