import { useEffect, useState } from 'react'
import type { Olympic } from '../models/olympics'

// Données simulées : plus tard, elles viendront d'une API REST
const OLYMPICS: Olympic[] = [
  {
    id: 1,
    country: 'États-Unis',
    participations: [
      { id: 1, year: 2020, city: 'Tokyo', medalsCount: 113, athleteCount: 613 },
      { id: 2, year: 2016, city: 'Rio', medalsCount: 121, athleteCount: 555 },
      { id: 3, year: 2012, city: 'Londres', medalsCount: 104, athleteCount: 530 },
      { id: 4, year: 2008, city: 'Pékin', medalsCount: 112, athleteCount: 596 },
      { id: 5, year: 2004, city: 'Athènes', medalsCount: 101, athleteCount: 533 },
    ],
  },
  {
    id: 2,
    country: 'Chine',
    participations: [
      { id: 6, year: 2020, city: 'Tokyo', medalsCount: 88, athleteCount: 431 },
      { id: 7, year: 2016, city: 'Rio', medalsCount: 70, athleteCount: 413 },
      { id: 8, year: 2012, city: 'Londres', medalsCount: 88, athleteCount: 396 },
      { id: 9, year: 2008, city: 'Pékin', medalsCount: 100, athleteCount: 639 },
      { id: 10, year: 2004, city: 'Athènes', medalsCount: 63, athleteCount: 407 },
    ],
  },
  {
    id: 3,
    country: 'Japon',
    participations: [
      { id: 11, year: 2020, city: 'Tokyo', medalsCount: 58, athleteCount: 582 },
      { id: 12, year: 2016, city: 'Rio', medalsCount: 41, athleteCount: 338 },
      { id: 13, year: 2012, city: 'Londres', medalsCount: 38, athleteCount: 293 },
      { id: 14, year: 2008, city: 'Pékin', medalsCount: 25, athleteCount: 351 },
      { id: 15, year: 2004, city: 'Athènes', medalsCount: 37, athleteCount: 312 },
    ],
  },
  {
    id: 4,
    country: 'Grande-Bretagne',
    participations: [
      { id: 16, year: 2020, city: 'Tokyo', medalsCount: 65, athleteCount: 376 },
      { id: 17, year: 2016, city: 'Rio', medalsCount: 67, athleteCount: 366 },
      { id: 18, year: 2012, city: 'Londres', medalsCount: 65, athleteCount: 541 },
      { id: 19, year: 2008, city: 'Pékin', medalsCount: 51, athleteCount: 312 },
      { id: 20, year: 2004, city: 'Athènes', medalsCount: 30, athleteCount: 264 },
    ],
  },
  {
    id: 5,
    country: 'France',
    participations: [
      { id: 21, year: 2020, city: 'Tokyo', medalsCount: 33, athleteCount: 378 },
      { id: 22, year: 2016, city: 'Rio', medalsCount: 42, athleteCount: 401 },
      { id: 23, year: 2012, city: 'Londres', medalsCount: 34, athleteCount: 330 },
      { id: 24, year: 2008, city: 'Pékin', medalsCount: 41, athleteCount: 323 },
      { id: 25, year: 2004, city: 'Athènes', medalsCount: 33, athleteCount: 308 },
    ],
  },
]

// Fait semblant d'appeler une API : renvoie les données après 500 ms.
// Avec une vraie API, on remplacera juste cette fonction par un fetch().
function fetchOlympics(): Promise<Olympic[]> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(OLYMPICS), 500)
  })
}

// Calculs (en dehors de l'affichage)
export function getTotalMedals(olympic: Olympic): number {
  return olympic.participations.reduce((sum, p) => sum + p.medalsCount, 0)
}

export function getTotalAthletes(olympic: Olympic): number {
  return olympic.participations.reduce((sum, p) => sum + p.athleteCount, 0)
}

// Nombre d'éditions des JO = nombre d'années différentes
export function getEditionsCount(olympics: Olympic[]): number {
  const years = new Set<number>()
  olympics.forEach((o) => o.participations.forEach((p) => years.add(p.year)))
  return years.size
}

// Le hook unique qui donne les données et leur état de chargement
export function useData() {
  const [olympics, setOlympics] = useState<Olympic[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isActive = true // évite de mettre à jour une page déjà quittée

    fetchOlympics()
      .then((data) => {
        if (isActive) setOlympics(data)
      })
      .catch(() => {
        if (isActive) setError('Impossible de charger les données.')
      })
      .finally(() => {
        if (isActive) setLoading(false)
      })

    return () => {
      isActive = false
    }
  }, [])

  const getOlympicById = (id: number): Olympic | undefined =>
    olympics.find((o) => o.id === id)

  return { olympics, loading, error, getOlympicById }
}
