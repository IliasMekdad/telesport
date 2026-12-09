import type { FC } from 'react'
import { BackButton } from './BackButton'

interface StatusMessageProps {
  message: string
  showBackButton?: boolean
}

// Message affiché quand il n'y a pas de données ou en cas d'erreur
export const StatusMessage: FC<StatusMessageProps> = ({ message, showBackButton = false }) => {
  return (
    <main className="page">
      <div className="status-message" role="alert">
        <p>{message}</p>
        {showBackButton && <BackButton />}
      </div>
    </main>
  )
}
