import type { FC } from 'react'

// Affiché pendant le chargement des données
export const Loader: FC = () => {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true"></span>
      <p>Chargement des données...</p>
    </div>
  )
}
