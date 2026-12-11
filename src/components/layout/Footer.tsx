import type { RoutePath } from '@/components/common/AppLink'
import { AppLink } from '@/components/common/AppLink'

type FooterColumn = {
  title: string
  links: Array<{ label: string; to: RoutePath }>
}

const columns: Array<FooterColumn> = [
  {
    title: 'Studio',
    links: [
      { label: 'Our Story', to: '/about' },
      { label: 'Design Process', to: '/about' },
      { label: 'Portfolio', to: '/gallery' },
      { label: 'Case Studies', to: '/testimonials' },
      { label: 'Awards', to: '/about' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Brand Identity', to: '/services' },
      { label: 'Web Design', to: '/services' },
      { label: 'Mobile Apps', to: '/services' },
      { label: 'Digital Strategy', to: '/departments' },
      { label: 'Consultation', to: '/appointment' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Design Blog', to: '/faq' },
      { label: 'Style Guide', to: '/about' },
      { label: 'Free Assets', to: '/gallery' },
      { label: 'Tutorials', to: '/services' },
      { label: 'Inspiration', to: '/testimonials' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Start Project', to: '/appointment' },
      { label: 'Schedule Call', to: '/appointment' },
      { label: 'Join Newsletter', to: '/contact' },
      { label: 'Follow Updates', to: '/testimonials' },
      { label: 'Partnership', to: '/contact' },
    ],
  },
]

export function Footer() {
  return (
    <footer id="footer" className="footer-16 footer position-relative">
      <div className="container">
        <div className="footer-main" data-aos="fade-up" data-aos-delay="100">
          <div className="row align-items-start">
            <div className="col-lg-5">
              <div className="brand-section">
                <AppLink to="/" className="logo d-flex align-items-center mb-4">
                  <span className="sitename">Clinic</span>
                </AppLink>
                <p className="brand-description">
                  Crafting exceptional digital experiences through thoughtful design and innovative
                  solutions that elevate your brand presence.
                </p>

                <div className="contact-info mt-5">
                  <div className="contact-item">
                    <i className="bi bi-geo-alt"></i>
                    <span>27B Park Street, Kolkata, West Bengal 700016, India</span>
                  </div>
                  <div className="contact-item">
                    <i className="bi bi-telephone"></i>
                    <span>
                      <a href="tel:+913345678901">+91 33 4567 8901</a>
                    </span>
                  </div>
                  <div className="contact-item">
                    <i className="bi bi-envelope"></i>
                    <span>
                      <a href="mailto:clinic@example.com">clinic@example.com</a>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="footer-nav-wrapper">
                <div className="row">
                  {columns.map((column) => (
                    <div key={column.title} className="col-6 col-lg-3">
                      <div className="nav-column">
                        <h6>{column.title}</h6>
                        <nav className="footer-nav">
                          {column.links.map((link) => (
                            <AppLink key={link.label} to={link.to}>
                              {link.label}
                            </AppLink>
                          ))}
                        </nav>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="bottom-content" data-aos="fade-up" data-aos-delay="300">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div className="copyright">
                  <p>
                    © <span className="sitename">Clinic</span>. All rights reserved.
                  </p>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="legal-links">
                  <AppLink to="/privacy">Privacy Policy</AppLink>
                  <AppLink to="/terms">Terms of Service</AppLink>
                  <AppLink to="/privacy">Cookie Policy</AppLink>
                  <div className="credits">
                    Designed by <a href="https://bootstrapmade.com/">BootstrapMade</a>. Distributed by{' '}
                    <a href="https://themewagon.com" target="_blank" rel="noreferrer">
                      ThemeWagon
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
