import { PageTitle } from '@/components/common/PageTitle'

const commitments = [
  {
    title: '24/7 Readiness',
    text: 'Round-the-clock emergency, pharmacy and diagnostic services, so that help is available whenever it is needed.',
  },
  {
    title: 'Expertise',
    text: 'A dedicated team of senior consultants, surgeons and trained paramedics supporting patients at every stage of care.',
  },
  {
    title: 'Affordability',
    text: 'We are committed to "Quality Healthcare at an Affordable Cost", ensuring that super speciality care is accessible to all.',
  },
  {
    title: 'Experienced Care',
    text: 'Sonoscan has served the people of North Bengal and South Bengal since 1990, with hospital, multispecialty outdoor and diagnostic facilities.',
  },
  {
    title: 'Accessible Diagnostics',
    text: 'Advanced diagnostic imaging and pathology support, including MRI, CT, DR system X-rays and pathology laboratories using advanced methods.',
  },
  {
    title: 'Home-like Comfort',
    text: 'Sonoscan Hospital (SHPL) — Your Health, Our Mission. Visit us at BG Road, Mokdumpur, Malda.',
  },
]

export default function TestimonialsPage() {
  return (
<main className="main">

    
    <PageTitle
      heading="Patient Stories"
      current="Patient Stories"
      description="Verified patient testimonials are not published on this site. Here are the commitments that guide care at Sonoscan Hospital."
    />

    
    <section id="featured-testimonials" className="featured-testimonials section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="testimonials-14 swiper init-swiper">
          

          <div className="swiper-wrapper">

            {commitments.slice(0, 3).map((commitment) => (
              <div className="swiper-slide" key={commitment.title}>
                <div className="testimonial-item">
                  <div className="stars">
                    <i className="bi bi-patch-check-fill"></i>
                  </div>
                  <p>{commitment.text}</p>
                  <div className="profile">
                    <img src="/assets/img/logo.webp" className="testimonial-img" alt="Sonoscan Hospital" loading="lazy" />
                    <div className="info">
                      <h4>{commitment.title} <i className="bi bi-patch-check-fill"></i></h4>
                      <span>Sonoscan Hospital</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}

          </div>

          <div className="swiper-pagination"></div>

        </div>

      </div>

    </section>

    
    <section id="testimonials" className="testimonials section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row g-4">
          
          {commitments.map((commitment, index) => (
            <div className="col-lg-6" data-aos="fade-up" data-aos-delay={String(100 + index * 100)} key={commitment.title}>
              <div className="testimonial-item">
                <div className="stars">
                  <i className="bi bi-patch-check-fill"></i>
                </div>
                <h5>{commitment.title}</h5>
                <p>{commitment.text}</p>
                <div className="testimonial-footer">
                  <div className="testimonial-author">
                    <img src="/assets/img/logo.webp" alt="Sonoscan Hospital" className="img-fluid rounded-circle" loading="lazy" />
                    <div>
                      <h5>Sonoscan Hospital</h5>
                      <span>Your Health, Our Mission</span>
                    </div>
                  </div>
                  <div className="quote-icon">
                    <i className="bi bi-quote"></i>
                  </div>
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
