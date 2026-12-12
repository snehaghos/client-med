import { initAboutData } from './about'
import { initFaqData } from './faq'
import { initGalleryData } from './gallery'
import { initHomeData } from './home'
import { initHospitalData } from './hospital'
import { initSearchData } from './search'
import { initTestimonialsData } from './testimonials'

/**
 * Loads every JSON file from `public/data` before the app renders.
 * Search data is built after hospitals and FAQs so it can reuse them.
 */
export async function loadSiteData() {
  await initHospitalData()
  await Promise.all([
    initHomeData(),
    initGalleryData(),
    initFaqData(),
    initTestimonialsData(),
    initAboutData(),
  ])
  await initSearchData()
}
