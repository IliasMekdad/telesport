import type { FC } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  type ChartOptions,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import type { Participation } from '../models/olympics'
import { LINE_COLOR, AXIS_COLOR, TOOLTIP_COLOR } from '../constants/chartColors'

ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, Tooltip)

interface MedalLineChartProps {
  participations: Participation[]
}

// Courbe : médailles du pays à chaque édition des JO
export const MedalLineChart: FC<MedalLineChartProps> = ({ participations }) => {
  // Copie triée par année, de la plus ancienne à la plus récente
  const sorted = [...participations].sort((a, b) => a.year - b.year)

  const data = {
    labels: sorted.map((p) => p.year.toString()),
    datasets: [
      {
        label: 'Médailles',
        data: sorted.map((p) => p.medalsCount),
        borderColor: LINE_COLOR,
        backgroundColor: LINE_COLOR,
        borderWidth: 2,
      },
    ],
  }

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: { backgroundColor: TOOLTIP_COLOR, displayColors: false },
    },
    scales: {
      x: {
        title: { display: true, text: 'Dates', color: AXIS_COLOR, font: { size: 20 } },
        ticks: { color: AXIS_COLOR },
      },
      y: {
        ticks: { color: AXIS_COLOR },
        grid: { display: false },
      },
    },
  }

  // Description texte du graphique pour les lecteurs d'écran
  const description =
    'Courbe du nombre de médailles par édition : ' +
    sorted.map((p) => `${p.year} ${p.medalsCount}`).join(', ')

  return (
    <div className="chart-box">
      <Line data={data} options={options} role="img" aria-label={description} />
    </div>
  )
}
