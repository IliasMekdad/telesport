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

ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend)

interface MedalLineChartProps {
  participations: Participation[]
}

export const MedalLineChart: FC<MedalLineChartProps> = ({ participations }) => {
  const data = {
    labels: participations.map((p) => p.year.toString()),
    datasets: [
      {
        label: 'Nombre de médailles',
        data: participations.map((p) => p.medalsCount),
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.3,
      },
    ],
  }

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { color: '#f9fafb' } },
    },
    scales: {
      x: { ticks: { color: '#f9fafb' }, grid: { color: 'rgba(255, 255, 255, 0.1)' } },
      y: { ticks: { color: '#f9fafb' }, grid: { color: 'rgba(255, 255, 255, 0.1)' } },
    },
  }

  return (
    <div className="chart-box">
      <Line data={data} options={options} />
    </div>
  )
}
