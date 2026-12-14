export type ProgramCategory =
  | 'IT'
  | 'Business'
  | 'Medicine'
  | 'Engineering'
  | 'Education'
  | 'Arts'
  | 'Science'
  | 'Law'
  | 'Hospitality'

export type DegreeLevel = 'Diploma' | 'Bachelor' | 'Master' | 'PhD'

export type ApplicationStatus =
  | 'draft'
  | 'submitted'
  | 'pending'
  | 'review'
  | 'under_review'
  | 'accepted'
  | 'rejected'

export type University = {
  id: string
  name: string
  location: string
  logoText: string
  description: string
  /** Official site when sourced from Malaysian directory data */
  websiteUrl?: string
}

export type Program = {
  id: string
  universityId: string
  name: string
  description: string
  duration: string
  category: ProgramCategory
  degreeLevel: DegreeLevel
  /** Longer copy for detail views and modals */
  fullDescription?: string
  universityWebsite?: string
  applyLink?: string
}

/** Resolved row for program cards (denormalized display fields). */
export type ProgramWithUniversity = Program & {
  programName: string
  universityName: string
  /** Logo image URL or empty when using initials fallback */
  universityLogo: string
}

export type ApplicationDocument = {
  id: string
  name: string
  url?: string
  storagePath?: string
}

export type Application = {
  id: string
  userId: string
  createdAt: string
  status: ApplicationStatus
  personalInfo: {
    fullName: string
    email: string
    phone?: string
    country?: string
    city?: string
  }
  universityId: string
  programId: string
  documents: ApplicationDocument[]
}

