import type { FC } from 'react'
import type { Indicator } from '../models/olympics'
import { IndicatorCard } from './IndicatorCard'

interface HeaderComponentProps {
  title: string
  indicators: Indicator[]
}

// En-tête réutilisable : un titre + la liste des indicateurs
export const HeaderComponent: FC<HeaderComponentProps> = ({ title, indicators }) => {
  return (
    <header className="page-header">
      <h1 className="page-title">{title}</h1>
      <ul className="indicators">
        {indicators.map((indicator) => (
          <IndicatorCard key={indicator.id} indicator={indicator} />
        ))}
      </ul>
    </header>
  )
}
