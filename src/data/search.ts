import type { RoutePath } from '@/components/common/AppLink'
import { departments, doctors, services } from '@/data/hospital'

export type SearchCategory =
  | 'Doctors'
  | 'Departments'
  | 'Services'
  | 'Treatments'
  | 'FAQs'

export const searchCategories: Array<SearchCategory> = [
  'Doctors',
  'Departments',
  'Services',
  'Treatments',
  'FAQs',
]

export type SearchEntry = {
  id: string
  category: SearchCategory
  title: string
  description: string
  to: RoutePath
  keywords: Array<string>
  image?: string
  icon: string
}

export const popularSearches = [
  'General Medicine',
  'Critical Care',
  'Orthopaedics',
  'ENT Surgery',
  'Neurosurgery',
  'Dialysis',
]

const departmentEntries: Array<SearchEntry> = departments.map((department) => ({
  id: `department-${department.id}`,
  category: 'Departments',
  title: department.name,
  description: department.intro,
  to: '/departments',
  icon: department.icon,
  keywords: [
    department.name.toLowerCase(),
    ...department.services.map((service) => service.title.toLowerCase()),
    'department',
    'hospital',
  ],
}))

const serviceEntries: Array<SearchEntry> = services.map((service) => ({
  id: `service-${service.id}`,
  category: 'Services',
  title: service.name,
  description: service.description,
  to: '/services',
  icon: service.icon,
  keywords: [...service.features.map((feature) => feature.toLowerCase()), 'service', 'hospital'],
}))

const treatmentEntries: Array<SearchEntry> = departments.flatMap((department) =>
  department.services.map((service) => ({
    id: `treatment-${department.id}-${service.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    category: 'Treatments' as const,
    title: service.title,
    description: service.description,
    to: '/departments' as RoutePath,
    icon: service.icon,
    keywords: [department.name.toLowerCase(), 'treatment', 'care'],
  })),
)

const faqEntries: Array<SearchEntry> = [
  {
    id: 'faq-location',
    category: 'FAQs',
    title: 'Where is Sonoscan Hospital located?',
    description: 'Sonoscan Hospital (SHPL) is at BG Road, Mokdumpur, Malda.',
    to: '/faq',
    icon: 'bi bi-question-circle',
    keywords: ['location', 'address', 'malda', 'hospital'],
  },
  {
    id: 'faq-specialities',
    category: 'FAQs',
    title: 'Which specialities are available?',
    description:
      'General Medicine, Critical Care & ICU, Orthopaedic & Trauma Care, ENT Surgery, Neurosurgery and Dialysis Care.',
    to: '/faq',
    icon: 'bi bi-question-circle',
    keywords: ['speciality', 'department', 'services'],
  },
  {
    id: 'faq-emergency',
    category: 'FAQs',
    title: 'Are emergency and ambulance services available 24x7?',
    description: 'Yes, the hospital runs 24x7 accident, emergency and ambulance services.',
    to: '/faq',
    icon: 'bi bi-question-circle',
    keywords: ['emergency', 'ambulance', '24x7', 'contact'],
  },
  {
    id: 'faq-appointment',
    category: 'FAQs',
    title: 'How do I book an appointment?',
    description:
      'Call 9775992733 / 9775992744 or send a request through the appointment page.',
    to: '/faq',
    icon: 'bi bi-question-circle',
    keywords: ['appointment', 'booking', 'doctor', 'contact'],
  },
  {
    id: 'faq-dialysis',
    category: 'FAQs',
    title: 'Does the hospital provide dialysis?',
    description:
      'Yes, with 20 modern dialysis machines and around 50 sessions per day.',
    to: '/faq',
    icon: 'bi bi-question-circle',
    keywords: ['dialysis', 'kidney', 'nephrology'],
  },
]

export const searchEntries: Array<SearchEntry> = [
  ...doctors.map((doctor) => ({
    id: `doctor-${doctor.id}`,
    category: 'Doctors' as const,
    title: doctor.name,
    description: `${doctor.specialty} — ${doctor.qualification} at Sonoscan Hospital, ${doctor.branch}.`,
    to: '/doctors' as RoutePath,
    image: '/assets/img/logo.webp',
    icon: 'bi bi-person-badge',
    keywords: [doctor.specialty.toLowerCase(), doctor.department.toLowerCase(), doctor.branch.toLowerCase(), 'doctor'],
  })),
  ...departmentEntries,
  ...serviceEntries,
  ...treatmentEntries,
  ...faqEntries,
]
