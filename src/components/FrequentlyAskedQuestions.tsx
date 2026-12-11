import { useState } from 'react';
import { ChevronDown, ExternalLink, Phone } from 'lucide-react';
import { CONTACT_INFO, FAQ_ITEMS } from '../data/dealershipData';

export function FrequentlyAskedQuestions() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-16 lg:py-24 border-b border-stone-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-wider text-amber-800">
            06. Frequently Asked Questions
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 [text-wrap:balance]">
            Common questions from 720+ credit to sub-500 &amp; bankruptcy
          </h2>
          <p className="mt-3 text-base text-stone-600 leading-relaxed">
            Straight, friendly answers backed by Manny Lopez’s 43 years helping Oklahoma buyers
            drive away happy.
          </p>
        </div>

        <div className="mt-10 divide-y divide-stone-200 border-t border-b border-stone-200">
          {FAQ_ITEMS.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] rounded min-h-[44px]"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-stone-900">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-stone-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#1B365D]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-5 pr-8 text-sm sm:text-base text-stone-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 bg-[#FAF8F5] border border-stone-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-base font-bold text-stone-900">
              Have a question about your credit or a specific vehicle?
            </p>
            <p className="mt-1 text-sm text-stone-600">
              Call Manny Lopez directly at{' '}
              <a
                href={CONTACT_INFO.phoneHref}
                className="font-mono font-semibold text-[#1B365D] underline underline-offset-2 tabular-nums"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>{' '}
              or apply online anytime.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={CONTACT_INFO.creditAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B365D] hover:bg-[#142947] rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
            >
              <span>Fill Out Credit Application</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-stone-700 hover:text-stone-900 bg-white border border-stone-300 hover:border-stone-400 rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
            >
              <Phone className="w-4 h-4 text-[#1B365D]" />
              <span className="tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
