import type { FC } from 'react'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  type ChartOptions,
  type ChartEvent,
  type ActiveElement,
} from 'chart.js'
import { Pie } from 'react-chartjs-2'
import type { Olympic } from '../models/olympics'
import { getTotalMedals } from '../hooks/useData'
import { PIE_COLORS, AXIS_COLOR } from '../constants/chartColors'

ChartJS.register(ArcElement, Tooltip, Legend)

interface MedalChartProps {
  olympics: Olympic[]
  onSelectCountry: (countryId: number) => void
}

// Camembert : total des médailles par pays
export const MedalChart: FC<MedalChartProps> = ({ olympics, onSelectCountry }) => {
  const data = {
    labels: olympics.map((o) => o.country),
    datasets: [
      {
        label: 'Total des médailles',
        data: olympics.map((o) => getTotalMedals(o)),
        backgroundColor: PIE_COLORS,
        borderColor: '#ffffff',
        borderWidth: 2,
      },
    ],
  }

  const options: ChartOptions<'pie'> = {
    responsive: true,
    maintainAspectRatio: false,
    onClick: (_event: ChartEvent, elements: ActiveElement[]) => {
      if (elements.length === 0) return
      const chosen = olympics[elements[0].index]
      if (chosen) onSelectCountry(chosen.id)
    },
    plugins: {
      legend: { position: 'bottom', labels: { color: AXIS_COLOR } },
    },
  }

  // Description texte du graphique pour les lecteurs d'écran
  const description =
    'Camembert du nombre total de médailles par pays : ' +
    olympics.map((o) => `${o.country} ${getTotalMedals(o)}`).join(', ')

  return (
    <div className="chart-box">
      <Pie data={data} options={options} role="img" aria-label={description} />
    </div>
  )
}
