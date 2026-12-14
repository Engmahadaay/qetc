import { malaysianUniversities } from './malaysianUniversities'
import type { DegreeLevel, Program, ProgramCategory, ProgramWithUniversity } from '../types'
import type { MalaysianUniversity } from '../types/malaysianUniversity'

export type ProgramSeed = {
  id: string
  universityId: string
  programName: string
  category: ProgramCategory
  degreeLevel: DegreeLevel
  duration: string
  description: string
  fullDescription: string
  applyLink?: string
  isTop?: boolean
  isTrending?: boolean
}

const uni = (id: string) => malaysianUniversities.find((u) => u.id === id)

function fd(
  school: string,
  program: string,
  body: string,
): string {
  return `${program} at ${school}. ${body}`
}

/**
 * 52+ academic programmes across Malaysian public and private institutions.
 * IDs are stable for routing, bookmarks, and applications.
 */
export const MALAYSIAN_PROGRAM_SEEDS: ProgramSeed[] = [
  {
    id: 'prog-my-001',
    universityId: 'university-of-malaya',
    programName: 'Bachelor of Computer Science',
    category: 'IT',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Algorithms, systems, and software engineering foundations for tech careers.',
    fullDescription: fd(
      'University of Malaya',
      'Bachelor of Computer Science',
      'Covers programming languages, data structures, operating systems, and AI fundamentals with research-led teaching and internship opportunities.',
    ),
    isTop: true,
    isTrending: true,
  },
  {
    id: 'prog-my-002',
    universityId: 'universiti-teknologi-malaysia',
    programName: 'Bachelor of Software Engineering',
    category: 'IT',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Industry-aligned software design, testing, DevOps, and secure development.',
    fullDescription: fd(
      'Universiti Teknologi Malaysia',
      'Bachelor of Software Engineering',
      'Focuses on requirements engineering, architecture, agile delivery, and capstone projects with industry partners.',
    ),
    isTop: true,
    isTrending: true,
  },
  {
    id: 'prog-my-003',
    universityId: 'asia-pacific-university',
    programName: 'Bachelor of Computer Science (Artificial Intelligence)',
    category: 'IT',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Machine learning, intelligent systems, and applied AI project work.',
    fullDescription: fd(
      'Asia Pacific University',
      'BSc Computer Science (Artificial Intelligence)',
      'Hands-on AI labs, data pipelines, and specialisations aligned to digital industry demand.',
    ),
    isTop: true,
    isTrending: true,
  },
  {
    id: 'prog-my-004',
    universityId: 'sunway-university',
    programName: 'Bachelor of Science (Data Science)',
    category: 'Science',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Statistics, programming, and analytics for evidence-based decisions.',
    fullDescription: fd(
      'Sunway University',
      'Bachelor of Science (Data Science)',
      'Builds skills in statistical modelling, big data tooling, and communication of insights to stakeholders.',
    ),
    isTop: true,
  },
  {
    id: 'prog-my-005',
    universityId: 'taylors-university',
    programName: 'Bachelor of Business Administration (Honours)',
    category: 'Business',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Strategy, finance, marketing, and leadership for global organisations.',
    fullDescription: fd(
      "Taylor's University",
      'Bachelor of Business Administration (Honours)',
      'Case-based learning, internships, and electives spanning entrepreneurship and digital business.',
    ),
    isTop: true,
  },
  {
    id: 'prog-my-006',
    universityId: 'university-of-malaya',
    programName: 'Bachelor of Medicine, Bachelor of Surgery (MBBS)',
    category: 'Medicine',
    degreeLevel: 'Bachelor',
    duration: '5 years',
    description: 'Clinical training integrated with biomedical sciences and community health.',
    fullDescription: fd(
      'University of Malaya',
      'MBBS',
      'Structured clinical placements, simulation, and pathways toward housemanship and specialisation.',
    ),
    isTop: true,
  },
  {
    id: 'prog-my-007',
    universityId: 'universiti-teknologi-malaysia',
    programName: 'Bachelor of Civil Engineering',
    category: 'Engineering',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Structures, geotechnics, transportation, and sustainable infrastructure.',
    fullDescription: fd(
      'Universiti Teknologi Malaysia',
      'Bachelor of Civil Engineering',
      'Laboratory work, design projects, and site exposure aligned to professional engineer competencies.',
    ),
    isTrending: true,
  },
  {
    id: 'prog-my-008',
    universityId: 'universiti-sains-malaysia',
    programName: 'Bachelor of Physics',
    category: 'Science',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Classical and modern physics with instrumentation and computational methods.',
    fullDescription: fd(
      'Universiti Sains Malaysia',
      'Bachelor of Physics',
      'Prepares graduates for research, education, and technology roles requiring analytical depth.',
    ),
  },
  {
    id: 'prog-my-009',
    universityId: 'universiti-kebangsaan-malaysia',
    programName: 'Bachelor of Laws (Honours)',
    category: 'Law',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Core legal subjects, mooting, and critical analysis of statutes and cases.',
    fullDescription: fd(
      'Universiti Kebangsaan Malaysia',
      'LLB (Honours)',
      'Foundations in Malaysian and comparative law with skills clinics and advocacy training.',
    ),
  },
  {
    id: 'prog-my-010',
    universityId: 'monash-university-malaysia',
    programName: 'Bachelor of Computer Science',
    category: 'IT',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Monash curriculum with strong computing theory and software practice.',
    fullDescription: fd(
      'Monash University Malaysia',
      'Bachelor of Computer Science',
      'International-standard units in computing, cybersecurity options, and collaborative projects.',
    ),
    isTrending: true,
  },
  {
    id: 'prog-my-011',
    universityId: 'university-of-nottingham-malaysia',
    programName: 'Bachelor of Mechanical Engineering',
    category: 'Engineering',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Thermofluids, mechanics, materials, and design for mechanical systems.',
    fullDescription: fd(
      'University of Nottingham Malaysia',
      'Bachelor of Mechanical Engineering',
      'Nottingham degree structure with labs, workshops, and industry-focused design modules.',
    ),
  },
  {
    id: 'prog-my-012',
    universityId: 'multimedia-university',
    programName: 'Bachelor of Information Technology (Honours)',
    category: 'IT',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Networking, systems administration, and enterprise application development.',
    fullDescription: fd(
      'Multimedia University',
      'Bachelor of Information Technology (Honours)',
      'Applied IT tracks with industry certifications and project-based assessments.',
    ),
  },
  {
    id: 'prog-my-013',
    universityId: 'universiti-putra-malaysia',
    programName: 'Bachelor of Electrical & Electronics Engineering',
    category: 'Engineering',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Power systems, electronics, control, and embedded systems design.',
    fullDescription: fd(
      'Universiti Putra Malaysia',
      'Bachelor of Electrical & Electronics Engineering',
      'Combines rigorous mathematics with hardware labs and renewable energy exposure.',
    ),
  },
  {
    id: 'prog-my-014',
    universityId: 'universiti-teknologi-mara',
    programName: 'Diploma in Computer Science',
    category: 'IT',
    degreeLevel: 'Diploma',
    duration: '2.5 years',
    description: 'Programming, databases, and web fundamentals for technician/analyst roles.',
    fullDescription: fd(
      'Universiti Teknologi MARA',
      'Diploma in Computer Science',
      'Practical skills pathway with options to articulate into related bachelor programmes.',
    ),
  },
  {
    id: 'prog-my-015',
    universityId: 'international-islamic-university-malaysia',
    programName: 'Bachelor of Islamic Revealed Knowledge and Heritage',
    category: 'Education',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Islamic studies integrated with contemporary education and research skills.',
    fullDescription: fd(
      'International Islamic University Malaysia',
      'Bachelor of Islamic Revealed Knowledge and Heritage',
      'Academic depth in Quranic studies, Hadith, and interdisciplinary electives.',
    ),
  },
  {
    id: 'prog-my-016',
    universityId: 'ucsi-university',
    programName: 'Bachelor of Hospitality Management',
    category: 'Hospitality',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Hotel operations, events, and guest experience management.',
    fullDescription: fd(
      'UCSI University',
      'Bachelor of Hospitality Management',
      'Internships with hospitality partners and business modules for leadership roles.',
    ),
  },
  {
    id: 'prog-my-017',
    universityId: 'help-university',
    programName: 'Bachelor of Business Analytics',
    category: 'Business',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Data modelling, visualisation, and business intelligence tools.',
    fullDescription: fd(
      'HELP University',
      'Bachelor of Business Analytics',
      'Blends quantitative methods with communication skills for analytics teams.',
    ),
  },
  {
    id: 'prog-my-018',
    universityId: 'inti-international-university',
    programName: 'Bachelor of Accounting (Honours)',
    category: 'Business',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Financial reporting, audit, taxation, and professional ethics.',
    fullDescription: fd(
      'INTI International University',
      'Bachelor of Accounting (Honours)',
      'Aligned with professional examination pathways and practical accounting software.',
    ),
  },
  {
    id: 'prog-my-019',
    universityId: 'curtin-university-malaysia',
    programName: 'Bachelor of Engineering (Chemical Engineering)',
    category: 'Engineering',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Process design, reaction engineering, and plant safety.',
    fullDescription: fd(
      'Curtin University Malaysia',
      'Bachelor of Engineering (Chemical Engineering)',
      'Curtin-aligned curriculum with laboratories and sustainability-focused projects.',
    ),
  },
  {
    id: 'prog-my-020',
    universityId: 'universiti-malaysia-sarawak',
    programName: 'Bachelor of Civil Engineering',
    category: 'Engineering',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Infrastructure for Borneo contexts with environmental awareness.',
    fullDescription: fd(
      'Universiti Malaysia Sarawak',
      'Bachelor of Civil Engineering',
      'Field work and community-engaged projects alongside core civil engineering science.',
    ),
  },
  {
    id: 'prog-my-021',
    universityId: 'universiti-malaysia-sabah',
    programName: 'Bachelor of Science (Marine Science)',
    category: 'Science',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Oceanography, marine biology, and coastal resource management.',
    fullDescription: fd(
      'Universiti Malaysia Sabah',
      'BSc Marine Science',
      'Access to marine stations and research on biodiversity and conservation.',
    ),
  },
  {
    id: 'prog-my-022',
    universityId: 'universiti-utara-malaysia',
    programName: 'Master of Business Administration',
    category: 'Business',
    degreeLevel: 'Master',
    duration: '2 years',
    description: 'Executive skills in strategy, finance, and organisational leadership.',
    fullDescription: fd(
      'Universiti Utara Malaysia',
      'Master of Business Administration',
      'Designed for professionals seeking managerial advancement and applied case work.',
    ),
  },
  {
    id: 'prog-my-023',
    universityId: 'universiti-tun-hussein-onn-malaysia',
    programName: 'Bachelor of Mechanical Engineering',
    category: 'Engineering',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Manufacturing, automation, and mechanical design fundamentals.',
    fullDescription: fd(
      'Universiti Tun Hussein Onn Malaysia',
      'Bachelor of Mechanical Engineering',
      'Strong workshop training and industry collaboration in southern Malaysia.',
    ),
  },
  {
    id: 'prog-my-024',
    universityId: 'universiti-malaysia-terengganu',
    programName: 'Bachelor of Fisheries Science',
    category: 'Science',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Aquaculture, fisheries management, and marine resource sustainability.',
    fullDescription: fd(
      'Universiti Malaysia Terengganu',
      'Bachelor of Fisheries Science',
      'Field and lab work focused on fisheries science and blue economy careers.',
    ),
  },
  {
    id: 'prog-my-025',
    universityId: 'universiti-malaysia-pahang',
    programName: 'Bachelor of Chemical Engineering',
    category: 'Engineering',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Process safety, reaction engineering, and plant operations.',
    fullDescription: fd(
      'Universiti Malaysia Pahang',
      'Bachelor of Chemical Engineering',
      'Technical campus culture with applied research in sustainable processes.',
    ),
  },
  {
    id: 'prog-my-026',
    universityId: 'universiti-sains-islam-malaysia',
    programName: 'Bachelor of Medicine & Surgery',
    category: 'Medicine',
    degreeLevel: 'Bachelor',
    duration: '5 years',
    description: 'Competency-based medical curriculum with early clinical exposure.',
    fullDescription: fd(
      'Universiti Sains Islam Malaysia',
      'Bachelor of Medicine & Surgery',
      'Integrates Islamic medical ethics with clinical training and community placements.',
    ),
  },
  {
    id: 'prog-my-027',
    universityId: 'universiti-malaysia-perlis',
    programName: 'Bachelor of Electronic Engineering',
    category: 'Engineering',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Analog/digital electronics, communications, and embedded design.',
    fullDescription: fd(
      'Universiti Malaysia Perlis',
      'Bachelor of Electronic Engineering',
      'Northern Malaysia hub for electronics engineering with maker-style projects.',
    ),
  },
  {
    id: 'prog-my-028',
    universityId: 'university-of-malaya',
    programName: 'Master of Data Science',
    category: 'IT',
    degreeLevel: 'Master',
    duration: '2 years',
    description: 'Advanced analytics, ML, and research methods for data-intensive roles.',
    fullDescription: fd(
      'University of Malaya',
      'Master of Data Science',
      'Coursework and dissertation options with access to research groups and industry datasets.',
    ),
  },
  {
    id: 'prog-my-029',
    universityId: 'universiti-teknologi-malaysia',
    programName: 'Doctor of Philosophy (Computer Science)',
    category: 'IT',
    degreeLevel: 'PhD',
    duration: '3–5 years',
    description: 'Research in algorithms, HCI, systems, or interdisciplinary computing.',
    fullDescription: fd(
      'Universiti Teknologi Malaysia',
      'PhD Computer Science',
      'Supervised research with publications, conferences, and international collaboration.',
    ),
  },
  {
    id: 'prog-my-030',
    universityId: 'asia-pacific-university',
    programName: 'Bachelor of Software Engineering (Honours)',
    category: 'IT',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Full-stack development, quality assurance, and collaborative delivery.',
    fullDescription: fd(
      'Asia Pacific University',
      'Bachelor of Software Engineering (Honours)',
      'Industry-sponsored projects and agile practices throughout the degree.',
    ),
    isTrending: true,
  },
  {
    id: 'prog-my-031',
    universityId: 'sunway-university',
    programName: 'Bachelor of Software Engineering (Honours)',
    category: 'IT',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Product thinking, software architecture, and DevOps culture.',
    fullDescription: fd(
      'Sunway University',
      'Bachelor of Software Engineering (Honours)',
      'Studio-based learning with partners in the Klang Valley tech ecosystem.',
    ),
  },
  {
    id: 'prog-my-032',
    universityId: 'taylors-university',
    programName: 'Bachelor of Mass Communication (Honours)',
    category: 'Arts',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Digital media, journalism, branding, and strategic communication.',
    fullDescription: fd(
      "Taylor's University",
      'Bachelor of Mass Communication (Honours)',
      'Portfolio development, internships, and cross-disciplinary electives.',
    ),
  },
  {
    id: 'prog-my-033',
    universityId: 'monash-university-malaysia',
    programName: 'Bachelor of Business & Commerce',
    category: 'Business',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Economics, accounting, management, and global business literacy.',
    fullDescription: fd(
      'Monash University Malaysia',
      'Bachelor of Business & Commerce',
      'Monash-wide majors and exchange opportunities across campuses.',
    ),
  },
  {
    id: 'prog-my-034',
    universityId: 'university-of-nottingham-malaysia',
    programName: 'Bachelor of Finance, Accounting & Management',
    category: 'Business',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Corporate finance, reporting, and organisational behaviour.',
    fullDescription: fd(
      'University of Nottingham Malaysia',
      'Bachelor of Finance, Accounting & Management',
      'UK-style honours project and professional skills development.',
    ),
  },
  {
    id: 'prog-my-035',
    universityId: 'multimedia-university',
    programName: 'Bachelor of Computer Science (Honours)',
    category: 'IT',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Computing foundations with electives in security and data analytics.',
    fullDescription: fd(
      'Multimedia University',
      'Bachelor of Computer Science (Honours)',
      'Cyberjaya and Melaka pathways with strong industry placement records.',
    ),
  },
  {
    id: 'prog-my-036',
    universityId: 'universiti-putra-malaysia',
    programName: 'Bachelor of Food Science & Technology',
    category: 'Science',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Food chemistry, microbiology, processing, and quality systems.',
    fullDescription: fd(
      'Universiti Putra Malaysia',
      'Bachelor of Food Science & Technology',
      'Pilot plant experience and research on nutrition and food safety.',
    ),
  },
  {
    id: 'prog-my-037',
    universityId: 'universiti-sains-malaysia',
    programName: 'Bachelor of Dental Surgery',
    category: 'Medicine',
    degreeLevel: 'Bachelor',
    duration: '5 years',
    description: 'Oral health sciences with progressive clinical skills training.',
    fullDescription: fd(
      'Universiti Sains Malaysia',
      'Bachelor of Dental Surgery',
      'Clinical placements and community oral health programmes.',
    ),
  },
  {
    id: 'prog-my-038',
    universityId: 'universiti-kebangsaan-malaysia',
    programName: 'Bachelor of Pharmacy',
    category: 'Medicine',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Pharmaceutical chemistry, pharmacology, and patient-centred care.',
    fullDescription: fd(
      'Universiti Kebangsaan Malaysia',
      'Bachelor of Pharmacy',
      'Hospital and community pharmacy rotations with modern dispensing labs.',
    ),
  },
  {
    id: 'prog-my-039',
    universityId: 'universiti-teknologi-mara',
    programName: 'Bachelor of Business Administration (Hons) Finance',
    category: 'Business',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Corporate finance, investment analysis, and Islamic finance options.',
    fullDescription: fd(
      'Universiti Teknologi MARA',
      'BBA (Hons) Finance',
      'Nationwide UiTM network with practical finance software training.',
    ),
  },
  {
    id: 'prog-my-040',
    universityId: 'international-islamic-university-malaysia',
    programName: 'Bachelor of Laws (Syariah & Law)',
    category: 'Law',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Dual exposure to civil law and Islamic jurisprudence.',
    fullDescription: fd(
      'International Islamic University Malaysia',
      'Bachelor of Laws (Syariah & Law)',
      'Moot courts and clinics bridging Malaysian legal practice and Shariah institutions.',
    ),
  },
  {
    id: 'prog-my-041',
    universityId: 'ucsi-university',
    programName: 'Bachelor of Computer Science (Honours)',
    category: 'IT',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Programming, databases, and electives in mobile and cloud.',
    fullDescription: fd(
      'UCSI University',
      'Bachelor of Computer Science (Honours)',
      'Kuala Lumpur campus with internship placements across sectors.',
    ),
  },
  {
    id: 'prog-my-042',
    universityId: 'help-university',
    programName: 'Bachelor of Information Technology (Honours)',
    category: 'IT',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Systems analysis, enterprise systems, and IT service management.',
    fullDescription: fd(
      'HELP University',
      'Bachelor of Information Technology (Honours)',
      'Applied projects and vendor-neutral skills for IT operations careers.',
    ),
  },
  {
    id: 'prog-my-043',
    universityId: 'inti-international-university',
    programName: 'Bachelor of Mechanical Engineering (Honours)',
    category: 'Engineering',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Thermodynamics, mechanics, and CAD-led design projects.',
    fullDescription: fd(
      'INTI International University',
      'Bachelor of Mechanical Engineering (Honours)',
      'Industry certifications and design competitions integrated into study.',
    ),
  },
  {
    id: 'prog-my-044',
    universityId: 'curtin-university-malaysia',
    programName: 'Bachelor of Computing (Software Development)',
    category: 'IT',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Object-oriented design, databases, and web/mobile stacks.',
    fullDescription: fd(
      'Curtin University Malaysia',
      'Bachelor of Computing (Software Development)',
      'Curtin-aligned assessments with emphasis on team software delivery.',
    ),
  },
  {
    id: 'prog-my-045',
    universityId: 'universiti-malaysia-sarawak',
    programName: 'Bachelor of Information Technology (Honours)',
    category: 'IT',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Networking, multimedia, and systems support for organisations.',
    fullDescription: fd(
      'Universiti Malaysia Sarawak',
      'Bachelor of Information Technology (Honours)',
      'Regional digital transformation projects and indigenous community engagement.',
    ),
  },
  {
    id: 'prog-my-046',
    universityId: 'universiti-malaysia-sabah',
    programName: 'Bachelor of Engineering (Electrical & Electronic)',
    category: 'Engineering',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Power, electronics, and telecommunications engineering fundamentals.',
    fullDescription: fd(
      'Universiti Malaysia Sabah',
      'Bachelor of Engineering (Electrical & Electronic)',
      'Island grid and renewable energy research opportunities.',
    ),
  },
  {
    id: 'prog-my-047',
    universityId: 'universiti-utara-malaysia',
    programName: 'Bachelor of Multimedia (Honours)',
    category: 'Arts',
    degreeLevel: 'Bachelor',
    duration: '3 years',
    description: 'Interactive media, animation, and digital content production.',
    fullDescription: fd(
      'Universiti Utara Malaysia',
      'Bachelor of Multimedia (Honours)',
      'Creative labs and entrepreneurship electives for digital creators.',
    ),
  },
  {
    id: 'prog-my-048',
    universityId: 'universiti-tun-hussein-onn-malaysia',
    programName: 'Bachelor of Information Technology',
    category: 'IT',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Information systems, databases, and enterprise integration.',
    fullDescription: fd(
      'Universiti Tun Hussein Onn Malaysia',
      'Bachelor of Information Technology',
      'Applied IT for industry 4.0 contexts with co-curricular innovation.',
    ),
  },
  {
    id: 'prog-my-049',
    universityId: 'universiti-malaysia-pahang',
    programName: 'Bachelor of Computer Systems Engineering',
    category: 'Engineering',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Hardware–software co-design, embedded systems, and IoT.',
    fullDescription: fd(
      'Universiti Malaysia Pahang',
      'Bachelor of Computer Systems Engineering',
      'Hands-on labs bridging electronics with modern software stacks.',
    ),
  },
  {
    id: 'prog-my-050',
    universityId: 'universiti-malaysia-perlis',
    programName: 'Bachelor of Science (Mathematics)',
    category: 'Science',
    degreeLevel: 'Bachelor',
    duration: '4 years',
    description: 'Pure and applied mathematics with modelling and statistics.',
    fullDescription: fd(
      'Universiti Malaysia Perlis',
      'Bachelor of Science (Mathematics)',
      'Prepares graduates for analytics, education, and postgraduate study.',
    ),
  },
  {
    id: 'prog-my-051',
    universityId: 'university-of-malaya',
    programName: 'Doctor of Philosophy (Business & Accountancy)',
    category: 'Business',
    degreeLevel: 'PhD',
    duration: '3–5 years',
    description: 'Scholarly research in management, accounting, and organisations.',
    fullDescription: fd(
      'University of Malaya',
      'PhD Business & Accountancy',
      'Thesis-led programme with seminars and international publication expectations.',
    ),
  },
  {
    id: 'prog-my-052',
    universityId: 'sunway-university',
    programName: 'Diploma in Information Technology',
    category: 'IT',
    degreeLevel: 'Diploma',
    duration: '2 years',
    description: 'Foundational IT skills with progression to related degrees.',
    fullDescription: fd(
      'Sunway University',
      'Diploma in Information Technology',
      'Hands-on labs and articulation into Sunway computing bachelor programmes.',
    ),
    isTrending: true,
  },
]

