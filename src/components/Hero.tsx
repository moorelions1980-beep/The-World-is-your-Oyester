import { ExternalLink, Mail, Phone } from 'lucide-react';
import { CONTACT_INFO, CUSTOMER_DELIVERY_PHOTOS } from '../data/dealershipData';
import { ResilientImage } from './ResilientImage';

const TRUST_METRICS = [
  {
    value: '720+ to Sub-500',
    label: 'Every credit score welcome',
    detail: 'Prime bank rates for 720+, flexible rebuilding options, and sub-500 & bankruptcy approvals',
  },
  {
    value: '43 Years',
    label: 'Manny Lopez auto experience',
    detail: 'Four decades helping Oklahoma neighbors and families drive with confidence',
  },
  {
    value: 'Cars · SUVs · Trucks',
    label: 'Full inspected vehicle selection',
    detail: 'Dependable commuter cars, family SUVs, and work-ready pickup trucks',
  },
  {
    value: '(405) 401 7768',
    label: 'Direct cell line to Manny',
    detail: 'Talk directly with Manny—warm hometown care with zero runaround',
  },
];

export function Hero() {
  const heroPhoto = CUSTOMER_DELIVERY_PHOTOS[2];

  return (
    <section id="top" className="bg-[#FAF8F5] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Warm Family Proposition & Primary CTA */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs sm:text-sm font-medium text-amber-800 tracking-wide mb-4">
                <span>{CONTACT_INFO.companyShort}</span>
                <span aria-hidden="true" className="mx-2 text-stone-300">·</span>
                <span className="text-stone-600">All Credit Welcome (720+ to Sub-500)</span>
              </p>

              <h1
                className="font-display font-bold tracking-tight text-stone-900 leading-[1.08] [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Where Family &amp; a Handshake Still Mean Something.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-stone-700 leading-relaxed max-w-xl">
                With <strong className="font-semibold text-stone-900">43 years of experience</strong>,
                Manny Lopez welcomes every credit story—from <strong className="font-semibold text-stone-900">720+ prime buyers to sub-500 and bankruptcy</strong>—into
                a dependable car, SUV, or truck across Moore, Madill, and Oklahoma.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-stone-700">
                <span>Ask for {CONTACT_INFO.advisorName}</span>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 font-mono text-[#1B365D] underline underline-offset-2 tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex items-center gap-1.5 text-[#1B365D] underline underline-offset-2"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-stone-200 flex flex-wrap items-center gap-4">
              <a
                href={CONTACT_INFO.creditAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#1B365D] hover:bg-[#142947] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B365D] min-h-[44px]"
              >
                <span>Fill Out Credit Application</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href="#pre-qualify"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-medium text-stone-800 hover:text-stone-950 bg-white border border-stone-300 hover:border-stone-400 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] min-h-[44px]"
              >
                <span>Pre-Qualify With Manny</span>
              </a>
            </div>
          </div>

          {/* Right Column: Real Customer Delivery Photo */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden border border-stone-200 bg-stone-900">
              <ResilientImage
                src={heroPhoto.src}
                alt={heroPhoto.alt}
                fallbackTitle="Woody Family Cars"
                className="w-full h-full object-cover object-[50%_18%]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/90 via-stone-950/45 to-transparent p-6">
                <p className="font-display text-base sm:text-lg font-semibold text-white">
                  {heroPhoto.title}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-stone-200">
                  {heroPhoto.caption} · Call Manny at{' '}
                  <span className="font-mono tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Commitments Strip */}
        <div className="mt-10 pt-8 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {TRUST_METRICS.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="font-mono text-xl sm:text-2xl font-semibold tracking-tight text-[#1B365D] tabular-nums">
                {item.value}
              </span>
              <span className="mt-1 font-display text-sm font-semibold text-stone-900">
                {item.label}
              </span>
              <span className="mt-1 text-xs text-stone-600 leading-relaxed">
                {item.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
