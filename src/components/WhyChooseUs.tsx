import { Check, Mail, Phone } from 'lucide-react';
import { CONTACT_INFO, WHY_CHOOSE_PILLARS } from '../data/dealershipData';

export function WhyChooseUs() {
  const [p1, p2, p3, p4] = WHY_CHOOSE_PILLARS;

  return (
    <section id="why-choose-us" className="bg-slate-50 py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-sky-900">
              01. 43 Years of Experience · Why Choose Us
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Real dealership care backed by 43 years of bankruptcy &amp; auto expertise
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              When you call Manny directly—or visit our Moore &amp; Madill locations—you get
              straight answers, quality Cars, SUVs, and Trucks, and financing structured honestly
              around your recovery.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl px-5 py-4 shrink-0">
            <p className="text-xs font-semibold text-slate-500">Ask Directly For</p>
            <p className="font-display text-base font-bold text-slate-900 mt-0.5">
              {CONTACT_INFO.advisorName} · 43 Years Experience
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-sky-900">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 hover:underline font-mono tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Asymmetric 12-Column Editorial Pillar Grid (Picture-Free) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Pillar 01 — 43 Years Experience */}
          <article className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-4">
                <h3 className="font-display text-xl font-bold text-slate-900">
                  <span className="font-mono text-sm font-semibold text-sky-900 mr-2.5 tabular-nums">
                    {p1.number}.
                  </span>
                  {p1.title}
                </h3>
                <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
                  Manny Lopez · 43 Years
                </span>
              </div>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                {p1.summary}
              </p>
            </div>

            <ul className="mt-6 space-y-3 pt-5 border-t border-slate-100">
              {p1.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-sky-900 mt-0.5 shrink-0" strokeWidth={2.25} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Pillar 02 — Cars, SUVs & Trucks */}
          <article className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                <span className="font-mono text-sm font-semibold text-sky-900 mr-2.5 tabular-nums">
                  {p2.number}.
                </span>
                {p2.title}
              </h3>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed">{p2.summary}</p>
            </div>

            <ul className="mt-6 space-y-3 pt-5 border-t border-slate-100">
              {p2.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-sky-900 mt-0.5 shrink-0" strokeWidth={2.25} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Pillar 03 — Fair & Transparent Dealings */}
          <article className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                <span className="font-mono text-sm font-semibold text-sky-900 mr-2.5 tabular-nums">
                  {p3.number}.
                </span>
                {p3.title}
              </h3>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed">{p3.summary}</p>
            </div>

            <ul className="mt-6 space-y-3 pt-5 border-t border-slate-100">
              {p3.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-sky-900 mt-0.5 shrink-0" strokeWidth={2.25} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Pillar 04 — Built to Help You Rebuild Credit */}
          <article className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-4">
                <h3 className="font-display text-xl font-bold text-slate-900">
                  <span className="font-mono text-sm font-semibold text-sky-900 mr-2.5 tabular-nums">
                    {p4.number}.
                  </span>
                  {p4.title}
                </h3>
                <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
                  Credit Bureau Reporting
                </span>
              </div>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                {p4.summary}
              </p>
            </div>

            <ul className="mt-6 space-y-3 pt-5 border-t border-slate-100">
              {p4.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-sky-900 mt-0.5 shrink-0" strokeWidth={2.25} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
