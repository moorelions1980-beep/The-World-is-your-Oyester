import { useEffect, useState, type FormEvent } from 'react';
import { Check, CheckCircle2, ClipboardCheck, ExternalLink, Mail, Phone, RotateCcw } from 'lucide-react';
import {
  CONTACT_INFO,
  type BankruptcyPathway,
} from '../data/dealershipData';

interface PaymentAndPreQualProps {
  selectedPathway: BankruptcyPathway['id'];
}

interface PreQualReceipt {
  referenceId: string;
  fullName: string;
  phone: string;
  email: string;
  bankruptcyStageLabel: string;
  vehicleCategory: string;
  vehicleInterest: string;
  needsTrusteePacket: boolean;
}

const STAGE_LABELS: Record<BankruptcyPathway['id'], string> = {
  'ch7-open': 'Open or Recent Chapter 7',
  'ch13-trustee': 'Open Chapter 13 (Trustee Approval)',
  'post-discharge': 'Post-Discharge Fresh Start',
};

export function PaymentAndPreQual({
  selectedPathway,
}: PaymentAndPreQualProps) {
  const [stage, setStage] = useState<BankruptcyPathway['id']>(selectedPathway);

  // Form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [vehicleCategory, setVehicleCategory] = useState<'Cars' | 'SUVs' | 'Trucks'>('Cars');
  const [vehicleInterest, setVehicleInterest] = useState(
    'Reliable Sedan, Family SUV, or Pickup Truck',
  );
  const [needsTrusteePacket, setNeedsTrusteePacket] = useState(
    selectedPathway === 'ch13-trustee',
  );
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<PreQualReceipt | null>(null);

  useEffect(() => {
    setStage(selectedPathway);
    setNeedsTrusteePacket(selectedPathway === 'ch13-trustee');
  }, [selectedPathway]);

  function validateForm(): boolean {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!vehicleInterest.trim()) {
      nextErrors.vehicleInterest = 'Please tell Manny which Car, SUV, or Truck you need.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validateForm()) return;

    const ref = `WFC-${Math.floor(1000 + Math.random() * 9000)}`;
    setReceipt({
      referenceId: ref,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || 'Phone / SMS follow-up requested',
      bankruptcyStageLabel: STAGE_LABELS[stage],
      vehicleCategory,
      vehicleInterest: vehicleInterest.trim(),
      needsTrusteePacket,
    });
  }

  return (
    <section id="pre-qualify" className="bg-white py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Pre-Qualification Info & Credit App Link */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-sky-900">
              04. Confidential Pre-Qualification
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Start your pre-check with Manny Lopez
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Send your confidential pre-qualification inquiry to Manny Lopez (43 years
              experience), fill out our full credit application online, or call directly for
              immediate guidance.
            </p>

            <ul className="mt-6 space-y-3 border-t border-slate-200 pt-6">
              <li className="flex items-start gap-3 text-sm text-slate-700">
                <Check className="w-4 h-4 text-sky-900 mt-0.5 shrink-0" strokeWidth={2.25} />
                <span>Personal one-on-one review directly with Manny Lopez</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-700">
                <Check className="w-4 h-4 text-sky-900 mt-0.5 shrink-0" strokeWidth={2.25} />
                <span>Same-day Chapter 13 trustee buyer&apos;s orders prepared for your attorney</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-700">
                <Check className="w-4 h-4 text-sky-900 mt-0.5 shrink-0" strokeWidth={2.25} />
                <span>Cars, SUVs &amp; Pickup Trucks priced fairly with zero hidden dealer fees</span>
              </li>
            </ul>

            <div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
              <p className="font-display text-sm font-bold text-slate-900">
                Ready for the full online credit application?
              </p>
              <a
                href={CONTACT_INFO.creditAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-900 hover:bg-sky-950 rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>Fill Out Credit Application</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-700">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 font-mono text-sky-900 hover:underline tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex items-center gap-1.5 text-sky-900 hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Panel: Confidential Fresh-Start Pre-Qualification Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            {receipt ? (
              <div className="py-4">
                <div className="flex items-center gap-3 text-emerald-800">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Sent to Manny Lopez
                  </h3>
                </div>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Thank you, <strong className="text-slate-900">{receipt.fullName}</strong>. Manny
                  Lopez (43 years experience) has your confidential pre-check details and will
                  call or text <span className="font-mono text-slate-900">{receipt.phone}</span>{' '}
                  from{' '}
                  <span className="font-mono text-sky-900">{CONTACT_INFO.phoneDisplay}</span>—or
                  email from <span className="text-sky-900">{CONTACT_INFO.email}</span>.
                </p>

                <dl className="mt-6 border-t border-b border-slate-200 divide-y divide-slate-100 text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Reference Code</dt>
                    <dd className="font-mono font-semibold text-sky-900 tabular-nums">
                      {receipt.referenceId}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Bankruptcy Stage</dt>
                    <dd className="font-medium text-slate-900 text-right">
                      {receipt.bankruptcyStageLabel}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Vehicle Type &amp; Interest</dt>
                    <dd className="font-medium text-slate-900 text-right">
                      {receipt.vehicleCategory} · {receipt.vehicleInterest}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Chapter 13 Trustee Packet</dt>
                    <dd className="font-medium text-slate-900 text-right">
                      {receipt.needsTrusteePacket
                        ? 'Requested (Prepared for your attorney)'
                        : 'Not needed at this time'}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={CONTACT_INFO.creditAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-900 hover:bg-sky-950 rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
                  >
                    <span>Complete Full Credit Application</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:text-slate-900 border border-slate-300 hover:border-slate-400 rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Submit Another Inquiry</span>
                  </button>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-sky-900 hover:underline whitespace-nowrap min-h-[44px]"
                  >
                    <span>Call Manny: {CONTACT_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Start Your Confidential Pre-Check With Manny
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Handled personally by Manny Lopez · 43 Years Experience
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="pq-name"
                      className="block text-sm font-medium text-slate-800 mb-1"
                    >
                      Full Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="pq-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jordan Taylor"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-800/20 min-h-[44px]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pq-phone"
                      className="block text-sm font-medium text-slate-800 mb-1"
                    >
                      Phone Number <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="pq-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(405) 555-0192"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-800/20 min-h-[44px]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pq-stage"
                      className="block text-sm font-medium text-slate-800 mb-1"
                    >
                      Current Bankruptcy Stage
                    </label>
                    <select
                      id="pq-stage"
                      value={stage}
                      onChange={(e) => {
                        const nextStage = e.target.value as BankruptcyPathway['id'];
                        setStage(nextStage);
                        setNeedsTrusteePacket(nextStage === 'ch13-trustee');
                      }}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-800/20 min-h-[44px]"
                    >
                      <option value="ch7-open">Open or Recent Chapter 7</option>
                      <option value="ch13-trustee">Open Chapter 13 (Trustee Approval)</option>
                      <option value="post-discharge">Post-Discharge Fresh Start</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="pq-category"
                      className="block text-sm font-medium text-slate-800 mb-1"
                    >
                      Vehicle Category
                    </label>
                    <select
                      id="pq-category"
                      value={vehicleCategory}
                      onChange={(e) =>
                        setVehicleCategory(e.target.value as 'Cars' | 'SUVs' | 'Trucks')
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-800/20 min-h-[44px]"
                    >
                      <option value="Cars">Cars (Sedans &amp; Commuters)</option>
                      <option value="SUVs">SUVs &amp; Crossovers</option>
                      <option value="Trucks">Trucks (Pickup &amp; Crew Cab)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="pq-email"
                      className="block text-sm font-medium text-slate-800 mb-1"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="pq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-800/20 min-h-[44px]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pq-vehicle"
                      className="block text-sm font-medium text-slate-800 mb-1"
                    >
                      Car, SUV, or Truck of Interest <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="pq-vehicle"
                      type="text"
                      value={vehicleInterest}
                      onChange={(e) => setVehicleInterest(e.target.value)}
                      placeholder="e.g., Ford Explorer, F-150 truck, or sedan"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-800/20 min-h-[44px]"
                    />
                    {errors.vehicleInterest && (
                      <p className="mt-1 text-xs text-red-700">{errors.vehicleInterest}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="flex items-start gap-3 cursor-pointer select-none pt-1">
                      <input
                        type="checkbox"
                        checked={needsTrusteePacket}
                        onChange={(e) => setNeedsTrusteePacket(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-sky-900 focus:ring-sky-800"
                      />
                      <span className="text-sm text-slate-700">
                        I am in an active{' '}
                        <strong className="font-semibold text-slate-900">Chapter 13 plan</strong>{' '}
                        and need a Trustee Buyer&apos;s Order packet prepared for my attorney
                      </span>
                    </label>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="pq-notes"
                      className="block text-sm font-medium text-slate-800 mb-1"
                    >
                      Notes for Manny (341 meeting date, trade-in vehicle, or payment target)
                    </label>
                    <textarea
                      id="pq-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g., Looking for a reliable truck or SUV around $350–$420/mo..."
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-800/20"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-100">
                  <a
                    href={CONTACT_INFO.creditAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-900 hover:underline"
                  >
                    <span>Or fill out full credit application online</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-sky-900 hover:bg-sky-950 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-800 min-h-[44px]"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    <span>Send Inquiry to Manny</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
