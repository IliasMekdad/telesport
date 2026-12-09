import type { FC } from 'react'
import { Link } from 'react-router-dom'

// Bouton "Retour" vers le tableau de bord
export const BackButton: FC = () => {
  return (
    <Link to="/" className="back-button" aria-label="Retour au tableau de bord">
      ← Retour
    </Link>
  )
}
