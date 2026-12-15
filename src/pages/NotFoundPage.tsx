import type { FC } from 'react'
import { BackButton } from '../components/BackButton'

// Page d'erreur 404 : adresse inconnue ou pays inexistant
export const NotFoundPage: FC = () => {
  return (
    <main className="page">
      <div className="status-message" role="alert">
        <h1 className="page-title">404</h1>
        <p>Oups, cette page n'existe pas.</p>
        <BackButton />
      </div>
    </main>
  )
}
