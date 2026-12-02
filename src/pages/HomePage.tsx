import type { FC } from 'react'
import { useNavigate } from 'react-router-dom'
import type { IndicatorItem } from '../models/olympics'
import { useOlympicsData, getEditionsCount } from '../hooks/useOlympicsData'
import { IndicatorCard } from '../components/IndicatorCard'
import { MedalChart } from '../components/MedalChart'

export const HomePage: FC = () => {
  const { countries, loading } = useOlympicsData()
  const navigate = useNavigate()

  if (loading) {
    return <p className="message">Chargement...</p>
  }

  const indicators: IndicatorItem[] = [
    { id: 'countries', label: 'Pays participants', value: countries.length },
    { id: 'editions', label: 'Éditions des JO', value: getEditionsCount(countries) },
  ]

  // Clic sur une part du camembert -> page détail du pays (avec son id)
  const handleSelectCountry = (countryId: number) => {
    navigate(`/country/${countryId}`)
  }

  return (
    <main className="page">
      <h1 className="page-title">Historique des Jeux Olympiques - TéléSport</h1>
      <p className="intro">
        Bienvenue sur la page dédiée à l'historique des Jeux Olympiques.
        Explorez les performances des pays au fil des années.
      </p>

      <section className="indicators">
        {indicators.map((indicator) => (
          <IndicatorCard key={indicator.id} indicator={indicator} />
        ))}
      </section>

      <section className="chart-section">
        <MedalChart countries={countries} onSelectCountry={handleSelectCountry} />
      </section>

      <p className="hint">Cliquez sur un pays pour voir ses détails</p>
    </main>
  )
}
