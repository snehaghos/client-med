import type { RoutePath } from '@/components/common/AppLink'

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
  'Cardiology',
  'Neurology',
  'Emergency Care',
  'Pediatrics',
  'Epilepsy Treatment',
  'Dermatology',
]

export const searchEntries: Array<SearchEntry> = [
  // Doctors
  {
    id: 'doctor-marcus-johnson',
    category: 'Doctors',
    title: 'Dr. Marcus Johnson',
    description: 'Cardiologist at Clinic, providing comprehensive heart and cardiovascular care.',
    to: '/doctors',
    image: '/assets/img/health/staff-1.webp',
    icon: 'bi bi-person-badge',
    keywords: ['heart', 'cardiac', 'cardiovascular', 'doctor'],
  },
  {
    id: 'doctor-sarah-williams',
    category: 'Doctors',
    title: 'Dr. Sarah Williams',
    description: 'Neurologist supporting patients with brain and nervous system conditions.',
    to: '/doctors',
    image: '/assets/img/health/staff-2.webp',
    icon: 'bi bi-person-badge',
    keywords: ['brain', 'neurology', 'nervous system', 'doctor'],
  },
  {
    id: 'doctor-michael-chen',
    category: 'Doctors',
    title: 'Dr. Michael Chen',
    description: 'Orthopedic surgeon treating bone, joint and musculoskeletal conditions.',
    to: '/doctors',
    image: '/assets/img/health/staff-3.webp',
    icon: 'bi bi-person-badge',
    keywords: ['bone', 'joint', 'orthopedics', 'surgeon', 'doctor'],
  },
  {
    id: 'doctor-emily-rodriguez',
    category: 'Doctors',
    title: 'Dr. Emily Rodriguez',
    description: 'Pediatrician providing specialist care for infants, children and adolescents.',
    to: '/doctors',
    image: '/assets/img/health/staff-4.webp',
    icon: 'bi bi-person-badge',
    keywords: ['children', 'child', 'infant', 'pediatrics', 'doctor'],
  },
  {
    id: 'doctor-david-thompson',
    category: 'Doctors',
    title: 'Dr. David Thompson',
    description: 'Dermatologist offering medical and cosmetic skin care services.',
    to: '/doctors',
    image: '/assets/img/health/staff-5.webp',
    icon: 'bi bi-person-badge',
    keywords: ['skin', 'dermatology', 'doctor'],
  },
  {
    id: 'doctor-lisa-anderson',
    category: 'Doctors',
    title: 'Dr. Lisa Anderson',
    description: 'Oncologist delivering multidisciplinary cancer care and treatment support.',
    to: '/doctors',
    image: '/assets/img/health/staff-6.webp',
    icon: 'bi bi-person-badge',
    keywords: ['cancer', 'oncology', 'tumor', 'doctor'],
  },
  {
    id: 'doctor-robert-martinez',
    category: 'Doctors',
    title: 'Dr. Robert Martinez',
    description: 'Emergency medicine specialist providing rapid response and critical care.',
    to: '/doctors',
    image: '/assets/img/health/staff-7.webp',
    icon: 'bi bi-person-badge',
    keywords: ['emergency', 'urgent', 'trauma', 'doctor'],
  },
  {
    id: 'doctor-jennifer-lee',
    category: 'Doctors',
    title: 'Dr. Jennifer Lee',
    description: 'Radiologist specialising in diagnostic imaging and scan interpretation.',
    to: '/doctors',
    image: '/assets/img/health/staff-8.webp',
    icon: 'bi bi-person-badge',
    keywords: ['imaging', 'scan', 'x-ray', 'radiology', 'doctor'],
  },

  // Departments
  {
    id: 'department-cardiology',
    category: 'Departments',
    title: 'Cardiology',
    description:
      'Comprehensive heart care with advanced diagnostic tools and expert cardiologists dedicated to your cardiovascular health.',
    to: '/departments',
    icon: 'bi bi-heart-pulse',
    keywords: ['heart', 'cardiac', 'cardiovascular', 'department'],
  },
  {
    id: 'department-neurology',
    category: 'Departments',
    title: 'Neurology',
    description:
      'Advanced treatment for neurological disorders with cutting-edge technology and specialized neurological care teams.',
    to: '/departments',
    icon: 'bi bi-activity',
    keywords: ['brain', 'nervous system', 'neurological', 'department'],
  },
  {
    id: 'department-orthopedics',
    category: 'Departments',
    title: 'Orthopedics',
    description:
      'Expert bone and joint care offering comprehensive treatment from sports injuries to complex reconstructive surgery.',
    to: '/departments',
    icon: 'bi bi-bandaid',
    keywords: ['bone', 'joint', 'sports injury', 'department'],
  },
  {
    id: 'department-pediatrics',
    category: 'Departments',
    title: 'Pediatrics',
    description:
      'Specialized medical care for infants, children, and adolescents with compassionate pediatric specialists.',
    to: '/departments',
    icon: 'bi bi-emoji-smile',
    keywords: ['children', 'child', 'infant', 'department'],
  },
  {
    id: 'department-dermatology',
    category: 'Departments',
    title: 'Dermatology',
    description:
      'Complete skin care services from medical dermatology to cosmetic procedures for healthy, beautiful skin.',
    to: '/departments',
    icon: 'bi bi-droplet',
    keywords: ['skin', 'cosmetic', 'department'],
  },
  {
    id: 'department-oncology',
    category: 'Departments',
    title: 'Oncology',
    description:
      'Comprehensive cancer care with multidisciplinary approach and latest treatment options for all cancer types.',
    to: '/departments',
    icon: 'bi bi-ribbon',
    keywords: ['cancer', 'tumor', 'department'],
  },

  // Services
  {
    id: 'service-cardiology',
    category: 'Services',
    title: 'Cardiology Services',
    description:
      'Comprehensive heart care with advanced diagnostic tools and treatment options for cardiovascular conditions.',
    to: '/services',
    icon: 'bi bi-heart-pulse',
    keywords: ['heart', 'cardiac', 'cardiovascular', 'service'],
  },
  {
    id: 'service-neurology',
    category: 'Services',
    title: 'Neurology Services',
    description:
      'Expert neurological care for brain and nervous system disorders with state-of-the-art imaging technology.',
    to: '/services',
    icon: 'bi bi-activity',
    keywords: ['brain', 'nervous system', 'service'],
  },
  {
    id: 'service-orthopedics',
    category: 'Services',
    title: 'Orthopedic Services',
    description:
      'Specialized bone and joint treatment including sports medicine and reconstructive surgery procedures.',
    to: '/services',
    icon: 'bi bi-bandaid',
    keywords: ['bone', 'joint', 'sports medicine', 'service'],
  },
  {
    id: 'service-pediatrics',
    category: 'Services',
    title: 'Pediatric Services',
    description:
      'Dedicated healthcare for children from infancy through adolescence with specialized treatment protocols.',
    to: '/services',
    icon: 'bi bi-emoji-smile',
    keywords: ['children', 'child', 'infant', 'service'],
  },
  {
    id: 'service-emergency',
    category: 'Services',
    title: 'Emergency Care',
    description:
      '24/7 emergency medical services with rapid response teams and critical care capabilities.',
    to: '/services',
    icon: 'bi bi-truck',
    keywords: ['emergency', 'urgent', '24/7', 'critical care', 'service'],
  },
  {
    id: 'service-laboratory',
    category: 'Services',
    title: 'Laboratory Testing',
    description:
      'Advanced diagnostic laboratory services with comprehensive testing panels and rapid result delivery.',
    to: '/services',
    icon: 'bi bi-clipboard2-pulse',
    keywords: ['lab', 'blood test', 'diagnostics', 'testing', 'service'],
  },

  // Treatments
  {
    id: 'treatment-epilepsy',
    category: 'Treatments',
    title: 'Epilepsy Treatment',
    description: 'Specialist assessment and ongoing management for epilepsy and seizure disorders.',
    to: '/department-details',
    icon: 'bi bi-capsule',
    keywords: ['seizure', 'neurology', 'brain', 'treatment'],
  },
  {
    id: 'treatment-diagnostic-imaging',
    category: 'Treatments',
    title: 'Diagnostic Imaging',
    description: 'Advanced imaging and diagnostic support for accurate assessment and treatment planning.',
    to: '/department-details',
    icon: 'bi bi-images',
    keywords: ['mri', 'ct', 'scan', 'radiology', 'imaging'],
  },
  {
    id: 'treatment-stroke-prevention',
    category: 'Treatments',
    title: 'Stroke Prevention',
    description: 'Risk assessment and preventive care for stroke and cerebrovascular health.',
    to: '/department-details',
    icon: 'bi bi-shield-check',
    keywords: ['stroke', 'brain', 'prevention', 'neurology'],
  },
  {
    id: 'treatment-movement-disorders',
    category: 'Treatments',
    title: 'Movement Disorders',
    description: 'Evaluation and care for movement disorders affecting mobility and coordination.',
    to: '/department-details',
    icon: 'bi bi-person-walking',
    keywords: ['movement', 'parkinsons', 'neurology'],
  },
  {
    id: 'treatment-sleep-disorders',
    category: 'Treatments',
    title: 'Sleep Disorders',
    description: 'Diagnosis and treatment support for sleep-related conditions and concerns.',
    to: '/department-details',
    icon: 'bi bi-moon-stars',
    keywords: ['sleep', 'insomnia', 'neurology'],
  },
  {
    id: 'treatment-memory-care',
    category: 'Treatments',
    title: 'Memory Care',
    description: 'Support for memory changes and cognitive health concerns.',
    to: '/department-details',
    icon: 'bi bi-brain',
    keywords: ['memory', 'cognitive', 'neurology'],
  },
  {
    id: 'treatment-neurological-assessment',
    category: 'Treatments',
    title: 'Neurological Assessment',
    description: 'Comprehensive neurological examinations and personalised care planning.',
    to: '/department-details',
    icon: 'bi bi-clipboard2-check',
    keywords: ['assessment', 'neurology', 'examination'],
  },
  {
    id: 'treatment-brain-imaging',
    category: 'Treatments',
    title: 'Brain Imaging & Diagnosis',
    description: 'Brain and nervous system imaging with specialist diagnosis.',
    to: '/department-details',
    icon: 'bi bi-radioactive',
    keywords: ['brain', 'imaging', 'diagnosis', 'scan'],
  },
  {
    id: 'treatment-treatment-planning',
    category: 'Treatments',
    title: 'Treatment Planning',
    description: 'Personalised care plans based on each patient’s diagnosis and needs.',
    to: '/department-details',
    icon: 'bi bi-journal-medical',
    keywords: ['planning', 'care plan', 'treatment'],
  },
  {
    id: 'treatment-brain-monitoring',
    category: 'Treatments',
    title: 'Brain Monitoring',
    description: 'Ongoing monitoring for brain and nervous system conditions.',
    to: '/department-details',
    icon: 'bi bi-activity',
    keywords: ['brain', 'monitoring', 'neurology'],
  },
  {
    id: 'treatment-eeg',
    category: 'Treatments',
    title: 'EEG Testing',
    description: 'EEG testing to assess electrical activity in the brain.',
    to: '/department-details',
    icon: 'bi bi-lightning-charge',
    keywords: ['eeg', 'brain', 'test', 'neurology'],
  },
  {
    id: 'treatment-neurological-exam',
    category: 'Treatments',
    title: 'Neurological Exam',
    description: 'Detailed neurological examination and specialist review.',
    to: '/department-details',
    icon: 'bi bi-stethoscope',
    keywords: ['exam', 'neurology', 'assessment'],
  },
  {
    id: 'treatment-ecg',
    category: 'Treatments',
    title: 'ECG Analysis',
    description: 'Heart rhythm and electrical activity assessment as part of cardiac care.',
    to: '/departments',
    icon: 'bi bi-heart-pulse',
    keywords: ['ecg', 'heart', 'cardiology', 'test'],
  },
  {
    id: 'treatment-heart-monitoring',
    category: 'Treatments',
    title: 'Heart Monitoring',
    description: 'Ongoing cardiac monitoring for heart health and treatment follow-up.',
    to: '/departments',
    icon: 'bi bi-heart',
    keywords: ['heart', 'monitoring', 'cardiology'],
  },
  {
    id: 'treatment-blood-tests',
    category: 'Treatments',
    title: 'Blood Tests',
    description: 'Laboratory blood testing to support diagnosis and treatment decisions.',
    to: '/departments',
    icon: 'bi bi-droplet-half',
    keywords: ['blood', 'lab', 'test', 'diagnostics'],
  },
  {
    id: 'treatment-retinal-imaging',
    category: 'Treatments',
    title: 'Retinal Imaging',
    description: 'Detailed retinal imaging for eye health assessment.',
    to: '/departments',
    icon: 'bi bi-eye',
    keywords: ['eye', 'retina', 'ophthalmology', 'imaging'],
  },
  {
    id: 'treatment-vision-testing',
    category: 'Treatments',
    title: 'Vision Testing',
    description: 'Vision assessment and eye care planning with specialist support.',
    to: '/departments',
    icon: 'bi bi-eyeglasses',
    keywords: ['eye', 'vision', 'ophthalmology', 'test'],
  },
  {
    id: 'treatment-cosmetic-dentistry',
    category: 'Treatments',
    title: 'Cosmetic Dentistry',
    description: 'Cosmetic dental care focused on the appearance of your smile.',
    to: '/departments',
    icon: 'bi bi-emoji-smile',
    keywords: ['dental', 'teeth', 'dentistry', 'cosmetic'],
  },
  {
    id: 'treatment-orthodontics',
    category: 'Treatments',
    title: 'Orthodontics',
    description: 'Orthodontic assessment and treatment for tooth alignment.',
    to: '/departments',
    icon: 'bi bi-align-center',
    keywords: ['dental', 'teeth', 'braces', 'orthodontics'],
  },
  {
    id: 'treatment-minimally-invasive',
    category: 'Treatments',
    title: 'Minimally Invasive Surgery',
    description: 'Surgical care using minimally invasive techniques where appropriate.',
    to: '/departments',
    icon: 'bi bi-scissors',
    keywords: ['surgery', 'operation', 'minimally invasive'],
  },
  {
    id: 'treatment-recovery-support',
    category: 'Treatments',
    title: 'Recovery Support',
    description: 'Post-treatment recovery support and follow-up care.',
    to: '/departments',
    icon: 'bi bi-hand-thumbs-up',
    keywords: ['recovery', 'rehabilitation', 'surgery'],
  },

  // FAQs
  {
    id: 'faq-1',
    category: 'FAQs',
    title: 'Donec sollicitudin molestie malesuada proin eget tortor?',
    description:
      'Curabitur arcu erat, accumsan id imperdiet et, porttitor at sem. Donec rutrum congue leo eget malesuada.',
    to: '/faq',
    icon: 'bi bi-question-circle',
    keywords: ['faq', 'question', 'answer'],
  },
  {
    id: 'faq-2',
    category: 'FAQs',
    title: 'Sed porttitor lectus nibh vivamus magna justo?',
    description:
      'Nulla porttitor accumsan tincidunt. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a.',
    to: '/faq',
    icon: 'bi bi-question-circle',
    keywords: ['faq', 'question', 'answer'],
  },
  {
    id: 'faq-3',
    category: 'FAQs',
    title: 'Pellentesque habitant morbi tristique senectus?',
    description:
      'Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Curabitur aliquet quam id dui posuere blandit.',
    to: '/faq',
    icon: 'bi bi-question-circle',
    keywords: ['faq', 'question', 'answer'],
  },
  {
    id: 'faq-4',
    category: 'FAQs',
    title: 'Lorem ipsum dolor sit amet consectetur adipiscing?',
    description:
      'Praesent sapien massa, convallis a pellentesque nec, egestas non nisi. Vestibulum ante ipsum primis in faucibus.',
    to: '/faq',
    icon: 'bi bi-question-circle',
    keywords: ['faq', 'question', 'answer'],
  },
  {
    id: 'faq-5',
    category: 'FAQs',
    title: 'Curabitur aliquet quam id dui posuere blandit?',
    description:
      'Donec sollicitudin molestie malesuada. Proin eget tortor risus. Quisque velit nisi, pretium ut lacinia in.',
    to: '/faq',
    icon: 'bi bi-question-circle',
    keywords: ['faq', 'question', 'answer'],
  },
]
