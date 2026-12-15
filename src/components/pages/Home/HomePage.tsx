import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LogOutIcon } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { toast } from 'sonner'

import { cn } from 'cn'

import { Button, buttonVariants } from '@/components/ui/button'
import Layout from '@/components/ui/Layout'
import { homeTexts } from '@/data/home'
import { getSession, signOut } from '@/lib/api/auth'
import { queryKeys } from '@/lib/api/queryKeys'
import { composeArrivalToast, type AuthAction } from '@/logic/auth/toast/toast'
import { composeGreeting } from '@/logic/greeting/greeting'

export type HomeArrivalState = { arrivalAction: AuthAction } | null

function HomePage() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const location = useLocation()

  const sessionQuery = useQuery({
    queryKey: queryKeys.session,
    queryFn: getSession,
    retry: false,
  })

  const firstName = sessionQuery.isSuccess
    ? (sessionQuery.data?.user.name ?? null)
    : null

  const signOutMutation = useMutation({
    mutationFn: signOut,
    onSettled: () => queryClient.invalidateQueries({ queryKey: queryKeys.session }),
  })

  const arrivalAction = (location.state as HomeArrivalState)?.arrivalAction ?? null

  useEffect(() => {
    if (!arrivalAction || !firstName) return

    // L'identifiant évite 2 toasts quand StrictMode rejoue l'effet en développement.
    toast.success(composeArrivalToast(arrivalAction, firstName), { id: 'arrival' })

    // L'information de provenance a servi : on la retire de l'entrée d'historique pour
    // qu'un rechargement ou un retour navigateur ne refasse pas apparaître le toast
    // (RM24, RM25).
    void navigate('.', { replace: true, state: null })
  }, [arrivalAction, firstName, navigate])

  const greeting = firstName ? composeGreeting(firstName) : null

  const headerAction = firstName ? (
    <Button
      variant="tertiary"
      size="navIcon"
      disabled={signOutMutation.isPending}
      onClick={() => signOutMutation.mutate()}
    >
      <LogOutIcon />
      {homeTexts.signOut}
    </Button>
  ) : (
    <>
      <Link
        to="/signin"
        className={cn(buttonVariants({ variant: 'brandOutline', size: 'nav' }))}
      >
        {homeTexts.signIn}
      </Link>
      <Link to="/signup" className={cn(buttonVariants({ variant: 'brand', size: 'nav' }))}>
        {homeTexts.signUp}
      </Link>
    </>
  )

  // Tant que la session n'a pas répondu, l'accueil ne tranche pas entre visiteur et
  // connecté : il afficherait l'état visiteur avant de basculer.
  if (sessionQuery.isPending) {
    return <Layout />
  }

  return (
    <Layout headerAction={headerAction}>
      <div className="flex w-full flex-col items-center gap-3 px-6 py-section text-center md:px-[200px]">
        <h1 className="text-[48px] leading-[57.6px] font-bold text-ink">
          {greeting ? greeting.lead : homeTexts.visitorTitle}
          <span className="text-brand-accent">
            {greeting ? greeting.accent : homeTexts.visitorTitleAccent}
          </span>
        </h1>
        <p
          className={cn(
            'text-lg leading-7 text-grey-blue',
            // Le brut donne 504px à l'accueil connecté et 544px au visiteur.
            greeting ? 'max-w-[504px]' : 'max-w-[544px]',
          )}
        >
          {greeting ? homeTexts.memberSubtitle : homeTexts.visitorSubtitle}
        </p>
      </div>
    </Layout>
  )
}

export default HomePage
