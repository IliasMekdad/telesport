export interface Participation {
  id: number
  year: number
  city: string
  medalsCount: number
  athleteCount: number
}

export interface Country {
  id: number
  name: string
  participations: Participation[]
}

export interface IndicatorItem {
  id: string
  label: string
  value: number | string
}
