import { useEffect, useState } from 'react'
import type { Country } from '../models/olympics'

const INITIAL_DATA: Country[] = [
  {
    id: 1,
    name: 'Etats-Unis',
    participations: [
      { id: 1, year: 2020, city: 'Tokyo', medalsCount: 113, athleteCount: 613 },
      { id: 2, year: 2016, city: 'Rio', medalsCount: 121, athleteCount: 555 },
      { id: 3, year: 2012, city: 'Londres', medalsCount: 104, athleteCount: 530 },
      { id: 4, year: 2008, city: 'Pekin', medalsCount: 112, athleteCount: 596 },
      { id: 5, year: 2004, city: 'Athenes', medalsCount: 101, athleteCount: 533 },
    ],
  },
  {
    id: 2,
    name: 'Chine',
    participations: [
      { id: 6, year: 2020, city: 'Tokyo', medalsCount: 88, athleteCount: 431 },
      { id: 7, year: 2016, city: 'Rio', medalsCount: 70, athleteCount: 413 },
      { id: 8, year: 2012, city: 'Londres', medalsCount: 88, athleteCount: 396 },
      { id: 9, year: 2008, city: 'Pekin', medalsCount: 100, athleteCount: 639 },
      { id: 10, year: 2004, city: 'Athenes', medalsCount: 63, athleteCount: 407 },
    ],
  },
  {
    id: 3,
    name: 'Japon',
    participations: [
      { id: 11, year: 2020, city: 'Tokyo', medalsCount: 58, athleteCount: 582 },
      { id: 12, year: 2016, city: 'Rio', medalsCount: 41, athleteCount: 338 },
      { id: 13, year: 2012, city: 'Londres', medalsCount: 38, athleteCount: 293 },
      { id: 14, year: 2008, city: 'Pekin', medalsCount: 25, athleteCount: 351 },
      { id: 15, year: 2004, city: 'Athenes', medalsCount: 37, athleteCount: 312 },
    ],
  },
  {
    id: 4,
    name: 'Grande-Bretagne',
    participations: [
      { id: 16, year: 2020, city: 'Tokyo', medalsCount: 65, athleteCount: 376 },
      { id: 17, year: 2016, city: 'Rio', medalsCount: 67, athleteCount: 366 },
      { id: 18, year: 2012, city: 'Londres', medalsCount: 65, athleteCount: 541 },
      { id: 19, year: 2008, city: 'Pekin', medalsCount: 51, athleteCount: 312 },
      { id: 20, year: 2004, city: 'Athenes', medalsCount: 30, athleteCount: 264 },
    ],
  },
  {
    id: 5,
    name: 'France',
    participations: [
      { id: 21, year: 2020, city: 'Tokyo', medalsCount: 33, athleteCount: 378 },
      { id: 22, year: 2016, city: 'Rio', medalsCount: 42, athleteCount: 401 },
      { id: 23, year: 2012, city: 'Londres', medalsCount: 34, athleteCount: 330 },
      { id: 24, year: 2008, city: 'Pekin', medalsCount: 41, athleteCount: 323 },
      { id: 25, year: 2004, city: 'Athenes', medalsCount: 33, athleteCount: 308 },
    ],
  },
]

export function getTotalMedals(country: Country): number {
  return country.participations.reduce((sum, p) => sum + p.medalsCount, 0)
}

export function getTotalAthletes(country: Country): number {
  return country.participations.reduce((sum, p) => sum + p.athleteCount, 0)
}

// Nombre d'éditions des JO = nombre d'années différentes dans toutes les participations
export function getEditionsCount(countries: Country[]): number {
  const years = new Set<number>()
  countries.forEach((c) => c.participations.forEach((p) => years.add(p.year)))
  return years.size
}

export function useOlympicsData() {
  const [countries, setCountries] = useState<Country[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setCountries(INITIAL_DATA)
      setLoading(false)
    }, 300)
    return () => window.clearTimeout(timer)
  }, [])

  const getCountryById = (id: number): Country | undefined =>
    countries.find((c) => c.id === id)

  return { countries, loading, getCountryById }
}
