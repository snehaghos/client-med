import { Link } from '@tanstack/react-router'

import { PageTitle } from '@/components/common/PageTitle'
import { services } from '@/data/hospital'

export default function ServicesPage() {
  return (
<main className="main">

    
    <PageTitle heading="Services" current="Services" />

    
    <section id="services" className="services section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row gy-4">

          {services.map((service, index) => (
            <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={String(200 + index * 50)} key={service.id}>
              <div className="service-item">
                <div className="service-image">
                  <img src={service.image} alt={`${service.name} Services`} className="img-fluid" />
                  <div className="service-overlay">
                    <i className={service.icon}></i>
                  </div>
                </div>
                <div className="service-content">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <div className="service-features">
                    {service.features.map((feature) => (
                      <span className="feature-item" key={feature}>
                        <i className="fas fa-check"></i> {feature}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/service-details"
                    search={{ service: service.id }}
                    className="service-btn"
                  >
                    <span>Learn More</span>
                    <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}

        </div>

      </div>

    </section>

  </main>
  )
}
