import { useEffect } from 'react'

const swiperConfig: Record<string, unknown> = {
  loop: true,
  speed: 600,
  autoplay: { delay: 5000 },
  slidesPerView: 3,
  spaceBetween: 24,
  pagination: {
    el: '.swiper-pagination',
    type: 'bullets',
    clickable: true,
  },
  breakpoints: {
    320: { slidesPerView: 1, spaceBetween: 16 },
    768: { slidesPerView: 2, spaceBetween: 24 },
    1200: { slidesPerView: 3, spaceBetween: 24 },
  },
}

let swiperInstances: Array<{ destroy: () => void }> = []
let lightboxInstance: { destroy: () => void } | null = null

const titles: Record<string, string> = {
  '/': 'Index - Clinic Bootstrap Template',
  '/about': 'About - Clinic Bootstrap Template',
  '/departments': 'Departments - Clinic Bootstrap Template',
  '/services': 'Services - Clinic Bootstrap Template',
  '/doctors': 'Doctors - Clinic Bootstrap Template',
  '/department-details': 'Department Details - Clinic Bootstrap Template',
  '/service-details': 'Service Details - Clinic Bootstrap Template',
  '/appointment': 'Appointment - Clinic Bootstrap Template',
  '/testimonials': 'Testimonials - Clinic Bootstrap Template',
  '/faq': 'Faq - Clinic Bootstrap Template',
  '/gallery': 'Gallery - Clinic Bootstrap Template',
  '/terms': 'Terms - Clinic Bootstrap Template',
  '/privacy': 'Privacy - Clinic Bootstrap Template',
  '/contact': 'Contact - Clinic Bootstrap Template',
  '/search': 'Search - Clinic Bootstrap Template',
  '/404': '404 - Clinic Bootstrap Template',
}

export function usePageEffects(pathname: string) {
  useEffect(() => {
    document.title = titles[pathname] ?? 'Clinic Bootstrap Template'

    if (window.AOS) {
      window.AOS.init({ duration: 600, easing: 'ease-in-out', once: true, mirror: false })
      window.AOS.refreshHard()
    }

    if (window.PureCounter) {
      new window.PureCounter()
    }

    if (lightboxInstance) {
      lightboxInstance.destroy()
      lightboxInstance = null
    }
    if (window.GLightbox) {
      lightboxInstance = window.GLightbox({ selector: '.glightbox' })
    }

    swiperInstances.forEach((instance) => instance.destroy())
    swiperInstances = []
    if (window.Swiper) {
      document.querySelectorAll<HTMLElement>('.init-swiper').forEach((element) => {
        const instance = new window.Swiper!(element, swiperConfig)
        swiperInstances.push(instance)
      })
    }

    return () => {
      if (lightboxInstance) {
        lightboxInstance.destroy()
        lightboxInstance = null
      }
      swiperInstances.forEach((instance) => instance.destroy())
      swiperInstances = []
    }
  }, [pathname])
}

export function useTemplateBehavior() {
  useEffect(() => {
    const toggleScrolled = () => {
      const header = document.querySelector('#header')
      if (
        !header?.classList.contains('scroll-up-sticky') &&
        !header?.classList.contains('sticky-top') &&
        !header?.classList.contains('fixed-top')
      ) {
        return
      }
      document.body.classList.toggle('scrolled', window.scrollY > 100)
    }

    const toggleScrollTop = () => {
      document.querySelector('.scroll-top')?.classList.toggle('active', window.scrollY > 100)
    }

    const scrollTopButton = document.querySelector<HTMLAnchorElement>('.scroll-top')
    const onScrollTopClick = (event: MouseEvent) => {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const onFaqClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      const trigger = target.closest('.faq-header, .faq-toggle')
      if (!trigger) return
      trigger.closest('.faq-item')?.classList.toggle('faq-active')
    }

    document.addEventListener('scroll', toggleScrolled)
    document.addEventListener('scroll', toggleScrollTop)
    document.addEventListener('click', onFaqClick)
    scrollTopButton?.addEventListener('click', onScrollTopClick)
    toggleScrolled()
    toggleScrollTop()

    return () => {
      document.removeEventListener('scroll', toggleScrolled)
      document.removeEventListener('scroll', toggleScrollTop)
      document.removeEventListener('click', onFaqClick)
      scrollTopButton?.removeEventListener('click', onScrollTopClick)
      document.body.classList.remove('scrolled')
    }
  }, [])
}
