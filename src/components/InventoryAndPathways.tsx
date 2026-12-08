import { useState } from 'react';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import {
  BANKRUPTCY_PATHWAYS,
  CONTACT_INFO,
  type BankruptcyPathway,
} from '../data/dealershipData';

interface InventoryAndPathwaysProps {
  onSelectPathwayForPreQual: (pathwayId: BankruptcyPathway['id']) => void;
}

export function InventoryAndPathways({
  onSelectPathwayForPreQual,
}: InventoryAndPathwaysProps) {
  const [activePathwayId, setActivePathwayId] =
    useState<BankruptcyPathway['id']>('ch13-trustee');

  const activePathway =
    BANKRUPTCY_PATHWAYS.find((p) => p.id === activePathwayId) ?? BANKRUPTCY_PATHWAYS[0];

  return (
    <section
      id="bankruptcy-pathways"
      className="bg-slate-50 py-16 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-sky-900">
              03. How Bankruptcy Car Buying Works
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Clear steps for your exact bankruptcy stage
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Choose your current situation below to see required documents, trustee timelines, and
            how Manny Lopez’s 43 years of experience makes approval simple.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Bankruptcy financing pathways"
          className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 bg-slate-200/70 rounded-xl border border-slate-200"
        >
          {BANKRUPTCY_PATHWAYS.map((pathway) => {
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
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                {pathway.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="mt-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600">
              <span className="font-semibold text-sky-900">{activePathway.label}</span>
              <span aria-hidden="true">·</span>
              <span>{activePathway.timelineNote}</span>
            </div>

            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              {activePathway.headline}
            </h3>

            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {activePathway.description}
            </p>

            <div className="mt-6 pt-5 border-t border-slate-200">
              <p className="text-xs font-semibold tracking-wide text-slate-500">
                Primary Approval Focus
              </p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {activePathway.approvalFocus}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <h4 className="font-display text-base font-bold text-slate-900">
                What Manny &amp; our team prepare together
              </h4>
              <ul className="mt-4 space-y-3">
                {activePathway.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-3 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-sky-900 mt-0.5 shrink-0" strokeWidth={2.25} />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 space-y-2.5">
              <button
                type="button"
                onClick={() => onSelectPathwayForPreQual(activePathway.id)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-900 hover:bg-sky-950 rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>Start {activePathway.label} Pre-Check</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={CONTACT_INFO.creditAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-sky-900 bg-white border border-slate-300 hover:border-slate-400 rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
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
