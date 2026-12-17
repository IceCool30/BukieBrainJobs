import { ChevronDown } from 'lucide-react';
import { MOCK_FAQS } from '../lib/mock/homepage-data';

export default function FAQSection() {
  return (
    <section id="faq" className="market-section grid gap-6 md:grid-cols-[1fr_2fr]">
      <h2>FAQ</h2>
      <div>
        {MOCK_FAQS.map(faq => (
          <details name="questions" key={faq.id} className="group border-b border-[var(--rule)]">
            <summary className="flex items-center justify-between gap-6 py-5 font-semibold">
              {faq.question}
              <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <p className="max-w-prose pb-6 text-[var(--text-muted)]">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
