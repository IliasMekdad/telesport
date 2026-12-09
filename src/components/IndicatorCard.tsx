import type { FC } from 'react'
import type { Indicator } from '../models/olympics'

interface IndicatorCardProps {
  indicator: Indicator
}

// Une carte : un libellé et une valeur
export const IndicatorCard: FC<IndicatorCardProps> = ({ indicator }) => {
  return (
    <li className="indicator-card">
      <span className="indicator-label">{indicator.label}</span>
      <span className="indicator-value">{indicator.value}</span>
    </li>
  )
}
