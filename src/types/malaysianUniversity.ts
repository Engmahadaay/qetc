export type MalaysianUniversity = {
  id: string
  name: string
  location: string
  /** One–two lines for cards */
  shortDescription: string
  /** Longer copy for the detail page */
  about: string[]
  /** Official-style logo from a stable host (e.g. Wikimedia); null uses initials */
  logoUrl: string | null
  logoInitials: string
  /** Campus or landmark image */
  imageUrl: string
  websiteUrl: string
  kind: 'Public' | 'Private' | 'Foreign branch campus'
}
