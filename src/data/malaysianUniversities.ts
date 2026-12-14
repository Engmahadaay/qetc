import type { MalaysianUniversity } from '../types/malaysianUniversity'

/**
 * Official website URLs point to each institution’s main site.
 * Logos/images use Wikimedia Commons / stable hosts where possible.
 */
export const malaysianUniversities: MalaysianUniversity[] = [
  {
    id: 'university-of-malaya',
    name: 'University of Malaya',
    location: 'Kuala Lumpur',
    shortDescription:
      'Malaysia’s oldest public research university, known for strong research output and global partnerships.',
    about: [
      'The University of Malaya (UM) is a leading public research university headquartered in Kuala Lumpur. It traces its roots to 1949 and is widely recognised for research intensity and graduate employability.',
      'UM offers a broad range of undergraduate and postgraduate programmes across sciences, engineering, medicine, law, business, and the humanities.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/en/thumb/8/8f/University_of_Malaya_logo.svg/330px-University_of_Malaya_logo.svg.png',
    logoInitials: 'UM',
    imageUrl:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.um.edu.my/',
    kind: 'Public',
  },
  {
    id: 'universiti-teknologi-malaysia',
    name: 'Universiti Teknologi Malaysia',
    location: 'Skudai, Johor · Kuala Lumpur',
    shortDescription:
      'Major public technical university with flagship engineering, built environment, and technology programmes.',
    about: [
      'Universiti Teknologi Malaysia (UTM) is a public research university with a long-standing reputation in engineering, technology, and innovation.',
      'UTM supports applied research and industry collaboration through institutes, research centres, and strong postgraduate pathways.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/UTM-LOGO.png/330px-UTM-LOGO.png',
    logoInitials: 'UTM',
    imageUrl:
      'https://images.unsplash.com/photo-1498243691581-b2c99f3a850d?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.utm.my/',
    kind: 'Public',
  },
  {
    id: 'universiti-sains-malaysia',
    name: 'Universiti Sains Malaysia',
    location: 'Penang · Kelantan · KL (postgraduate)',
    shortDescription:
      'Research-intensive public university with strengths in sciences, health, and engineering across multiple campuses.',
    about: [
      'Universiti Sains Malaysia (USM) is one of Malaysia’s oldest public universities and operates several campuses, including a main campus in Penang.',
      'USM is known for research-led teaching, health sciences, and collaborative programmes spanning engineering and the sciences.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/en/thumb/6/69/USM_Crest.svg/330px-USM_Crest.svg.png',
    logoInitials: 'USM',
    imageUrl:
      'https://images.unsplash.com/photo-1607237138187-7d529fae5c4b?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.usm.my/',
    kind: 'Public',
  },
  {
    id: 'universiti-kebangsaan-malaysia',
    name: 'Universiti Kebangsaan Malaysia',
    location: 'Bangi, Selangor',
    shortDescription:
      'National public research university with comprehensive faculties, medical centre links, and global collaborations.',
    about: [
      'Universiti Kebangsaan Malaysia (UKM) is a major public research university located in Bandar Baru Bangi, Selangor.',
      'UKM offers wide-ranging programmes and maintains strong research and clinical partnerships through its medical centre network.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/en/4/4f/Coat_of_Arms_of_Universiti_Kebangsaan_Malaysia.png',
    logoInitials: 'UKM',
    imageUrl:
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.ukm.my/',
    kind: 'Public',
  },
  {
    id: 'universiti-putra-malaysia',
    name: 'Universiti Putra Malaysia',
    location: 'Serdang, Selangor',
    shortDescription:
      'Public research university with deep roots in agriculture and life sciences, now spanning medicine, engineering, and more.',
    about: [
      'Universiti Putra Malaysia (UPM) began with a strong focus on agriculture and related sciences and has expanded into a comprehensive research university.',
      'Today UPM offers programmes across agriculture, forestry, veterinary medicine, engineering, medicine, computer science, and biotechnology.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/en/a/a3/Coat_of_Arms_of_Universiti_Putra_Malaysia.png',
    logoInitials: 'UPM',
    imageUrl:
      'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.upm.edu.my/',
    kind: 'Public',
  },
  {
    id: 'taylors-university',
    name: "Taylor's University",
    location: 'Subang Jaya, Selangor',
    shortDescription:
      'Private university recognised for internationalisation, employability-focused learning, and modern facilities.',
    about: [
      "Taylor's University is a private university in Subang Jaya, Selangor, and is frequently cited among Malaysia’s leading private institutions in global rankings.",
      'The university emphasises industry-aligned curricula, internships, and a campus experience designed for international students.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/en/thumb/f/f6/Logo_of_Taylor%27s_University.svg/330px-Logo_of_Taylor%27s_University.svg.png',
    logoInitials: 'TU',
    imageUrl:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://university.taylors.edu.my/',
    kind: 'Private',
  },
  {
    id: 'sunway-university',
    name: 'Sunway University',
    location: 'Bandar Sunway, Selangor',
    shortDescription:
      'Private research-led university in Sunway City with strong links to industry and partner institutions.',
    about: [
      'Sunway University is a private research university located in Bandar Sunway, Petaling Jaya, Selangor, within the integrated Sunway City development.',
      'Students benefit from modern facilities and collaborative pathways with regional and international academic partners.',
    ],
    logoUrl: null,
    logoInitials: 'SU',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/f/f6/Sunway_University_%28220711%29_04.jpg',
    websiteUrl: 'https://sunway.edu.my/university',
    kind: 'Private',
  },
  {
    id: 'monash-university-malaysia',
    name: 'Monash University Malaysia',
    location: 'Bandar Sunway, Selangor',
    shortDescription:
      'Foreign branch campus of Monash University (Australia), offering internationally aligned degrees in Malaysia.',
    about: [
      'Monash University Malaysia is part of Monash University and delivers programmes aligned with Monash’s global standards.',
      'The campus supports research activity and student mobility across Monash’s international network.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Arms_of_Monash_University.svg/330px-Arms_of_Monash_University.svg.png',
    logoInitials: 'MU',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/9/93/Cmglee_Sunway_Monash_University.jpg',
    websiteUrl: 'https://www.monash.edu.my/',
    kind: 'Foreign branch campus',
  },
  {
    id: 'university-of-nottingham-malaysia',
    name: 'University of Nottingham Malaysia',
    location: 'Semenyih, Selangor',
    shortDescription:
      'UK branch campus offering Nottingham degrees with research and teaching aligned to the home university.',
    about: [
      'The University of Nottingham Malaysia is the Malaysian campus of the University of Nottingham (UK), offering undergraduate and postgraduate degrees.',
      'Students study in Malaysia while earning qualifications aligned with Nottingham’s academic frameworks and quality standards.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Shield_of_the_University_of_Nottingham.svg/330px-Shield_of_the_University_of_Nottingham.svg.png',
    logoInitials: 'UoN',
    imageUrl:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.nottingham.edu.my/',
    kind: 'Foreign branch campus',
  },
  {
    id: 'asia-pacific-university',
    name: 'Asia Pacific University of Technology & Innovation (APU)',
    location: 'Kuala Lumpur',
    shortDescription:
      'Private university focused on computing, engineering, media, and technology-driven programmes.',
    about: [
      'APU is a private university in Kuala Lumpur with a strong focus on technology, computing, and innovation-led programmes.',
      'The institution emphasises industry skills, certifications, and global student diversity.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/en/thumb/4/43/AsiaPacificUniversityOfTechnology%26Innovation.svg/330px-AsiaPacificUniversityOfTechnology%26Innovation.svg.png',
    logoInitials: 'APU',
    imageUrl:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.apu.edu.my/',
    kind: 'Private',
  },
  {
    id: 'multimedia-university',
    name: 'Multimedia University',
    location: 'Cyberjaya · Melaka',
    shortDescription:
      'Private research university known for engineering, computing, and creative multimedia programmes.',
    about: [
      'Multimedia University (MMU) is a private university with campuses in Cyberjaya and Melaka.',
      'MMU offers programmes spanning engineering, computing, business, law, and creative multimedia, with a focus on applied learning.',
    ],
    logoUrl: null,
    logoInitials: 'MMU',
    imageUrl:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.mmu.edu.my/',
    kind: 'Private',
  },
  {
    id: 'universiti-teknologi-mara',
    name: 'Universiti Teknologi MARA',
    location: 'Shah Alam, Selangor (main campus) · nationwide branches',
    shortDescription:
      'Large public university system with extensive faculties, professional programmes, and nationwide campuses.',
    about: [
      'Universiti Teknologi MARA (UiTM) is a major Malaysian public university with a wide network of branch campuses.',
      'UiTM offers diverse programmes across business, sciences, engineering, health, education, and applied arts.',
    ],
    logoUrl: 'https://upload.wikimedia.org/wikipedia/en/8/8c/UiTMlogo.gif',
    logoInitials: 'UiTM',
    imageUrl:
      'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.uitm.edu.my/',
    kind: 'Public',
  },
  {
    id: 'international-islamic-university-malaysia',
    name: 'International Islamic University Malaysia',
    location: 'Gombak, Selangor · multiple campuses',
    shortDescription:
      'Public university integrating Islamic values with professional programmes in medicine, law, engineering, and more.',
    about: [
      'The International Islamic University Malaysia (IIUM) is a public university headquartered in Gombak, Selangor.',
      'IIUM offers programmes across many disciplines with an emphasis on ethical leadership and international engagement.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/en/thumb/3/31/International_Islamic_University_Malaysia_emblem.svg/330px-International_Islamic_University_Malaysia_emblem.svg.png',
    logoInitials: 'IIUM',
    imageUrl:
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.iium.edu.my/',
    kind: 'Public',
  },
  {
    id: 'universiti-malaysia-sarawak',
    name: 'Universiti Malaysia Sarawak',
    location: 'Kota Samarahan, Sarawak',
    shortDescription:
      'Public university in Sarawak with strengths in tropical research, sustainability, and regional development.',
    about: [
      'Universiti Malaysia Sarawak (UNIMAS) is a public university located in Kota Samarahan, Sarawak.',
      'UNIMAS supports research and community engagement relevant to Borneo and broader regional priorities.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/en/thumb/6/67/UNIMAS.svg/330px-UNIMAS.svg.png',
    logoInitials: 'UNIMAS',
    imageUrl:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.unimas.my/',
    kind: 'Public',
  },
  {
    id: 'universiti-malaysia-sabah',
    name: 'Universiti Malaysia Sabah',
    location: 'Kota Kinabalu, Sabah',
    shortDescription:
      'Comprehensive public university on a scenic Sabah campus, known for marine, tropical, and environmental strengths.',
    about: [
      'Universiti Malaysia Sabah (UMS) is a comprehensive public university located in Kota Kinabalu, Sabah.',
      'UMS is recognised for its natural setting and programmes aligned with environmental, marine, and regional development needs.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/en/e/e5/Seal_of_Universiti_Malaysia_Sabah.png',
    logoInitials: 'UMS',
    imageUrl:
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.ums.edu.my/',
    kind: 'Public',
  },
  {
    id: 'universiti-utara-malaysia',
    name: 'Universiti Utara Malaysia',
    location: 'Sintok, Kedah · Kuala Lumpur',
    shortDescription:
      'Public management university with recognised business, economics, ICT, and public administration programmes.',
    about: [
      'Universiti Utara Malaysia (UUM) is a public university in Sintok, Kedah, with a Kuala Lumpur branch campus.',
      'UUM is widely known for management-related disciplines and applied research in business and public sector contexts.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/en/a/ac/Universiti_Utara_Malaysia_emblem.png',
    logoInitials: 'UUM',
    imageUrl:
      'https://images.unsplash.com/photo-1580582932707-520aed937d7c?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.uum.edu.my/',
    kind: 'Public',
  },
  {
    id: 'universiti-tun-hussein-onn-malaysia',
    name: 'Universiti Tun Hussein Onn Malaysia',
    location: 'Batu Pahat, Johor',
    shortDescription:
      'Public technical university emphasising engineering, technology vocational education, and applied research.',
    about: [
      'Universiti Tun Hussein Onn Malaysia (UTHM) is a public university located in Batu Pahat, Johor.',
      'UTHM focuses on engineering and technology programmes aligned with industry needs and national development priorities.',
    ],
    logoUrl: null,
    logoInitials: 'UTHM',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/5/5a/UTHM_Entrance.jpg',
    websiteUrl: 'https://www.uthm.edu.my/',
    kind: 'Public',
  },
  {
    id: 'universiti-malaysia-terengganu',
    name: 'Universiti Malaysia Terengganu',
    location: 'Kuala Nerus, Terengganu',
    shortDescription:
      'Public university with strengths in ocean science, maritime-related fields, and applied sciences.',
    about: [
      'Universiti Malaysia Terengganu (UMT) is a public university in Kuala Nerus, Terengganu.',
      'UMT supports teaching and research connected to marine science, fisheries, oceanography, and related applied disciplines.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Logo_Rasmi_UMT.png/330px-Logo_Rasmi_UMT.png',
    logoInitials: 'UMT',
    imageUrl:
      'https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.umt.edu.my/',
    kind: 'Public',
  },
  {
    id: 'universiti-malaysia-pahang',
    name: 'Universiti Malaysia Pahang Al-Sultan Abdullah',
    location: 'Pahang',
    shortDescription:
      'Public technical university focused on engineering, technology, and industry-relevant applied research.',
    about: [
      'Universiti Malaysia Pahang Al-Sultan Abdullah (UMPSA) is a public technical university in Pahang.',
      'The university emphasises engineering and technology programmes aligned with industrial development and innovation.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/en/thumb/2/23/Emblem_of_Universiti_Malaysia_Pahang.png/330px-Emblem_of_Universiti_Malaysia_Pahang.png',
    logoInitials: 'UMPSA',
    imageUrl:
      'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.ump.edu.my/',
    kind: 'Public',
  },
  {
    id: 'universiti-sains-islam-malaysia',
    name: 'Universiti Sains Islam Malaysia',
    location: 'Nilai, Negeri Sembilan',
    shortDescription:
      'Public Islamic science university integrating syariah-compliant approaches with professional disciplines.',
    about: [
      'Universiti Sains Islam Malaysia (USIM) is a public university in Nilai, Negeri Sembilan.',
      'USIM aims to advance knowledge across Islamic sciences and contemporary professional fields in an integrated learning environment.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/en/b/b0/Emblem_of_Universiti_Sains_Islam_Malaysia.png',
    logoInitials: 'USIM',
    imageUrl:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.usim.edu.my/',
    kind: 'Public',
  },
  {
    id: 'universiti-malaysia-perlis',
    name: 'Universiti Malaysia Perlis',
    location: 'Perlis',
    shortDescription:
      'Public university specialising in engineering technology and applied fields with a northern Malaysia footprint.',
    about: [
      'Universiti Malaysia Perlis (UniMAP) is a public university located in Perlis.',
      'UniMAP focuses on engineering technology programmes and applied research supporting regional industry needs.',
    ],
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/en/thumb/1/10/UniMAP.svg/330px-UniMAP.svg.png',
    logoInitials: 'UniMAP',
    imageUrl:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.unimap.edu.my/',
    kind: 'Public',
  },
  {
    id: 'ucsi-university',
    name: 'UCSI University',
    location: 'Kuala Lumpur · campuses nationwide',
    shortDescription:
      'Private university accredited across many disciplines, including health sciences and performing arts.',
    about: [
      'UCSI University is a private university in Malaysia with multiple campuses and professional accreditations across disciplines.',
      'Programmes span business, health sciences, engineering, hospitality, music, and more.',
    ],
    logoUrl: null,
    logoInitials: 'UCSI',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/UCSI_main_gate_Taman_Connaught_%28231105%29.jpg/1200px-UCSI_main_gate_Taman_Connaught_%28231105%29.jpg',
    websiteUrl: 'https://www.ucsiuniversity.edu.my/',
    kind: 'Private',
  },
  {
    id: 'help-university',
    name: 'HELP University',
    location: 'Kuala Lumpur · Shah Alam',
    shortDescription:
      'Private university known for psychology, business, and twinning pathways with overseas partners.',
    about: [
      'HELP University is a private university in Malaysia offering programmes across business, law, psychology, and more.',
      'The institution emphasises student support, international pathways, and graduate readiness.',
    ],
    logoUrl: null,
    logoInitials: 'HELP',
    imageUrl:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://university.help.edu.my/',
    kind: 'Private',
  },
  {
    id: 'inti-international-university',
    name: 'INTI International University',
    location: 'Nilai, Negeri Sembilan',
    shortDescription:
      'Private university with industry-aligned curricula and partnerships across technology and business fields.',
    about: [
      'INTI International University is a private university in Malaysia, with its main campus in Nilai.',
      'INTI focuses on employability, internships, and collaboration with industry partners.',
    ],
    logoUrl: null,
    logoInitials: 'INTI',
    imageUrl:
      'https://images.unsplash.com/photo-1498243691581-b2c99f3a850d?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://newinti.edu.my/',
    kind: 'Private',
  },
  {
    id: 'curtin-university-malaysia',
    name: 'Curtin University Malaysia',
    location: 'Miri, Sarawak',
    shortDescription:
      'Australian branch campus in Sarawak offering engineering, business, health, and computing programmes.',
    about: [
      'Curtin University Malaysia is the Malaysian campus of Curtin University (Australia), located in Miri, Sarawak.',
      'Students pursue internationally aligned degrees with access to Curtin’s global network and research strengths.',
    ],
    logoUrl: 'https://upload.wikimedia.org/wikipedia/en/4/41/Curtin_University_Crest.jpg',
    logoInitials: 'CU',
    imageUrl:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80',
    websiteUrl: 'https://www.curtin.edu.my/',
    kind: 'Foreign branch campus',
  },
]

const byId = new Map(malaysianUniversities.map((u) => [u.id, u]))

export function getMalaysianUniversity(id: string): MalaysianUniversity | undefined {
  return byId.get(id)
}

export function filterMalaysianUniversitiesByName(
  list: MalaysianUniversity[],
  query: string,
): MalaysianUniversity[] {
  const q = query.trim().toLowerCase()
  if (!q) return list
  return list.filter(
    (u) =>
      u.name.toLowerCase().includes(q) ||
      u.location.toLowerCase().includes(q) ||
      u.shortDescription.toLowerCase().includes(q),
  )
}
