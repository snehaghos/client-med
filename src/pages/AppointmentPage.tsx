import { AppointmentForm } from '@/components/forms/AppointmentForm'
import { PageTitle } from '@/components/common/PageTitle'

export default function AppointmentPage() {
  return (
<main className="main">

    
    <PageTitle heading="Appointment" current="Appointment" />

    
    <section id="appointmnet" className="appointmnet section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="booking-wrapper">
              <div className="booking-header text-center" data-aos="fade-up" data-aos-delay="200">
                <h2>Schedule Your Appointment</h2>
                <p>Book your medical appointment in just a few simple steps. Our experienced healthcare professionals
                  are ready to provide you with the best care possible.</p>
              </div>

              <div className="booking-steps" data-aos="fade-up" data-aos-delay="300">
                <div className="step">
                  <div className="step-icon">
                    <i className="bi bi-calendar-check"></i>
                  </div>
                  <div className="step-content">
                    <h4>Select Service</h4>
                    <p>Choose the medical service you need</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-icon">
                    <i className="bi bi-clock"></i>
                  </div>
                  <div className="step-content">
                    <h4>Pick Date &amp; Time</h4>
                    <p>Select your preferred appointment slot</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-icon">
                    <i className="bi bi-person-check"></i>
                  </div>
                  <div className="step-content">
                    <h4>Confirm Details</h4>
                    <p>Provide your information and confirm</p>
                  </div>
                </div>
              </div>

              <div className="appointment-form" data-aos="fade-up" data-aos-delay="400">
                <AppointmentForm />
              </div>

              <div className="emergency-info" data-aos="fade-up" data-aos-delay="500">
                <p><i className="bi bi-exclamation-triangle"></i> For medical emergencies, please call <strong>112</strong>
                  or go to the nearest emergency room.</p>
              </div>

            </div>
          </div>
        </div>

      </div>

    </section>

  </main>
  )
}
