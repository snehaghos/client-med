import { AppLink } from '@/components/common/AppLink'
import { PageTitle } from '@/components/common/PageTitle'

export default function NotFoundPage() {
  return (
<main className="main">

    
    <PageTitle heading="404" current="404" />

    
    <section id="error-404" className="error-404 section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="flex flex-wrap -mx-3">
          <div className="px-3 w-full lg:w-2/3 mx-auto text-center">

            <div className="error-number" data-aos="zoom-in" data-aos-delay="200">
              404
            </div>

            <h1 className="error-title" data-aos="fade-up" data-aos-delay="300">
              Page Not Found
            </h1>

            <p className="error-description" data-aos="fade-up" data-aos-delay="400">
              The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
              Please use the links below to find your way around the Sonoscan Hospital website.
            </p>

            <div className="error-actions" data-aos="fade-up" data-aos-delay="500">
              <a href="/" className="btn-primary">
                <i className="bi bi-house"></i>
                Back to Home
              </a>
              <AppLink to="/doctors" className="btn-secondary">
                <i className="bi bi-search"></i>
                Search Site
              </AppLink>
            </div>

          </div>
        </div>

        <div className="flex flex-wrap -mx-3 mt-12">
          <div className="px-3 w-full lg:w-5/6 mx-auto">

            <div className="helpful-links" data-aos="fade-up" data-aos-delay="600">
              <h3>You might be looking for:</h3>
              <div className="links-grid">
                <AppLink to="/about" className="link-item">
                  <i className="bi bi-info-circle"></i>
                  <span>About Us</span>
                </AppLink>
                <AppLink to="/contact" className="link-item">
                  <i className="bi bi-telephone"></i>
                  <span>Contact</span>
                </AppLink>
                <AppLink to="/services" className="link-item">
                  <i className="bi bi-grid-3x3-gap"></i>
                  <span>Services</span>
                </AppLink>
                <AppLink to="/gallery" className="link-item">
                  <i className="bi bi-journal-text"></i>
                  <span>Gallery</span>
                </AppLink>
                <AppLink to="/doctors" className="link-item">
                  <i className="bi bi-person-badge"></i>
                  <span>Doctors</span>
                </AppLink>
                <AppLink to="/faq" className="link-item">
                  <i className="bi bi-question-circle"></i>
                  <span>FAQs</span>
                </AppLink>
                <AppLink to="/privacy" className="link-item">
                  <i className="bi bi-shield-check"></i>
                  <span>Privacy Policy</span>
                </AppLink>
              </div>
            </div>

          </div>
        </div>

      </div>

    </section>

  </main>
  )
}
