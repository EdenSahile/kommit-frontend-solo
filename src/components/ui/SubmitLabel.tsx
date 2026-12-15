import { Loader2Icon } from 'lucide-react'

// Pendant l'appel, le libellé laisse place au spinner ; le texte d'état reste dans l'arbre
// d'accessibilité sans être visible (RM17).
function SubmitLabel({
  isPending,
  label,
  pendingLabel,
}: {
  isPending: boolean
  label: string
  pendingLabel: string
}) {
  if (!isPending) return label

  return (
    <>
      <Loader2Icon className="size-4 animate-spin" />
      <span className="sr-only">{pendingLabel}</span>
    </>
  )
}

export default SubmitLabel
