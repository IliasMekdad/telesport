import type { FC } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
  type ChartOptions,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import type { Participation } from '../models/olympics'
import { LINE_COLOR, AXIS_COLOR } from '../constants/chartColors'

ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend)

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
        label: 'Nombre de médailles',
        data: sorted.map((p) => p.medalsCount),
        borderColor: LINE_COLOR,
        backgroundColor: LINE_COLOR,
        tension: 0.3,
      },
    ],
  }

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: { title: { display: true, text: 'Années', color: AXIS_COLOR }, ticks: { color: AXIS_COLOR } },
      y: { title: { display: true, text: 'Médailles', color: AXIS_COLOR }, ticks: { color: AXIS_COLOR } },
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
