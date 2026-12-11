import { useState } from 'react';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import {
  CONTACT_INFO,
  CREDIT_PATHWAYS,
  type CreditPathwayId,
} from '../data/dealershipData';

interface InventoryAndPathwaysProps {
  onSelectPathwayForPreQual: (pathwayId: CreditPathwayId) => void;
}

export function InventoryAndPathways({
  onSelectPathwayForPreQual,
}: InventoryAndPathwaysProps) {
  const [activePathwayId, setActivePathwayId] =
    useState<CreditPathwayId>('rebuilding-600');

  const activePathway =
    CREDIT_PATHWAYS.find((p) => p.id === activePathwayId) ?? CREDIT_PATHWAYS[0];

  return (
    <section
      id="credit-options"
      className="bg-white py-16 lg:py-24 border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-amber-800">
              03. Financing For Every Credit Story · 720+ to Sub-500
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 [text-wrap:balance]">
              Solutions built around your credit—from 720+ prime to sub-500
            </h2>
          </div>
          <p className="text-sm text-stone-600 max-w-md">
            Pick the option closest to your situation below to see how Manny Lopez’s 43 years of
            lender relationships can get you into the right Car, SUV, or Truck.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Credit financing options from 720+ to sub-500"
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-stone-100 rounded-xl border border-stone-200"
        >
          {CREDIT_PATHWAYS.map((pathway) => {
            const isSelected = pathway.id === activePathwayId;
            return (
              <button
                key={pathway.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActivePathwayId(pathway.id)}
                className={`px-4 py-3 text-xs sm:text-sm font-semibold rounded-lg transition-colors text-center whitespace-nowrap truncate min-h-[44px] ${
                  isSelected
                    ? 'bg-white text-[#1B365D] shadow-sm'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-white/60'
                }`}
              >
                {pathway.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="mt-6 bg-[#FAF8F5] border border-stone-200 rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-stone-600">
              <span className="font-semibold text-amber-800">{activePathway.scoreRange}</span>
              <span aria-hidden="true">·</span>
              <span>{activePathway.timelineNote}</span>
            </div>

            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 [text-wrap:balance]">
              {activePathway.headline}
            </h3>

            <p className="mt-4 text-base text-stone-600 leading-relaxed">
              {activePathway.description}
            </p>

            <div className="mt-6 pt-5 border-t border-stone-200">
              <p className="text-xs font-semibold tracking-wide text-stone-500">
                What Matters Most Here
              </p>
              <p className="mt-1 text-sm font-medium text-stone-900">
                {activePathway.approvalFocus}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <h4 className="font-display text-base font-bold text-stone-900">
                How Manny &amp; our team help you
              </h4>
              <ul className="mt-4 space-y-3">
                {activePathway.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-3 text-sm text-stone-700">
                    <Check className="w-4 h-4 text-amber-800 mt-0.5 shrink-0" strokeWidth={2.25} />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-stone-200 space-y-2.5">
              <button
                type="button"
                onClick={() => onSelectPathwayForPreQual(activePathway.id)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1B365D] hover:bg-[#142947] rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>Start {activePathway.label} Check</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={CONTACT_INFO.creditAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1B365D] bg-white border border-stone-300 hover:border-stone-400 rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>Or Fill Out Credit Application</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
