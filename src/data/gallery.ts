export const galleryCategories = [
  'All',
  'Clinic Facilities',
  'Doctors',
  'Medical Equipment',
  'Patient Care',
  'Videos',
] as const

export type GalleryCategory = (typeof galleryCategories)[number]
export type GalleryAspect = 'portrait' | 'landscape' | 'square' | 'video'
export type GallerySize = 'feature' | 'tall' | 'wide' | 'standard'

type GalleryBase = {
  id: string
  title: string
  category: Exclude<GalleryCategory, 'All'>
  aspect: GalleryAspect
  size?: GallerySize
}

export type GalleryImage = GalleryBase & {
  kind: 'image'
  src: string
}

export type GalleryVideo = GalleryBase & {
  kind: 'video'
  poster: string
  videoId: string
}

export type GalleryItem = GalleryImage | GalleryVideo

export const galleryItems: Array<GalleryItem> = [
  {
    id: 'facilities-reception',
    kind: 'image',
    title: 'Clinical Laboratory',
    category: 'Clinic Facilities',
    aspect: 'portrait',
    size: 'feature',
    src: '/assets/img/health/facilities-6.webp',
  },
  {
    id: 'doctors-team',
    kind: 'image',
    title: 'Our Medical Team',
    category: 'Doctors',
    aspect: 'landscape',
    src: '/assets/img/health/staff-14.webp',
  },
  {
    id: 'equipment-cardiology',
    kind: 'image',
    title: 'Cardiac Imaging Suite',
    category: 'Medical Equipment',
    aspect: 'square',
    src: '/assets/img/health/cardiology-3.webp',
  },
  {
    id: 'care-maternal',
    kind: 'image',
    title: 'Maternal Care Unit',
    category: 'Patient Care',
    aspect: 'portrait',
    src: '/assets/img/health/maternal-2.webp',
  },
  {
    id: 'facilities-lounge',
    kind: 'image',
    title: 'Patient Lounge',
    category: 'Clinic Facilities',
    aspect: 'landscape',
    src: '/assets/img/health/facilities-9.webp',
  },
  {
    id: 'doctors-consult',
    kind: 'image',
    title: 'Consultation Room',
    category: 'Doctors',
    aspect: 'square',
    src: '/assets/img/health/staff-2.webp',
  },
  {
    id: 'equipment-lab',
    kind: 'image',
    title: 'Diagnostics Laboratory',
    category: 'Medical Equipment',
    aspect: 'portrait',
    src: '/assets/img/health/laboratory-3.webp',
  },
  {
    id: 'facilities-exterior',
    kind: 'image',
    title: 'Dermatology Clinic',
    category: 'Clinic Facilities',
    aspect: 'square',
    src: '/assets/img/health/dermatology-4.webp',
  },
  {
    id: 'care-pediatrics',
    kind: 'image',
    title: 'Pediatric Care',
    category: 'Patient Care',
    aspect: 'landscape',
    src: '/assets/img/health/pediatrics-3.webp',
  },
  {
    id: 'doctors-neurology',
    kind: 'image',
    title: 'Neurology Specialist',
    category: 'Doctors',
    aspect: 'portrait',
    src: '/assets/img/health/staff-4.webp',
  },
  {
    id: 'equipment-surgery',
    kind: 'image',
    title: 'Operating Theatre',
    category: 'Medical Equipment',
    aspect: 'landscape',
    src: '/assets/img/health/surgery-2.webp',
  },
  {
    id: 'facilities-garden',
    kind: 'image',
    title: 'Rehabilitation Suite',
    category: 'Clinic Facilities',
    aspect: 'portrait',
    src: '/assets/img/health/orthopedics-4.webp',
  },
  {
    id: 'care-consultation',
    kind: 'image',
    title: 'Patient Consultation',
    category: 'Patient Care',
    aspect: 'square',
    src: '/assets/img/health/consultation-4.webp',
  },
  {
    id: 'doctors-oncology',
    kind: 'image',
    title: 'Oncology Care Team',
    category: 'Doctors',
    aspect: 'landscape',
    src: '/assets/img/health/staff-8.webp',
  },
  {
    id: 'equipment-emergency',
    kind: 'image',
    title: 'Emergency Response Unit',
    category: 'Medical Equipment',
    aspect: 'square',
    src: '/assets/img/health/emergency-2.webp',
  },
  {
    id: 'facilities-waiting',
    kind: 'image',
    title: 'Orthopaedic Recovery',
    category: 'Clinic Facilities',
    aspect: 'landscape',
    src: '/assets/img/health/orthopedics-1.webp',
  },
  {
    id: 'care-vaccination',
    kind: 'image',
    title: 'Vaccination Clinic',
    category: 'Patient Care',
    aspect: 'portrait',
    src: '/assets/img/health/vaccination-3.webp',
  },
  {
    id: 'doctors-cardiology',
    kind: 'image',
    title: 'Cardiology Consultants',
    category: 'Doctors',
    aspect: 'square',
    src: '/assets/img/health/staff-10.webp',
  },
  {
    id: 'care-family',
    kind: 'image',
    title: 'Compassionate Patient Care',
    category: 'Patient Care',
    aspect: 'landscape',
    src: '/assets/img/health/staff-11.webp',
  },
  {
    id: 'facilities-hallway',
    kind: 'image',
    title: 'Oncology Support',
    category: 'Clinic Facilities',
    aspect: 'portrait',
    src: '/assets/img/health/oncology-2.webp',
  },
  {
    id: 'video-facility-tour',
    kind: 'video',
    title: 'Inside Our Modern Hospital',
    category: 'Videos',
    aspect: 'video',
    poster: '/assets/img/health/facilities-6.webp',
    videoId: 'f-oZBko2KN4',
  },
  {
    id: 'video-emergency',
    kind: 'video',
    title: 'Emergency Department Tour',
    category: 'Videos',
    aspect: 'video',
    poster: '/assets/img/health/emergency-1.webp',
    videoId: 'PQ0-5EMLZoI',
  },
  {
    id: 'video-campus',
    kind: 'video',
    title: 'A Walk Through Our Clinic',
    category: 'Videos',
    aspect: 'video',
    poster: '/assets/img/health/staff-6.webp',
    videoId: 'TgYY6cRazHM',
  },
]
