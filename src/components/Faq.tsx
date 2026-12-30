import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export type FaqItem = {
  question: string
  answer: string
}

type FaqProps = {
  items: FaqItem[]
  idPrefix?: string
}

function Faq({ items, idPrefix = 'faq' }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="faq" aria-labelledby={`${idPrefix}-titulo`}>
      <span className="vtec-eyebrow">DÚVIDAS FREQUENTES</span>
      <h2 id={`${idPrefix}-titulo`}>Perguntas frequentes</h2>

      <div className="faq-list">
        {items.map((item, index) => {
          const isOpen = openIndex === index
          const panelId = `${idPrefix}-painel-${index}`
          const buttonId = `${idPrefix}-botao-${index}`

          return (
            <div className="faq-item" key={item.question}>
              <h3 className="faq-question">
                <button
                  type="button"
                  id={buttonId}
                  className="faq-button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    size={20}
                    aria-hidden="true"
                    className={`faq-chevron ${isOpen ? 'is-open' : ''}`}
                  />
                </button>
              </h3>

              {isOpen && (
                <p
                  id={panelId}
                  className="faq-answer"
                  role="region"
                  aria-labelledby={buttonId}
                >
                  {item.answer}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Faq
