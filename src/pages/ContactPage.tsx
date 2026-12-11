import { ContactForm } from '@/components/forms/ContactForm'
import { PageTitle } from '@/components/common/PageTitle'

export default function ContactPage() {
  return (
<main className="main">

    
    <PageTitle heading="Contact" current="Contact" />

    
    <section id="contact" className="contact section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row g-5">
          <div className="col-lg-5">
            <div className="contact-info-wrapper">
              <div className="contact-info-item" data-aos="fade-up" data-aos-delay="100">
                <div className="info-icon">
                  <i className="bi bi-geo-alt"></i>
                </div>
                <div className="info-content">
                  <h3>Our Address</h3>
                  <p>27B Park Street, Kolkata, West Bengal 700016, India</p>
                </div>
              </div>

              <div className="contact-info-item" data-aos="fade-up" data-aos-delay="200">
                <div className="info-icon">
                  <i className="bi bi-envelope"></i>
                </div>
                <div className="info-content">
                  <h3>Email Address</h3>
                  <p><a href="mailto:clinic@example.com">clinic@example.com</a></p>
                </div>
              </div>

              <div className="contact-info-item" data-aos="fade-up" data-aos-delay="250">
                <div className="info-icon">
                  <i className="bi bi-telephone"></i>
                </div>
                <div className="info-content">
                  <h3>Phone Number</h3>
                  <p><a href="tel:+913345678900">+91 33 4567 8900</a></p>
                </div>
              </div>

              <div className="contact-info-item" data-aos="fade-up" data-aos-delay="300">
                <div className="info-icon">
                  <i className="bi bi-headset"></i>
                </div>
                <div className="info-content">
                  <h3>Hours of Operation</h3>
                  <p>Sunday-Fri: 9 AM - 6 PM</p>
                  <p>Saturday: 9 AM - 4 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="contact-form-card" data-aos="fade-up" data-aos-delay="200">
              <h2>Send us a Message</h2>
              <p className="mb-4">Have questions or want to learn more? Reach out to us and our team will get back to you
                shortly.</p>

              <ContactForm />
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid map-container" data-aos="fade-up" data-aos-delay="200">
        <div className="map-overlay"></div>
        <iframe
          src="https://www.google.com/maps?q=Park%20Street%2C%20Kolkata%2C%20West%20Bengal%2C%20India&output=embed"
          width="100%"
          height="500"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Clinic location in Kolkata"
        ></iframe>
      </div>

    </section>

  </main>
  )
}
