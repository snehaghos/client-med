import { DoctorSearchForm } from '@/components/forms/DoctorSearchForm'
import { AppLink } from '@/components/common/AppLink'
import { HomeSearchSection } from '@/components/search/HomeSearchSection'
import { doctors, hospitalInfo } from '@/data/hospital'

const homeDoctors = doctors.filter((doctor) =>
  [
    'ujjwal-kumar-biswas',
    'sanjay-saha',
    'kurshid-pervej',
    'dhruba-jyoti-satiar',
    'bapilal-bala',
    'priyanka-ghosh',
  ].includes(doctor.id),
)

export default function HomePage() {
  return (
<main className="main">

    
    <section id="hero" className="hero section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="hero-content">
              <div className="trust-badges mb-4" data-aos="fade-right" data-aos-delay="200">
                <div className="badge-item">
                  <i className="bi bi-shield-check"></i>
                  <span>Since 1990</span>
                </div>
                <div className="badge-item">
                  <i className="bi bi-clock"></i>
                  <span>24/7 Emergency</span>
                </div>
                <div className="badge-item">
                  <i className="bi bi-star-fill"></i>
                  <span>Quality Care</span>
                </div>
              </div>

              <h1 data-aos="fade-right" data-aos-delay="300">
                Your Health, Our <span className="highlight">Mission</span>
              </h1>

              <p className="hero-description" data-aos="fade-right" data-aos-delay="400">
                Sonoscan Hospital (SHPL), Malda brings state-of-the-art medical technology and
                facilities closer to you, with hospital, multispecialty outdoor and diagnostic
                services for the people of North Bengal and South Bengal.
              </p>

              <div className="hero-stats mb-4" data-aos="fade-right" data-aos-delay="500">
                <div className="stat-item">
                  <h3><span data-purecounter-start="0" data-purecounter-end="36" data-purecounter-duration="2" className="purecounter"></span>+</h3>
                  <p>Years of Service</p>
                </div>
                <div className="stat-item">
                  <h3><span data-purecounter-start="0" data-purecounter-end="100000" data-purecounter-duration="2" className="purecounter"></span>+</h3>
                  <p>Patients Every Month</p>
                </div>
                <div className="stat-item">
                  <h3><span data-purecounter-start="0" data-purecounter-end="5" data-purecounter-duration="2" className="purecounter"></span></h3>
                  <p>Locations Served</p>
                </div>
              </div>

              <div className="hero-actions" data-aos="fade-right" data-aos-delay="600">
                <AppLink to="/appointment" className="btn btn-primary">Book Appointment</AppLink>
                <AppLink to="/doctors" className="btn btn-outline">
                  <i className="bi bi-person-badge me-2"></i>
                  Find a Doctor
                </AppLink>
              </div>

              <div className="emergency-contact" data-aos="fade-right" data-aos-delay="700">
                <div className="emergency-icon">
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <div className="emergency-info">
                  <small>24x7 Emergency Support</small>
                  <strong>{hospitalInfo.phone}</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="hero-visual" data-aos="fade-left" data-aos-delay="400">
              <div className="main-image">
                <img src="/assets/img/health/staff-10.webp" alt="Care team at Sonoscan Hospital" className="img-fluid" />
                <div className="floating-card appointment-card">
                  <div className="card-icon">
                    <i className="bi bi-calendar-check"></i>
                  </div>
                  <div className="card-content">
                    <h6>Emergency Care</h6>
                    <p>Open 24 Hours</p>
                    <small>Accident &amp; Emergency</small>
                  </div>
                </div>
                <div className="floating-card rating-card">
                  <div className="card-content">
                    <h6>Since 1990</h6>
                    <small>Your Health, Our Mission</small>
                  </div>
                </div>
              </div>
              <div className="background-elements">
                <div className="element element-1"></div>
                <div className="element element-2"></div>
                <div className="element element-3"></div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </section>

    <HomeSearchSection />

    <section id="home-about" className="home-about section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row align-items-center">
          <div className="col-lg-6 mb-5 mb-lg-0" data-aos="fade-right" data-aos-delay="200">
            <div className="about-content">
              <h2 className="section-heading">Quality Healthcare at an Affordable Cost</h2>
              <p className="lead-text">Sonoscan began its journey in 1990 with a mission to provide quality
                healthcare at an affordable cost for society.</p>

              <p>From state-of-the-art diagnostic and multispecialty services in Malda, Sonoscan has
                grown to reach more than one lakh patients per month across hospital, multispecialty
                outdoor and diagnostic facilities in Kolkata, Malda, Balurghat and Gangarampur.
                Inpatient admissions for neurosurgery, critical care and dialysis began in 2007, and
                for general medicine, general surgery, ENT and orthopaedic surgery in 2018.</p>

              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-number purecounter" data-purecounter-start="0" data-purecounter-end="1990" data-purecounter-duration="1"></div>
                  <div className="stat-label">Serving Since</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number purecounter" data-purecounter-start="0" data-purecounter-end="100000" data-purecounter-duration="1"></div>
                  <div className="stat-label">Patients Per Month</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number purecounter" data-purecounter-start="0" data-purecounter-end="5" data-purecounter-duration="1"></div>
                  <div className="stat-label">Locations</div>
                </div>
              </div>

              <div className="cta-section">
                <AppLink to="/about" className="btn-primary">Learn More About Us</AppLink>
              </div>
            </div>
          </div>

          <div className="col-lg-6" data-aos="fade-left" data-aos-delay="300">
            <div className="about-visual">
              <div className="main-image">
                <img src="/assets/img/health/facilities-9.webp" alt="Sonoscan Hospital facilities" className="img-fluid" />
              </div>
              <div className="floating-card">
                <div className="card-content">
                  <div className="icon">
                    <i className="bi bi-heart-pulse"></i>
                  </div>
                  <div className="card-text">
                    <h4>24/7 Emergency Care</h4>
                    <p>Accident, ambulance and emergency services</p>
                  </div>
                </div>
              </div>
              <div className="experience-badge">
                <div className="badge-content">
                  <span className="years">36+</span>
                  <span className="text">Years of Trusted Care</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </section>

    
    <section id="featured-departments" className="featured-departments section">

      
      <div className="container section-title" data-aos="fade-up">
        <h2>Our Specialities</h2>
        <p>General Medicine, Critical Care, Orthopaedics, ENT, Neurosurgery and Dialysis under one roof</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row g-5">

          <div className="col-lg-6" data-aos="zoom-in" data-aos-delay="100">
            <div className="specialty-card">
              <div className="specialty-content">
                <div className="specialty-meta">
                  <span className="specialty-label">Multispecialty OPD</span>
                </div>
                <h3>General Medicine</h3>
                <p>Multi-disciplinary outpatient consultation services with experienced physicians
                  and specialists, supported by hospital and diagnostic facilities.</p>
                <div className="specialty-features">
                  <span><i className="bi bi-check-circle-fill"></i>General OPD</span>
                  <span><i className="bi bi-check-circle-fill"></i>Chronic Disease Care</span>
                </div>
                <AppLink to="/department-details" search={{ dept: 'general-medicine' }} className="specialty-link">
                  Explore General Medicine <i className="bi bi-arrow-right"></i>
                </AppLink>
              </div>
              <div className="specialty-visual">
                <img src="/assets/img/health/consultation-4.webp" alt="General Medicine" className="img-fluid" />
                <div className="visual-overlay">
                  <i className="bi bi-clipboard2-pulse"></i>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6" data-aos="zoom-in" data-aos-delay="200">
            <div className="specialty-card">
              <div className="specialty-content">
                <div className="specialty-meta">
                  <span className="specialty-label">24x7 Critical Support</span>
                </div>
                <h3>Critical Care &amp; ICU</h3>
                <p>Life support, trauma support and continuous monitoring for critically ill and
                  post-operative patients, with a multidisciplinary critical care team.</p>
                <div className="specialty-features">
                  <span><i className="bi bi-check-circle-fill"></i>HDU Facilities</span>
                  <span><i className="bi bi-check-circle-fill"></i>Round-the-Clock Supervision</span>
                </div>
                <AppLink to="/department-details" search={{ dept: 'icu' }} className="specialty-link">
                  Explore Critical Care <i className="bi bi-arrow-right"></i>
                </AppLink>
              </div>
              <div className="specialty-visual">
                <img src="/assets/img/health/emergency-1.webp" alt="Critical Care and ICU" className="img-fluid" />
                <div className="visual-overlay">
                  <i className="bi bi-heart-pulse"></i>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4" data-aos="fade-up" data-aos-delay="100">
            <div className="department-highlight">
              <div className="highlight-icon">
                <i className="bi bi-bone"></i>
              </div>
              <h4>Orthopaedic &amp; Trauma</h4>
              <p>Restorative orthopaedic surgery with a focus on joint replacement, arthroscopy and
                complex trauma management.</p>
              <ul className="highlight-list">
                <li>Knee &amp; Hip Replacement</li>
                <li>Arthroscopy</li>
                <li>Spine Care</li>
              </ul>
              <AppLink to="/department-details" search={{ dept: 'orthopaedic' }} className="highlight-cta">Learn More</AppLink>
            </div>
          </div>

          <div className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
            <div className="department-highlight">
              <div className="highlight-icon">
                <i className="bi bi-brain"></i>
              </div>
              <h4>Neurosurgery</h4>
              <p>Advanced surgical care for brain, spine and nervous system disorders, supported by
                dedicated ICU and critical care facilities.</p>
              <ul className="highlight-list">
                <li>Brain &amp; Spine Surgery</li>
                <li>Neurotrauma Care</li>
                <li>Neurocritical Care</li>
              </ul>
              <AppLink to="/department-details" search={{ dept: 'neurosurgery' }} className="highlight-cta">Learn More</AppLink>
            </div>
          </div>

          <div className="col-lg-4" data-aos="fade-up" data-aos-delay="300">
            <div className="department-highlight">
              <div className="highlight-icon">
                <i className="bi bi-droplet"></i>
              </div>
              <h4>Dialysis Care</h4>
              <p>A modern dialysis unit with 20 machines, a dedicated seropositive facility and
                around 50 sessions per day.</p>
              <ul className="highlight-list">
                <li>Haemodialysis</li>
                <li>Seropositive Facility</li>
                <li>Infection Control</li>
              </ul>
              <AppLink to="/department-details" search={{ dept: 'dialysis' }} className="highlight-cta">Learn More</AppLink>
            </div>
          </div>

        </div>

        <div className="emergency-banner" data-aos="fade-up" data-aos-delay="400">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <div className="emergency-content">
                <h3>24x7 Accident &amp; Emergency Services</h3>
                <p>Our hospital is equipped with modern technology and staffed by senior consultants,
                  surgeons and trained paramedics ready to provide immediate care.</p>
              </div>
            </div>
            <div className="col-lg-4 text-lg-end">
              <a href={hospitalInfo.phoneHref} className="emergency-btn">
                <i className="bi bi-telephone-fill"></i>
                Call Emergency: {hospitalInfo.phone}
              </a>
            </div>
          </div>
        </div>

      </div>

    </section>

    
    <section id="featured-services" className="featured-services section">

      
      <div className="container section-title" data-aos="fade-up">
        <h2>Our Facilities</h2>
        <p>Round-the-clock patient care, emergency, ambulance and dialysis services</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row g-0">

          <div className="col-lg-8" data-aos="fade-right" data-aos-delay="200">
            <div className="featured-service-main">
              <div className="service-image-wrapper">
                <img src="/assets/img/health/facilities-6.webp" alt="Sonoscan Hospital patient care" className="img-fluid" loading="lazy" />
                <div className="service-overlay">
                  <div className="service-badge">
                    <i className="bi bi-heart-pulse"></i>
                    <span>Patient Care</span>
                  </div>
                </div>
              </div>
              <div className="service-details">
                <h2>Hospital, Outdoor &amp; Diagnostic Services</h2>
                <p>Sonoscan Hospital combines hospital care with multispecialty outdoor and diagnostic
                  services, bringing state-of-the-art medical technology closer to the community it
                  serves.</p>
                <AppLink to="/services" className="main-cta">Explore Our Services</AppLink>
              </div>
            </div>
          </div>

          <div className="col-lg-4" data-aos="fade-left" data-aos-delay="300">
            <div className="services-sidebar">

              <div className="service-item" data-aos="fade-up" data-aos-delay="400">
                <div className="service-icon-wrapper">
                  <i className="bi bi-truck"></i>
                </div>
                <div className="service-info">
                  <h4>24x7 Ambulance</h4>
                  <p>Ambulance services available around the clock for accident and emergency cases.</p>
                  <AppLink to="/services" className="service-link">Learn More</AppLink>
                </div>
              </div>

              <div className="service-item" data-aos="fade-up" data-aos-delay="500">
                <div className="service-icon-wrapper">
                  <i className="bi bi-telephone"></i>
                </div>
                <div className="service-info">
                  <h4>Patient Care Call Center</h4>
                  <p>A 24x7 call center to help patients with appointments and hospital enquiries.</p>
                  <AppLink to="/contact" className="service-link">Learn More</AppLink>
                </div>
              </div>

              <div className="service-item" data-aos="fade-up" data-aos-delay="600">
                <div className="service-icon-wrapper">
                  <i className="bi bi-droplet"></i>
                </div>
                <div className="service-info">
                  <h4>Dialysis</h4>
                  <p>Advanced dialysis facilities with 20 machines and around 50 sessions per day.</p>
                  <AppLink to="/services" className="service-link">Learn More</AppLink>
                </div>
              </div>

            </div>
          </div>

        </div>

        <div className="specialties-grid" data-aos="fade-up" data-aos-delay="300">
          <div className="row align-items-center">

            <div className="col-lg-3 col-md-6">
              <div className="specialty-card">
                <div className="specialty-image">
                  <img src="/assets/img/health/consultation-4.webp" alt="General Medicine" className="img-fluid" loading="lazy" />
                </div>
                <div className="specialty-content">
                  <h5>General Medicine</h5>
                  <span>Outpatient &amp; chronic care</span>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="specialty-card">
                <div className="specialty-image">
                  <img src="/assets/img/health/emergency-2.webp" alt="Emergency Care" className="img-fluid" loading="lazy" />
                </div>
                <div className="specialty-content">
                  <h5>Emergency Care</h5>
                  <span>24x7 accident &amp; emergency</span>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="specialty-card">
                <div className="specialty-image">
                  <img src="/assets/img/health/neurology-3.webp" alt="Neurosurgery" className="img-fluid" loading="lazy" />
                </div>
                <div className="specialty-content">
                  <h5>Neurosurgery</h5>
                  <span>Brain &amp; spine surgery</span>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="specialty-card">
                <div className="specialty-image">
                  <img src="/assets/img/health/facilities-9.webp" alt="Advanced Technology" className="img-fluid" loading="lazy" />
                </div>
                <div className="specialty-content">
                  <h5>Advanced Technology</h5>
                  <span>Modern medical equipment</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

    </section>

    
    <section id="find-a-doctor" className="find-a-doctor section">

      
      <div className="container section-title" data-aos="fade-up">
        <h2>Find A Doctor</h2>
        <p>Experienced specialists you can trust at Sonoscan Hospital</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row justify-content-center mb-5" data-aos="fade-up" data-aos-delay="200">
          <div className="col-lg-8 text-center">
            <div className="search-section">
              <h3 className="search-title">Find Your Healthcare Provider</h3>
              <p className="search-subtitle">Search our panel of consultants and specialists by name or speciality
              </p>
              <DoctorSearchForm />
            </div>
          </div>
        </div>

        <div className="doctors-grid" data-aos="fade-up" data-aos-delay="300">
          {homeDoctors.map((doctor, index) => (
            <div className="doctor-profile" data-aos="zoom-in" data-aos-delay={String(100 + index * 100)} key={doctor.id}>
              <div className="profile-header">
                <div className="doctor-avatar">
                  <img src="/assets/img/logo.webp" alt="Sonoscan Hospital" className="img-fluid" />
                  <div className="status-indicator available"></div>
                </div>
                <div className="doctor-details">
                  <h4>{doctor.name}</h4>
                  <span className="specialty-tag">{doctor.specialty}</span>
                  <div className="experience-info">
                    <i className="bi bi-award"></i>
                    <span>{doctor.qualification}</span>
                  </div>
                </div>
              </div>
              <div className="rating-section">
                <span className="rating-score">{doctor.branch}</span>
                <span className="review-count">Sonoscan Hospital</span>
              </div>
              <div className="action-buttons">
                <AppLink to="/doctors" className="btn-secondary">View Details</AppLink>
                <AppLink to="/appointment" className="btn-primary">Book Now</AppLink>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5" data-aos="fade-up" data-aos-delay="700">
          <AppLink to="/doctors" className="btn-view-all">
            View All Doctors
            <i className="bi bi-arrow-right"></i>
          </AppLink>
        </div>

      </div>

    </section>

    
    <section id="call-to-action" className="call-to-action section light-background">

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="hero-content">
          <div className="row align-items-center">

            <div className="col-lg-6">
              <div className="content-wrapper" data-aos="fade-up" data-aos-delay="200">
                <h1>Quality Healthcare, Closer to You</h1>
                <p>For more than 36 years Sonoscan has worked to bring state-of-the-art medical
                  technologies and facilities closer to the people it serves, with accuracy,
                  sincerity and integrity.</p>

                <div className="cta-wrapper">
                  <AppLink to="/appointment" className="primary-cta">
                    <span>Schedule Consultation</span>
                    <i className="bi bi-arrow-right"></i>
                  </AppLink>
                  <AppLink to="/services" className="secondary-cta">
                    <span>Explore Services</span>
                    <i className="bi bi-arrow-right"></i>
                  </AppLink>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="image-container" data-aos="fade-left" data-aos-delay="300">
                <img src="/assets/img/health/facilities-9.webp" alt="Sonoscan Hospital" className="img-fluid" />
              </div>
            </div>

          </div>
        </div>

        <div className="features-section">

          <div className="row g-0">

            <div className="col-lg-4">
              <div className="feature-block" data-aos="fade-up" data-aos-delay="200">
                <div className="feature-icon">
                  <i className="bi bi-shield-check"></i>
                </div>
                <h3>Advanced Technology</h3>
                <p>Anaesthesia workstations, surgical imaging, ventilators, defibrillators and fully
                  automatic high-speed sterilization.</p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="feature-block" data-aos="fade-up" data-aos-delay="300">
                <div className="feature-icon">
                  <i className="bi bi-clock"></i>
                </div>
                <h3>24/7 Availability</h3>
                <p>Round-the-clock emergency, pharmacy and diagnostic services, with ambulance and
                  patient care call center support.</p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="feature-block" data-aos="fade-up" data-aos-delay="400">
                <div className="feature-icon">
                  <i className="bi bi-people"></i>
                </div>
                <h3>Expert Team</h3>
                <p>A dedicated team of senior consultants, surgeons and trained paramedics serving
                  patients across the Sonoscan network.</p>
              </div>
            </div>

          </div>

        </div>

        <div className="contact-block">
          <div className="row">

            <div className="col-lg-8">
              <div className="contact-content" data-aos="fade-up" data-aos-delay="200">
                <h2>Need Immediate Medical Assistance?</h2>
                <p>Our accident and emergency services and ambulance service are available around the
                  clock when you need them most.</p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="contact-actions" data-aos="fade-up" data-aos-delay="300">
                <a href={hospitalInfo.phoneHref} className="emergency-call">
                  <i className="bi bi-telephone"></i>
                  <span>{hospitalInfo.phone}</span>
                </a>
                <AppLink to="/contact" className="contact-link">Find Location</AppLink>
              </div>
            </div>

          </div>
        </div>

      </div>

    </section>

  </main>
  )
}
