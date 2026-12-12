import { Link } from '@tanstack/react-router'

import DataIcon from '@/components/common/DataIcon'
import { PageTitle } from '@/components/common/PageTitle'
import { departments } from '@/data/hospital'

export default function DepartmentsPage() {
  return (
<main className="main">

    
    <PageTitle heading="Departments" current="Departments" />

    
    <section id="departments-tabs" className="departments-tabs section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="medical-specialties">
          <div className="row">
            <div className="col-12">
              <div className="specialty-navigation">
                <div className="nav nav-pills d-flex" id="specialty-tabs" role="tablist" data-aos="fade-up" data-aos-delay="400">
                  {departments.map((department, index) => (
                    <a
                      key={department.id}
                      className={`nav-link department-tab${index === 0 ? ' active' : ''}`}
                      id={`${department.id}-tab`}
                      data-bs-toggle="pill"
                      href={`#departments-tabs-${department.id}`}
                      role="tab"
                      aria-controls={`departments-tabs-${department.id}`}
                      aria-selected={index === 0 ? 'true' : 'false'}
                      data-aos="fade-up"
                      data-aos-delay={String(100 + index * 50)}
                    >
                      {department.shortName}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="tab-content department-content" id="specialty-content" data-aos="fade-up" data-aos-delay="500">

                {departments.map((department, index) => (
                  <div
                    key={department.id}
                    className={`tab-pane fade${index === 0 ? ' show active' : ''}`}
                    id={`departments-tabs-${department.id}`}
                    role="tabpanel"
                    aria-labelledby={`${department.id}-tab`}
                  >
                    <div className="row department-layout">
                      <div className="col-lg-4 order-lg-2">
                        <div className="department-image">
                          <img src={department.image} alt={`${department.name} Department`} className="img-fluid" />
                        </div>
                      </div>
                      <div className="col-lg-8 order-lg-1">
                        <div className="department-info">
                          <h2 className="department-title">{department.title}</h2>
                          <p className="department-description">{department.summary}</p>

                          <div className="row mt-4">
                            {department.services.map((service) => (
                              <div className="col-md-6" key={service.title}>
                                <div className="service-item">
                                  <div className="service-icon">
                                    <DataIcon name={service.icon} size={26} />
                                  </div>
                                  <div className="service-content">
                                    <h4>{service.title}</h4>
                                    <p>{service.description}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>

                          <Link
                            to="/department-details"
                            search={{ dept: department.id }}
                            className="learn-more d-inline-flex mt-3"
                          >
                            <span>View Department Details</span>
                            <i className="fas fa-arrow-right"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

              </div>
            </div>
          </div>
        </div>

      </div>

    </section>

    
    <section id="departments" className="departments section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row g-5">

          {departments.map((department, index) => (
            <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={String(100 + (index % 3) * 100)} key={department.id}>
              <div className="department-card">
                <div className="department-icon">
                  <DataIcon name={department.icon} size={30} />
                </div>
                <div className="department-image">
                  <img src={department.image} alt={`${department.name} Department`} className="img-fluid" />
                </div>
                <div className="department-content">
                  <h3>{department.name}</h3>
                  <p>{department.intro}</p>
                  <Link
                    to="/department-details"
                    search={{ dept: department.id }}
                    className="learn-more"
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
