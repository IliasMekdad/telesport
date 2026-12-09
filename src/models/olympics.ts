// Une participation d'un pays à une édition des Jeux Olympiques
export interface Participation {
  id: number
  year: number
  city: string
  medalsCount: number
  athleteCount: number
}

// Un pays et toutes ses participations
export interface Olympic {
  id: number
  country: string
  participations: Participation[]
}

// Un indicateur affiché en haut de page (un libellé + une valeur)
export interface Indicator {
  id: string
  label: string
  value: number | string
}
