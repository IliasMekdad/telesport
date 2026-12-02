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
import type { Country } from '../models/olympics'
import { getTotalMedals } from '../hooks/useOlympicsData'

ChartJS.register(ArcElement, Tooltip, Legend)

interface MedalChartProps {
  countries: Country[]
  onSelectCountry: (countryId: number) => void
}

const COLORS = [
  'rgba(255, 99, 132, 0.75)',
  'rgba(54, 162, 235, 0.75)',
  'rgba(255, 206, 86, 0.75)',
  'rgba(75, 192, 192, 0.75)',
  'rgba(153, 102, 255, 0.75)',
]

export const MedalChart: FC<MedalChartProps> = ({ countries, onSelectCountry }) => {
  const data = {
    labels: countries.map((c) => c.name),
    datasets: [
      {
        label: 'Total des medailles',
        data: countries.map((c) => getTotalMedals(c)),
        backgroundColor: COLORS,
        borderWidth: 1,
      },
    ],
  }

  const options: ChartOptions<'pie'> = {
    responsive: true,
    maintainAspectRatio: false,
    onClick: (_event: ChartEvent, elements: ActiveElement[]) => {
      if (elements.length === 0) return
      const chosen = countries[elements[0].index]
      if (chosen) onSelectCountry(chosen.id)
    },
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#f9fafb' },
      },
    },
  }

  return <div className="chart-box"><Pie data={data} options={options} /></div>
}
