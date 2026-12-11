import { PageTitle } from '@/components/common/PageTitle'
import { branches, hospitalInfo, technologyInfrastructure } from '@/data/hospital'

export default function AboutPage() {
  return (
<main className="main">

    
    <PageTitle heading="About Sonoscan" current="About" />

    
    <section id="about" className="about section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row align-items-center">
          <div className="col-lg-6" data-aos="fade-right" data-aos-delay="100">
            <div className="about-content">
              <h2>Quality Healthcare at an Affordable Cost</h2>
              <p className="lead">Sonoscan, one of the best diagnostic chains in West Bengal, started its
                journey with a mission to provide quality healthcare at an affordable cost for society.</p>

              <p>It initiated state-of-the-art diagnostic and multispecialty services in 1990 at
                Malda, with a full-time panel of reputed radiologists, pathologists and highly
                experienced paramedics. With the growth of medical demand, inpatient admissions for
                neurosurgery, critical care and dialysis began in 2007, followed by general medicine,
                general surgery, ENT and orthopaedic surgery in 2018. Today Sonoscan treats more than
                one lakh patients per month.</p>

              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-number" data-purecounter-start="0" data-purecounter-end="1990" data-purecounter-duration="2">1990</span>
                  <span className="stat-label">Started in Malda</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number" data-purecounter-start="0" data-purecounter-end="100000" data-purecounter-duration="2">100000</span>
                  <span className="stat-label">Patients Per Month</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number" data-purecounter-start="0" data-purecounter-end="5" data-purecounter-duration="2">5</span>
                  <span className="stat-label">Locations</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
            <div className="image-wrapper">
              <img src="/assets/img/health/facilities-6.webp" className="img-fluid main-image" alt="Sonoscan Hospital" />
              <div className="floating-image" data-aos="zoom-in" data-aos-delay="400">
                <img src="/assets/img/health/staff-8.webp" className="img-fluid" alt="Sonoscan care team" />
              </div>
            </div>
          </div>
        </div>

        <div className="values-section" data-aos="fade-up" data-aos-delay="300">
          <div className="row">
            <div className="col-lg-12 text-center">
              <h3>Our Mission &amp; Values</h3>
              <p className="section-description">These principles guide everything we do in our commitment to
                accessible, affordable healthcare</p>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="100">
              <div className="value-item">
                <div className="value-icon">
                  <i className="bi bi-heart-pulse"></i>
                </div>
                <h4>Compassion</h4>
                <p>We strive to bring world-class healthcare services closer to patients and their
                  families, with the dedicated service that is our legacy.</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="200">
              <div className="value-item">
                <div className="value-icon">
                  <i className="bi bi-shield-check"></i>
                </div>
                <h4>Accuracy</h4>
                <p>Our diagnostic and hospital services are supported by qualified specialists and
                  well-experienced paramedics.</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="300">
              <div className="value-item">
                <div className="value-icon">
                  <i className="bi bi-people"></i>
                </div>
                <h4>Integrity</h4>
                <p>We continue our journey with commitment and assurance to provide the best affordable
                  services with sincerity and integrity.</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="400">
              <div className="value-item">
                <div className="value-icon">
                  <i className="bi bi-lightbulb"></i>
                </div>
                <h4>Innovation</h4>
                <p>We keep upgrading our expertise and technology so that advanced care remains
                  accessible to all patients.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="certifications-section" data-aos="fade-up" data-aos-delay="400">
          <div className="row">
            <div className="col-lg-12 text-center">
              <h3>Our Healthcare Network</h3>
              <p className="section-description">Hospital, multispecialty outdoor and diagnostic services across
                the Sonoscan network</p>
            </div>
          </div>

          <div className="row justify-content-center">
            {branches.map((branch, index) => (
              <div className="col-lg-2 col-md-3 col-sm-4 col-6" data-aos="zoom-in" data-aos-delay={String(100 + index * 100)} key={branch.name}>
                <div className="certification-item">
                  <span>{branch.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="values-section" data-aos="fade-up" data-aos-delay="450">
          <div className="row">
            <div className="col-lg-12 text-center">
              <h3>Technological Infrastructure</h3>
              <p className="section-description">Our operating theatres and wards are equipped with
                industry-leading machinery</p>
            </div>
          </div>

          <div className="row">
            {technologyInfrastructure.slice(0, 4).map((item, index) => (
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={String(100 + index * 100)} key={item.label}>
                <div className="value-item">
                  <div className="value-icon">
                    <i className={item.icon}></i>
                  </div>
                  <h4>{item.label}</h4>
                  <p>{item.title}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="row justify-content-center mt-3">
            <div className="col-lg-8 text-center">
              <p className="section-description">
                Sonoscan Hospital, {hospitalInfo.addressShort} — {hospitalInfo.tagline}.
              </p>
            </div>
          </div>
        </div>

      </div>

    </section>

  </main>
  )
}
