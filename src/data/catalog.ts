import type { Program, ProgramCategory, University } from '../types'
import { malaysianUniversities } from './malaysianUniversities'
import { MALAYSIAN_PROGRAM_SEEDS, seedToProgram } from './malaysianPrograms'

export const universities: University[] = malaysianUniversities.map((u) => ({
  id: u.id,
  name: u.name,
  location: u.location,
  logoText: u.logoInitials,
  description: u.shortDescription,
  websiteUrl: u.websiteUrl,
}))

export const categories: ProgramCategory[] = [
  'IT',
  'Business',
  'Medicine',
  'Engineering',
  'Education',
  'Arts',
  'Science',
  'Law',
  'Hospitality',
]

const uniSite = (id: string) =>
  malaysianUniversities.find((u) => u.id === id)?.websiteUrl ?? ''

export const programs: Program[] = MALAYSIAN_PROGRAM_SEEDS.map((seed) =>
  seedToProgram(seed, uniSite(seed.universityId)),
)

export function getUniversity(id: string): University | undefined {
  return universities.find((u) => u.id === id)
}

export function getProgram(id: string): Program | undefined {
  return programs.find((p) => p.id === id)
}

export function programsForUniversity(universityId: string): Program[] {
  return programs.filter((p) => p.universityId === universityId)
}
