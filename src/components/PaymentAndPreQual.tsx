import { useEffect, useState, type FormEvent } from 'react';
import { Check, CheckCircle2, ClipboardCheck, ExternalLink, Mail, Phone, RotateCcw } from 'lucide-react';
import {
  CONTACT_INFO,
  type CreditPathwayId,
} from '../data/dealershipData';

interface PaymentAndPreQualProps {
  selectedPathway: CreditPathwayId;
}

interface PreQualReceipt {
  referenceId: string;
  fullName: string;
  phone: string;
  email: string;
  creditTierLabel: string;
  vehicleCategory: string;
  vehicleInterest: string;
  needsTrusteePacket: boolean;
}

const CREDIT_STAGE_LABELS: Record<CreditPathwayId, string> = {
  'prime-720': '720+ Strong / Prime Credit',
  'rebuilding-600': '550 – 719 Rebuilding Credit',
  'sub-500': 'Sub-500 / Fresh-Start Credit',
  'bankruptcy-ch7-13': 'Open or Discharged Chapter 7 / Chapter 13',
};

export function PaymentAndPreQual({
  selectedPathway,
}: PaymentAndPreQualProps) {
  const [creditTier, setCreditTier] = useState<CreditPathwayId>(selectedPathway);

  // Form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [vehicleCategory, setVehicleCategory] = useState<'Cars' | 'SUVs' | 'Trucks'>('Cars');
  const [vehicleInterest, setVehicleInterest] = useState(
    'Reliable Sedan, Family SUV, or Pickup Truck',
  );
  const [needsTrusteePacket, setNeedsTrusteePacket] = useState(
    selectedPathway === 'bankruptcy-ch7-13',
  );
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<PreQualReceipt | null>(null);

  useEffect(() => {
    setCreditTier(selectedPathway);
    setNeedsTrusteePacket(selectedPathway === 'bankruptcy-ch7-13');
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
      creditTierLabel: CREDIT_STAGE_LABELS[creditTier],
      vehicleCategory,
      vehicleInterest: vehicleInterest.trim(),
      needsTrusteePacket,
    });
  }

  return (
    <section id="pre-qualify" className="bg-[#FAF8F5] py-16 lg:py-24 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Pre-Qualification Info & Credit App Link */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-amber-800">
              04. Friendly Pre-Qualification · All Credit Welcome
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 [text-wrap:balance]">
              Start a warm, zero-pressure conversation with Manny
            </h2>
            <p className="mt-4 text-base text-stone-600 leading-relaxed">
              Whether your score is 720+, rebuilding, or sub-500, send a quick note to Manny Lopez
              (43 years experience), fill out our full credit application online, or call directly.
            </p>

            <ul className="mt-6 space-y-3 border-t border-stone-200 pt-6">
              <li className="flex items-start gap-3 text-sm text-stone-700">
                <Check className="w-4 h-4 text-amber-800 mt-0.5 shrink-0" strokeWidth={2.25} />
                <span>Personal one-on-one review directly with Manny Lopez</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-stone-700">
                <Check className="w-4 h-4 text-amber-800 mt-0.5 shrink-0" strokeWidth={2.25} />
                <span>All credit tiers served: 720+ prime rates down to sub-500 &amp; bankruptcy</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-stone-700">
                <Check className="w-4 h-4 text-amber-800 mt-0.5 shrink-0" strokeWidth={2.25} />
                <span>Cars, SUVs &amp; Pickup Trucks priced clearly with hometown hospitality</span>
              </li>
            </ul>

            <div className="mt-6 bg-white border border-stone-200 rounded-xl p-5 space-y-3">
              <p className="font-display text-sm font-bold text-stone-900">
                Ready for the full online credit application?
              </p>
              <a
                href={CONTACT_INFO.creditAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B365D] hover:bg-[#142947] rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>Fill Out Credit Application</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-stone-700">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 font-mono text-[#1B365D] hover:underline tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex items-center gap-1.5 text-[#1B365D] hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Panel: Confidential Pre-Qualification Form */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-6 sm:p-8">
            {receipt ? (
              <div className="py-4">
                <div className="flex items-center gap-3 text-emerald-800">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                  <h3 className="font-display text-2xl font-bold text-stone-900">
                    Sent to Manny Lopez
                  </h3>
                </div>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                  Thank you, <strong className="text-stone-900">{receipt.fullName}</strong>. Manny
                  Lopez (43 years experience) has your pre-check details and will call or text{' '}
                  <span className="font-mono text-stone-900">{receipt.phone}</span> from{' '}
                  <span className="font-mono text-[#1B365D]">{CONTACT_INFO.phoneDisplay}</span>—or
                  email from <span className="text-[#1B365D]">{CONTACT_INFO.email}</span>.
                </p>

                <dl className="mt-6 border-t border-b border-stone-200 divide-y divide-stone-100 text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-stone-500">Reference Code</dt>
                    <dd className="font-mono font-semibold text-[#1B365D] tabular-nums">
                      {receipt.referenceId}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-stone-500">Credit Profile</dt>
                    <dd className="font-medium text-stone-900 text-right">
                      {receipt.creditTierLabel}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-stone-500">Vehicle Type &amp; Interest</dt>
                    <dd className="font-medium text-stone-900 text-right">
                      {receipt.vehicleCategory} · {receipt.vehicleInterest}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-stone-500">Chapter 13 Trustee Packet</dt>
                    <dd className="font-medium text-stone-900 text-right">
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
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B365D] hover:bg-[#142947] rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
                  >
                    <span>Complete Full Credit Application</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-stone-700 hover:text-stone-900 border border-stone-300 hover:border-stone-400 rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Submit Another Inquiry</span>
                  </button>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1B365D] hover:underline whitespace-nowrap min-h-[44px]"
                  >
                    <span>Call Manny: {CONTACT_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="border-b border-stone-100 pb-4">
                  <h3 className="font-display text-lg font-bold text-stone-900">
                    Start Your Confidential Pre-Check With Manny
                  </h3>
                  <p className="text-xs text-stone-500 mt-1">
                    All credit welcome (720+ to sub-500) · Handled personally by Manny Lopez
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="pq-name"
                      className="block text-sm font-medium text-stone-800 mb-1"
                    >
                      Full Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="pq-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jordan Taylor"
                      className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#1B365D] focus:outline-none focus:ring-2 focus:ring-[#1B365D]/20 min-h-[44px]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pq-phone"
                      className="block text-sm font-medium text-stone-800 mb-1"
                    >
                      Phone Number <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="pq-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(405) 555-0192"
                      className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#1B365D] focus:outline-none focus:ring-2 focus:ring-[#1B365D]/20 min-h-[44px]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pq-credit"
                      className="block text-sm font-medium text-stone-800 mb-1"
                    >
                      Credit Range / Situation
                    </label>
                    <select
                      id="pq-credit"
                      value={creditTier}
                      onChange={(e) => {
                        const nextTier = e.target.value as CreditPathwayId;
                        setCreditTier(nextTier);
                        setNeedsTrusteePacket(nextTier === 'bankruptcy-ch7-13');
                      }}
                      className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#1B365D] focus:outline-none focus:ring-2 focus:ring-[#1B365D]/20 min-h-[44px]"
                    >
                      <option value="prime-720">720+ Strong / Prime Credit</option>
                      <option value="rebuilding-600">550 – 719 Rebuilding Credit</option>
                      <option value="sub-500">Sub-500 / Fresh-Start Credit</option>
                      <option value="bankruptcy-ch7-13">
                        Open or Discharged Chapter 7 / Chapter 13
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="pq-category"
                      className="block text-sm font-medium text-stone-800 mb-1"
                    >
                      Vehicle Category
                    </label>
                    <select
                      id="pq-category"
                      value={vehicleCategory}
                      onChange={(e) =>
                        setVehicleCategory(e.target.value as 'Cars' | 'SUVs' | 'Trucks')
                      }
                      className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#1B365D] focus:outline-none focus:ring-2 focus:ring-[#1B365D]/20 min-h-[44px]"
                    >
                      <option value="Cars">Cars (Sedans &amp; Commuters)</option>
                      <option value="SUVs">SUVs &amp; Crossovers</option>
                      <option value="Trucks">Trucks (Pickup &amp; Crew Cab)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="pq-email"
                      className="block text-sm font-medium text-stone-800 mb-1"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="pq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#1B365D] focus:outline-none focus:ring-2 focus:ring-[#1B365D]/20 min-h-[44px]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pq-vehicle"
                      className="block text-sm font-medium text-stone-800 mb-1"
                    >
                      Car, SUV, or Truck of Interest <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="pq-vehicle"
                      type="text"
                      value={vehicleInterest}
                      onChange={(e) => setVehicleInterest(e.target.value)}
                      placeholder="e.g., Ford Explorer, F-150 truck, or sedan"
                      className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#1B365D] focus:outline-none focus:ring-2 focus:ring-[#1B365D]/20 min-h-[44px]"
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
                        className="mt-0.5 h-4 w-4 rounded border-stone-300 text-[#1B365D] focus:ring-[#1B365D]"
                      />
                      <span className="text-sm text-stone-700">
                        I am in an active{' '}
                        <strong className="font-semibold text-stone-900">Chapter 13 plan</strong>{' '}
                        and need a Trustee Buyer&apos;s Order packet prepared for my attorney
                      </span>
                    </label>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="pq-notes"
                      className="block text-sm font-medium text-stone-800 mb-1"
                    >
                      Notes for Manny (down payment, trade-in vehicle, or payment goal)
                    </label>
                    <textarea
                      id="pq-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g., Looking for a reliable truck or family SUV that fits my monthly budget..."
                      className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#1B365D] focus:outline-none focus:ring-2 focus:ring-[#1B365D]/20"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-stone-100">
                  <a
                    href={CONTACT_INFO.creditAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B365D] hover:underline"
                  >
                    <span>Or fill out full credit application online</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1B365D] hover:bg-[#142947] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B365D] min-h-[44px]"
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
