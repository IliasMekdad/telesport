import type { FC } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import type { Indicator } from '../models/olympics'
import { useData, getTotalMedals, getTotalAthletes } from '../hooks/useData'
import { HeaderComponent } from '../components/HeaderComponent'
import { MedalLineChart } from '../components/MedalLineChart'
import { BackButton } from '../components/BackButton'
import { Loader } from '../components/Loader'
import { StatusMessage } from '../components/StatusMessage'

// Page détail d'un pays (smart) : lit l'id dans l'URL et retrouve le pays
export const CountryDetailPage: FC = () => {
  const { id } = useParams()
  const { loading, error, getOlympicById } = useData()

  if (loading) return <Loader />
  if (error) return <StatusMessage message={error} showBackButton />

  // L'id de l'URL est du texte -> on le transforme en nombre
  const olympic = getOlympicById(Number(id))

  // Pays inexistant -> redirection vers la page 404
  if (!olympic) {
    return <Navigate to="/not-found" replace />
  }
  if (olympic.participations.length === 0) {
    return <StatusMessage message="Aucune donnée" showBackButton />
  }

  const indicators: Indicator[] = [
    { id: 'participations', label: 'Nombre de participations', value: olympic.participations.length },
    { id: 'medals', label: 'Total des médailles', value: getTotalMedals(olympic) },
    { id: 'athletes', label: 'Total des athlètes', value: getTotalAthletes(olympic) },
  ]

  return (
    <main className="page">
      <BackButton />
      <HeaderComponent title={olympic.country} indicators={indicators} />

      <section className="chart-card">
        <MedalLineChart participations={olympic.participations} />
      </section>
    </main>
  )
}
