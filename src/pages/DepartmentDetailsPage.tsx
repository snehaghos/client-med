import { useSearch } from '@tanstack/react-router'

import { AppLink } from '@/components/common/AppLink'
import DataIcon from '@/components/common/DataIcon'
import { PageTitle } from '@/components/common/PageTitle'
import { getDepartment, hospitalInfo } from '@/data/hospital'

export default function DepartmentDetailsPage() {
  const { dept } = useSearch({ from: '/department-details' })
  const department = getDepartment(dept)

  return (
<main className="main">

    
    <PageTitle heading="Department Details" current={department.name} />

    
    <section id="department-details" className="department-details section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row">
          <div className="col-xl-6 col-lg-7">
            <div className="department-hero" data-aos="fade-right" data-aos-delay="200">
              <div className="badge-wrap">
                <span className="specialty-badge">{department.badge}</span>
              </div>
              <h1 className="department-title">{department.title}</h1>
              <p className="department-intro">{department.intro}</p>

              <div className="key-highlights">
                {department.highlights.map((highlight) => (
                  <div className="highlight-item" key={highlight.label}>
                    <span className="highlight-number">{highlight.value}</span>
                    <span className="highlight-text">{highlight.label}</span>
                  </div>
                ))}
              </div>

              <div className="action-group">
                <AppLink to="/appointment" className="btn-primary">Schedule Consultation</AppLink>
                <AppLink to="/services" className="btn-secondary">
                  <span>View All Services</span>
                  <i className="bi bi-arrow-right"></i>
                </AppLink>
              </div>
            </div>
          </div>

          <div className="col-xl-6 col-lg-5">
            <div className="department-visual" data-aos="fade-left" data-aos-delay="300">
              <div className="image-container">
                <img src={department.image} alt={`${department.name} Department`} className="img-fluid primary-image" />
                <div className="floating-card" data-aos="zoom-in" data-aos-delay="500">
                  <div className="card-icon">
                    <DataIcon name={department.icon} size={30} />
                  </div>
                  <div className="card-content">
                    <h4>{department.name}</h4>
                    <p>Sonoscan Hospital, Malda</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="services-overview" data-aos="fade-up" data-aos-delay="400">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="overview-header">
                <h3>Our {department.name} Services</h3>
                <p>{department.summary}</p>
              </div>
            </div>
          </div>

          <div className="row gy-4 services-grid">
            {department.services.map((service, index) => (
              <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={String(500 + index * 50)} key={service.title}>
                <div className="service-item">
                  <div className="service-icon">
                    <DataIcon name={service.icon} size={26} />
                  </div>
                  <h4>{service.title}</h4>
                  <p>{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="expert-care-section" data-aos="fade-up" data-aos-delay="800">
          <div className="row align-items-center">
            <div className="col-lg-5" data-aos="fade-right" data-aos-delay="900">
              <div className="expert-image">
                <img src="/assets/img/health/neurology-4.webp" alt="Sonoscan Hospital specialists" className="img-fluid" />
              </div>
            </div>

            <div className="col-lg-7" data-aos="fade-left" data-aos-delay="900">
              <div className="expert-content">
                <h3>Specialist Care at Sonoscan Hospital</h3>
                <p className="lead">{department.intro}</p>

                <div className="expertise-list">
                  {department.features.map((feature) => (
                    <div className="expertise-item" key={feature}>
                      <i className="bi bi-check2"></i>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="contact-info">
                  <div className="contact-item">
                    <i className="bi bi-telephone"></i>
                    <div>
                      <span className="contact-label">Emergency &amp; Ambulance</span>
                      <span className="contact-value">{hospitalInfo.phone}</span>
                    </div>
                  </div>
                  <div className="contact-item">
                    <i className="bi bi-calendar-check"></i>
                    <div>
                      <span className="contact-label">Appointments</span>
                      <span className="contact-value">Call {hospitalInfo.phone} / {hospitalInfo.phoneAlt}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </section>

  </main>
  )
}
