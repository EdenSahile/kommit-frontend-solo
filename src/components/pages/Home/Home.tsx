import { useQuery } from '@tanstack/react-query'

import ConnectionCheck, {
  type ConnectionStatus,
} from '@/components/pages/Home/ConnectionCheck'
import { getDbHealth, getHealth } from '@/lib/api/health'
import { queryKeys } from '@/lib/api/queryKeys'

function Home() {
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
    serverDetail = 'Serveur injoignable'
  } else if (serverCheck.data) {
    serverStatus = 'ok'
    serverDetail = `Serveur OK, en ligne depuis ${serverCheck.data.uptime} s`
  }

  let databaseStatus: ConnectionStatus = 'idle'
  let databaseDetail = ''

  if (databaseCheck.isError) {
    databaseStatus = 'ko'
    databaseDetail = 'Serveur injoignable'
  } else if (databaseCheck.data?.status === 'ok') {
    databaseStatus = 'ok'
    databaseDetail = `Base OK, ${databaseCheck.data.latencyMs} ms`
  } else if (databaseCheck.data?.status === 'ko') {
    databaseStatus = 'ko'
    databaseDetail = 'Base injoignable'
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-8 p-8">
      <div>
        <h1 className="text-2xl font-semibold">kommit</h1>
        <p className="text-muted-foreground">Vérification des connexions au backend</p>
      </div>

      <div className="flex flex-col gap-4">
        <ConnectionCheck
          label="Vérifier le serveur"
          isChecking={serverCheck.isFetching}
          status={serverStatus}
          detail={serverDetail}
          onCheck={() => serverCheck.refetch()}
        />

        <ConnectionCheck
          label="Vérifier la base de données"
          isChecking={databaseCheck.isFetching}
          status={databaseStatus}
          detail={databaseDetail}
          onCheck={() => databaseCheck.refetch()}
        />
      </div>
    </main>
  )
}

export default Home
