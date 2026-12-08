import { useState } from 'react';
import { Award, Check, Copy, ExternalLink, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/dealershipData';

export function ContactAndFooter() {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  async function handleCopy(value: string, field: 'phone' | 'email') {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  }

  return (
    <>
      <section id="contact" className="bg-slate-50 py-16 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-sky-900">
                07. Contact Manny Lopez Directly
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                Call or email Manny—43 years of experience on your side
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Whether you are looking for a dependable car, SUV, or truck, need a Chapter 13
                trustee buyer&apos;s order, or just want honest guidance on your options, reach out
                to Manny Lopez directly.
              </p>
              <p className="mt-6 font-display text-lg font-semibold text-sky-900">
                &ldquo;Helping You Get Back on the Road to Recovery.&rdquo;
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Woody Family Cars · Moore, OK &amp; Woody Ford · Madill, Oklahoma
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Manny Cell Phone Card */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <Phone className="w-4 h-4 text-sky-900" />
                    <span>Manny Lopez · Direct Cell</span>
                  </div>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="mt-3 block font-mono text-xl font-bold text-slate-900 hover:text-sky-900 transition-colors tabular-nums"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                  <p className="mt-1 text-xs text-slate-500">
                    Call or text Manny directly for Cars, SUVs &amp; Trucks availability
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_INFO.phoneRaw, 'phone')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-900 hover:text-sky-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-800 rounded py-1"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span className="text-emerald-700">Phone Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Cell Number</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Manny Email Card */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <Mail className="w-4 h-4 text-sky-900" />
                    <span>Direct Email · Trustee Packets</span>
                  </div>
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="mt-3 block text-base sm:text-lg font-semibold text-slate-900 hover:text-sky-900 transition-colors break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                  <p className="mt-1 text-xs text-slate-500">
                    Send attorney requests, paystubs, or vehicle questions directly to Manny
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-900 hover:text-sky-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-800 rounded py-1"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span className="text-emerald-700">Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Email Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Experience Card */}
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <Award className="w-4 h-4 text-sky-900" />
                  <span>Proven Track Record</span>
                </div>
                <p className="mt-3 font-display text-base font-bold text-slate-900">
                  43 Years of Experience · Manny Lopez
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Over four decades helping buyers secure fair auto approvals during and after
                  bankruptcy
                </p>
              </div>

              {/* Showroom Location Card */}
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <MapPin className="w-4 h-4 text-sky-900" />
                  <span>Showroom &amp; Hours</span>
                </div>
                <p className="mt-3 font-display text-base font-bold text-slate-900">
                  Moore, OK &amp; Madill, Oklahoma
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Mon – Sat · 9:00 AM – 7:00 PM · Cars, SUVs &amp; Trucks ready for test drive
                </p>
              </div>

              {/* Online Credit Application Card */}
              <div className="sm:col-span-2 bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <FileText className="w-4 h-4 text-sky-900" />
                    <span>Official Finance Portal</span>
                  </div>
                  <p className="mt-2 font-display text-base font-bold text-slate-900">
                    Ready to apply? Fill out our online credit application
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Submit your application directly at{' '}
                    <span className="font-mono text-sky-900">woodyfamilycars.com/finance</span> for
                    Manny Lopez to review.
                  </p>
                </div>
                <a
                  href={CONTACT_INFO.creditAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-900 hover:bg-sky-950 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-800 min-h-[44px]"
                >
                  <span>Fill Out Credit Application</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-slate-950 text-slate-300 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-bold text-white">
              {CONTACT_INFO.companyFull}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Manny Lopez · 43 Years Experience · Cell {CONTACT_INFO.phoneDisplay} ·{' '}
              {CONTACT_INFO.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <a href="#why-choose-us" className="hover:text-white transition-colors">
              Why Choose Us
            </a>
            <a href="#about-woody-ford" className="hover:text-white transition-colors">
              About Woody Ford
            </a>
            <a href="#bankruptcy-pathways" className="hover:text-white transition-colors">
              How It Works
            </a>
            <a href="#pre-qualify" className="hover:text-white transition-colors">
              Pre-Qualify
            </a>
            <a href="#mission" className="hover:text-white transition-colors">
              Reviews
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
            <a
              href={CONTACT_INFO.woodyFordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              www.woodyford.com
            </a>
            <a
              href={CONTACT_INFO.creditAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Credit Application
            </a>
            <span className="text-slate-600" aria-hidden="true">
              |
            </span>
            <span>© {new Date().getFullYear()} Woody Family Cars</span>
          </div>
        </div>
      </footer>
    </>
  );
}
