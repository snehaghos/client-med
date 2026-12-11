import { PageTitle } from '@/components/common/PageTitle'
import { hospitalInfo } from '@/data/hospital'

const faqs = [
  {
    question: 'Where is Sonoscan Hospital located?',
    answer:
      'Sonoscan Hospital (SHPL) is at BG Road, Mokdumpur, Malda. Sonoscan also provides hospital, multispecialty outdoor and diagnostic services through its network in Kolkata, Malda, Balurghat and Gangarampur, and Park Clinic, Kolkata is technically supported by Sonoscan.',
  },
  {
    question: 'Which specialities are available at the hospital?',
    answer:
      'The hospital represents General Medicine, Critical Care & ICU, Orthopaedic & Trauma Care, ENT Surgery, Neurosurgery and Dialysis Care, supported by a panel of consultants and specialists.',
  },
  {
    question: 'Are emergency and ambulance services available 24x7?',
    answer:
      'Yes. Sonoscan Hospital provides 24x7 accident and emergency services, 24x7 ambulance services and a 24x7 patient care call center. You can reach the hospital on ' +
      hospitalInfo.phone +
      ' or ' +
      hospitalInfo.phoneAlt +
      '.',
  },
  {
    question: 'How do I book an appointment?',
    answer:
      'You can call the hospital on ' +
      hospitalInfo.phone +
      ' / ' +
      hospitalInfo.phoneAlt +
      ' or send a request through the appointment page. Online requests are not confirmed automatically; the hospital team will contact you about availability.',
  },
  {
    question: 'Does the hospital provide dialysis?',
    answer:
      'Yes. The dialysis unit has 20 modern dialysis machines, a dedicated facility for seropositive patients, experienced nephrologists and trained dialysis technicians, and handles an average of 50 dialysis sessions per day.',
  },
]

export default function FaqPage() {
  return (
<main className="main">

    
    <PageTitle
      heading="Frequently Asked Questions"
      current="Faq"
      description="Answers about Sonoscan Hospital, its specialities, emergency services and appointments."
    />

    
    <section id="faq" className="faq section">

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row justify-content-center">
          <div className="col-lg-9">

            <div className="faq-wrapper">

              {faqs.map((faq, index) => (
                <div
                  className={`faq-item${index === 0 ? ' faq-active' : ''}`}
                  data-aos="fade-up"
                  data-aos-delay={String(150 + index * 50)}
                  key={faq.question}
                >
                  <div className="faq-header">
                    <span className="faq-number">{String(index + 1).padStart(2, '0')}</span>
                    <h4>{faq.question}</h4>
                    <div className="faq-toggle">
                      <i className="bi bi-plus"></i>
                      <i className="bi bi-dash"></i>
                    </div>
                  </div>
                  <div className="faq-content">
                    <div className="content-inner">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))}

            </div>

          </div>
        </div>

      </div>

    </section>

  </main>
  )
}
