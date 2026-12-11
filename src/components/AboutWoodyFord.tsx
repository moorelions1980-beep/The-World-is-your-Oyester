import { Check, ExternalLink } from 'lucide-react';
import { CONTACT_INFO, WOODY_FORD_HISTORY } from '../data/dealershipData';

export function AboutWoodyFord() {
  return (
    <section id="about-woody-ford" className="bg-[#FAF8F5] py-16 lg:py-24 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: About Woody Ford in Madill */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-amber-800">
              02. About Woody Ford In Madill · Est. 1920
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 [text-wrap:balance]">
              We are a local family owned dealership with Ford roots, where a handshake still means
              something to us.
            </h2>
            <p className="mt-4 text-base text-stone-600 leading-relaxed">
              Founded in Madill, Oklahoma more than a century ago, Woody Ford has stood beside
              Oklahoma families through every era. Today, Manny Lopez brings 43 years of automotive
              and financing experience to uphold that same neighborly promise—helping drivers with
              every credit background, from 720+ to sub-500 and bankruptcy, drive home happy.
            </p>

            <div className="mt-6 pt-6 border-t border-stone-200 flex flex-wrap items-center gap-4">
              <a
                href={CONTACT_INFO.woodyFordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B365D] hover:bg-[#142947] rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>Visit www.woodyford.com</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <span className="text-xs font-medium text-stone-500">
                Madill, Oklahoma · Family Owned Since 1920
              </span>
            </div>
          </div>

          {/* Right Column: Bullet Points History */}
          <div className="lg:col-span-7 space-y-5">
            {WOODY_FORD_HISTORY.map((group) => (
              <article
                key={group.title}
                className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-stone-200">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-stone-900">
                    {group.title}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-amber-800 tabular-nums">
                    {group.era}
                  </span>
                </div>

                <ul className="mt-4 space-y-3">
                  {group.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm sm:text-base text-stone-700 leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 text-amber-800 mt-1 shrink-0"
                        strokeWidth={2.25}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
