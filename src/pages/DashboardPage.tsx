import type { FC } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import type { Indicator } from '../models/olympics'
import { useData, getEditionsCount } from '../hooks/useData'
import { HeaderComponent } from '../components/HeaderComponent'
import { MedalChart } from '../components/MedalChart'
import { Loader } from '../components/Loader'
import { StatusMessage } from '../components/StatusMessage'

// Page d'accueil (smart) : récupère les données et assemble les composants
export const DashboardPage: FC = () => {
  const { olympics, loading, error } = useData()
  const navigate = useNavigate()

  if (loading) return <Loader />
  if (error) return <StatusMessage message={error} />
  if (olympics.length === 0) return <StatusMessage message="No data" />

  const indicators: Indicator[] = [
    { id: 'editions', label: 'Number of JOs', value: getEditionsCount(olympics) },
    { id: 'countries', label: 'Number of countries', value: olympics.length },
  ]

  return (
    <main className="page">
      <HeaderComponent title="Medals per Country" indicators={indicators} />

      <p className="intro">
        Discover how each country performed at the Olympic Games.
        Click on a country to see its details.
      </p>

      <section className="chart-card">
        <MedalChart
          olympics={olympics}
          onSelectCountry={(countryId) => navigate(`/country/${countryId}`)}
        />
      </section>

      {/* Liens vers chaque pays : utiles au clavier et sur mobile */}
      <nav className="country-list" aria-label="Countries list">
        <ul>
          {olympics.map((o) => (
            <li key={o.id}>
              <Link to={`/country/${o.id}`}>{o.country}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  )
}
