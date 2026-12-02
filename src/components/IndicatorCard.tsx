import type { FC } from 'react'
import type { IndicatorItem } from '../models/olympics'

interface IndicatorCardProps {
  indicator: IndicatorItem
}

export const IndicatorCard: FC<IndicatorCardProps> = ({ indicator }) => {
  return (
    <div className="indicator-card">
      <h3 className="indicator-label">{indicator.label}</h3>
      <p className="indicator-value">{indicator.value}</p>
    </div>
  )
}
