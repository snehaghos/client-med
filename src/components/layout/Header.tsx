import { useEffect, useState } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'

import { NavSearch } from '@/components/search/NavSearch'
import '@/styles/search.css'

const morePages = [
  { label: 'Department Details', to: '/department-details' },
  { label: 'Service Details', to: '/service-details' },
  { label: 'Appointment', to: '/appointment' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Frequently Asked Questions', to: '/faq' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Terms', to: '/terms' },
  { label: 'Privacy', to: '/privacy' },
  { label: '404', to: '/404' },
] as const

const demoDropdown = [
  { label: 'Dropdown 1', to: '/departments' },
  {
    label: 'Deep Dropdown',
    children: [
      { label: 'Deep Dropdown 1', to: '/services' },
      { label: 'Deep Dropdown 2', to: '/doctors' },
      { label: 'Deep Dropdown 3', to: '/gallery' },
      { label: 'Deep Dropdown 4', to: '/faq' },
      { label: 'Deep Dropdown 5', to: '/contact' },
    ],
  },
  { label: 'Dropdown 2', to: '/services' },
  { label: 'Dropdown 3', to: '/doctors' },
  { label: 'Dropdown 4', to: '/contact' },
] as const

const primaryLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Departments', to: '/departments' },
  { label: 'Services', to: '/services' },
  { label: 'Doctors', to: '/doctors' },
] as const

type DropdownKey = 'more' | 'demo' | 'deep'

export function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdowns, setOpenDropdowns] = useState<Record<DropdownKey, boolean>>({
    more: false,
    demo: false,
    deep: false,
  })

  useEffect(() => {
    document.body.classList.toggle('mobile-nav-active', mobileOpen)
    return () => document.body.classList.remove('mobile-nav-active')
  }, [mobileOpen])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const toggleDropdown = (key: DropdownKey) => {
    setOpenDropdowns((current) => ({ ...current, [key]: !current[key] }))
  }

  const closeMobile = () => setMobileOpen(false)
  const isActive = (to: string) => pathname === to

  return (
    <header id="header" className="header fixed-top">
      <div className="topbar d-flex align-items-center dark-background">
        <div className="container d-flex justify-content-center justify-content-md-between">
          <div className="contact-info d-flex align-items-center">
            <i className="bi bi-envelope d-flex align-items-center">
              <a href="mailto:clinic@example.com">clinic@example.com</a>
            </i>
            <i className="bi bi-phone d-flex align-items-center ms-4">
              <span>+91 33 4567 8900</span>
            </i>
          </div>
          <div className="social-links d-none d-md-flex align-items-center">
            <a
              href="https://twitter.com"
              className="twitter"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
            >
              <i className="bi bi-twitter-x"></i>
            </a>
            <a
              href="https://facebook.com"
              className="facebook"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <i className="bi bi-facebook"></i>
            </a>
            <a
              href="https://instagram.com"
              className="instagram"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <i className="bi bi-instagram"></i>
            </a>
            <a
              href="https://linkedin.com"
              className="linkedin"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <i className="bi bi-linkedin"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="branding d-flex align-items-cente">
        <div className="container position-relative d-flex align-items-center justify-content-between">
          <Link to="/" className="logo d-flex align-items-center" onClick={closeMobile}>
            <h1 className="sitename">Clinic</h1>
          </Link>

          <NavSearch />

          <nav id="navmenu" className="navmenu">
            <ul>
              {primaryLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={isActive(link.to) ? 'active' : undefined}
                    onClick={closeMobile}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

              <li className={`dropdown${openDropdowns.more ? ' active' : ''}`}>
                <a href="#" onClick={(event) => event.preventDefault()}>
                  <span>More Pages</span>{' '}
                  <i
                    className="bi bi-chevron-down toggle-dropdown"
                    role="button"
                    aria-label="Toggle More Pages menu"
                    onClick={(event) => {
                      event.preventDefault()
                      event.stopPropagation()
                      toggleDropdown('more')
                    }}
                  ></i>
                </a>
                <ul className={openDropdowns.more ? 'dropdown-active' : undefined}>
                  {morePages.map((page) => (
                    <li key={page.to}>
                      <Link
                        to={page.to}
                        className={isActive(page.to) ? 'active' : undefined}
                        onClick={closeMobile}
                      >
                        {page.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>

              <li className={`dropdown${openDropdowns.demo ? ' active' : ''}`}>
                <a href="#" onClick={(event) => event.preventDefault()}>
                  <span>Dropdown</span>{' '}
                  <i
                    className="bi bi-chevron-down toggle-dropdown"
                    role="button"
                    aria-label="Toggle Dropdown menu"
                    onClick={(event) => {
                      event.preventDefault()
                      event.stopPropagation()
                      toggleDropdown('demo')
                    }}
                  ></i>
                </a>
                <ul className={openDropdowns.demo ? 'dropdown-active' : undefined}>
                  {demoDropdown.map((item) =>
                    'children' in item ? (
                      <li
                        key={item.label}
                        className={`dropdown${openDropdowns.deep ? ' active' : ''}`}
                      >
                        <a href="#" onClick={(event) => event.preventDefault()}>
                          <span>{item.label}</span>{' '}
                          <i
                            className="bi bi-chevron-down toggle-dropdown"
                            role="button"
                            aria-label="Toggle Deep Dropdown menu"
                            onClick={(event) => {
                              event.preventDefault()
                              event.stopPropagation()
                              toggleDropdown('deep')
                            }}
                          ></i>
                        </a>
                        <ul className={openDropdowns.deep ? 'dropdown-active' : undefined}>
                          {item.children.map((child) => (
                            <li key={child.to}>
                              <Link to={child.to} onClick={closeMobile}>
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </li>
                    ) : (
                      <li key={item.label}>
                        <Link to={item.to} onClick={closeMobile}>
                          {item.label}
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
              </li>

              <li>
                <Link
                  to="/contact"
                  className={isActive('/contact') ? 'active' : undefined}
                  onClick={closeMobile}
                >
                  Contact
                </Link>
              </li>
            </ul>
            <i
              className={`mobile-nav-toggle d-xl-none bi ${mobileOpen ? 'bi-x' : 'bi-list'}`}
              role="button"
              tabIndex={0}
              aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
              onClick={() => setMobileOpen((open) => !open)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setMobileOpen((open) => !open)
                }
              }}
            ></i>
          </nav>
        </div>
      </div>
    </header>
  )
}
