import type { FC } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { IndicatorItem } from '../models/olympics'
import { useOlympicsData, getTotalMedals, getTotalAthletes } from '../hooks/useOlympicsData'
import { IndicatorCard } from '../components/IndicatorCard'
import { MedalLineChart } from '../components/MedalLineChart'

export const CountryDetailPage: FC = () => {
  const { id } = useParams()
  const { loading, getCountryById } = useOlympicsData()

  if (loading) {
    return <p className="message">Chargement...</p>
  }

  // L'id de l'URL est une chaîne -> on le convertit en nombre
  const country = getCountryById(Number(id))

  if (!country) {
    return (
      <main className="page">
        <p className="message">Pays introuvable.</p>
        <Link to="/" className="back-link">← Retour à l'accueil</Link>
      </main>
    )
  }

  const indicators: IndicatorItem[] = [
    { id: 'participations', label: 'Participations', value: country.participations.length },
    { id: 'medals', label: 'Total médailles', value: getTotalMedals(country) },
    { id: 'athletes', label: 'Total athlètes', value: getTotalAthletes(country) },
  ]

  return (
    <main className="page">
      <Link to="/" className="back-link">← Retour à l'accueil</Link>
      <h1 className="page-title">{country.name}</h1>

      <section className="indicators">
        {indicators.map((indicator) => (
          <IndicatorCard key={indicator.id} indicator={indicator} />
        ))}
      </section>

      <section className="chart-section">
        <MedalLineChart participations={country.participations} />
      </section>

      <p className="hint">Données des 5 dernières éditions des Jeux Olympiques</p>
    </main>
  )
}
