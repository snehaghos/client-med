import { PageTitle } from '@/components/common/PageTitle'
import { AnimatedNumber } from '@/components/common/AnimatedNumber'
import { aboutStats, aboutValues } from '@/data/about'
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
                {aboutStats.map((stat) => (
                  <div className="stat-item" key={stat.label}>
                    <AnimatedNumber value={stat.value} className="stat-number" />
                    <span className="stat-label">{stat.label}</span>
                  </div>
                ))}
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
            {aboutValues.map((value, index) => (
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={String(100 + index * 100)} key={value.title}>
                <div className="value-item">
                  <div className="value-icon">
                    <i className={value.icon}></i>
                  </div>
                  <h4>{value.title}</h4>
                  <p>{value.text}</p>
                </div>
              </div>
            ))}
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
