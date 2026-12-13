import { PageTitle } from '@/components/common/PageTitle'
import { faqs } from '@/data/faq'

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

        <div className="flex flex-wrap -mx-3">
          <div className="px-3 w-full lg:w-3/4 mx-auto">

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