export function seedToProgram(seed: ProgramSeed, universityWebsite: string): Program {
  return {
    id: seed.id,
    universityId: seed.universityId,
    name: seed.programName,
    description: seed.description,
    duration: seed.duration,
    category: seed.category,
    degreeLevel: seed.degreeLevel,
    fullDescription: seed.fullDescription,
    universityWebsite,
    applyLink: seed.applyLink,
  }
}

export function resolveUniversityLogo(u: MalaysianUniversity | undefined): string {
  return u?.logoUrl ?? ''
}

export function toProgramWithUniversity(p: Program): ProgramWithUniversity {
  const u = uni(p.universityId)
  const website = p.universityWebsite ?? u?.websiteUrl ?? ''
  return {
    ...p,
    programName: p.name,
    universityName: u?.name ?? 'University',
    universityLogo: resolveUniversityLogo(u),
    universityWebsite: website || undefined,
  }
}

export function durationSortKey(duration: string): number {
  const s = duration.toLowerCase()
  const year = s.match(/(\d+(?:\.\d+)?)\s*[-–]?\s*(\d+(?:\.\d+)?)?\s*y/)
  if (year) {
    const a = parseFloat(year[1])
    const b = year[2] ? parseFloat(year[2]) : a
    return Math.round(((a + b) / 2) * 12)
  }
  const mo = s.match(/(\d+)\s*m/)
  if (mo) return parseInt(mo[1], 10)
  const sem = s.match(/(\d+)\s*sem/)
  if (sem) return parseInt(sem[1], 10) * 6
  return 999
}

export const TOP_PROGRAM_IDS: string[] = MALAYSIAN_PROGRAM_SEEDS.filter((x) => x.isTop).map(
  (x) => x.id,
)

export const TRENDING_PROGRAM_IDS: string[] = MALAYSIAN_PROGRAM_SEEDS.filter(
  (x) => x.isTrending,
).map((x) => x.id)
