import type { FC } from 'react'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  type ChartOptions,
  type ChartEvent,
  type ActiveElement,
} from 'chart.js'
import { Pie } from 'react-chartjs-2'
import type { Olympic } from '../models/olympics'
import { getTotalMedals } from '../hooks/useData'
import { PIE_COLORS, TOOLTIP_COLOR } from '../constants/chartColors'
import { pieLabelsPlugin } from '../utils/pieLabelsPlugin'

ChartJS.register(ArcElement, Tooltip)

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
    // Place autour du camembert pour écrire les noms des pays
    // (moins de place sur les petits écrans)
    layout: {
      padding: (context) =>
        context.chart.width < 500
          ? { top: 20, bottom: 20, left: 95, right: 95 }
          : { top: 40, bottom: 40, left: 130, right: 130 },
    },
    plugins: {
      tooltip: {
        backgroundColor: TOOLTIP_COLOR,
        displayColors: false,
        callbacks: { label: (item) => `🏅 ${item.parsed}` },
      },
    },
  }

  // Description texte du graphique pour les lecteurs d'écran
  const description =
    'Camembert du nombre total de médailles par pays : ' +
    olympics.map((o) => `${o.country} ${getTotalMedals(o)}`).join(', ')

  return (
    <div className="chart-box pie-box">
      <Pie
        data={data}
        options={options}
        plugins={[pieLabelsPlugin]}
        role="img"
        aria-label={description}
      />
    </div>
  )
}
