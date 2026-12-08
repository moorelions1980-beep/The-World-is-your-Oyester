import { Star } from 'lucide-react';
import { CONTACT_INFO, CUSTOMER_DELIVERY_PHOTOS, TESTIMONIALS } from '../data/dealershipData';
import { ResilientImage } from './ResilientImage';

export function MissionAndTrust() {
  const standardReviews = TESTIMONIALS.filter((t) => !t.isFeaturedLong);
  const featuredLongReview = TESTIMONIALS.find((t) => t.isFeaturedLong);

  return (
    <section id="mission" className="bg-slate-900 text-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Mission & Customer Commitment Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-slate-800">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-sky-300">
              05. Our Commitment &amp; Customer Reviews
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              43 years helping families get back behind the wheel with dignity.
            </h2>
            <blockquote className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              &ldquo;Our commitment is simple: to find you the best car, SUV, or truck for your
              needs, supply a quality inspected vehicle, keep the process as stress-free as
              possible, and give you a fair, respectful buying experience during or after
              bankruptcy. Welcome to the Family.&rdquo;
            </blockquote>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <div className="inline-flex items-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="mt-2 font-display text-lg font-bold text-white">
              Verified Customer Reviews · Google Reviews
            </p>
            <p className="mt-1 text-sm text-slate-300">
              {CONTACT_INFO.advisorName} · {CONTACT_INFO.companyFull}
            </p>
          </div>
        </div>

        {/* Happy Customer Delivery Photos (Compact Native-Sharp Sizing) */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {CUSTOMER_DELIVERY_PHOTOS.map((photo) => (
            <figure
              key={photo.src}
              className="bg-slate-800/70 border border-slate-700/80 rounded-xl p-4 flex items-center gap-4"
            >
              <div className="w-28 h-24 sm:w-32 sm:h-28 rounded-lg overflow-hidden shrink-0 bg-slate-950">
                <ResilientImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle="Woody Family Cars"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="min-w-0">
                <p className="font-display text-sm font-bold text-white leading-snug">
                  {photo.title}
                </p>
                <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* All 7 Real Google Reviews */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {standardReviews.map((item) => (
            <article
              key={item.name}
              className="bg-slate-800/70 border border-slate-700/80 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-amber-400 mb-3"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-100 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-700/70 flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-white">{item.name}</span>
                <span className="text-sky-300">{item.source}</span>
              </div>
            </article>
          ))}

          {featuredLongReview && (
            <article className="md:col-span-2 lg:col-span-3 bg-slate-800/70 border border-slate-700/80 rounded-xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-700/70">
                <div className="flex items-center gap-3">
                  <div
                    className="flex items-center gap-1 text-amber-400"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="font-semibold text-sm text-white">
                    {featuredLongReview.name}
                  </span>
                </div>
                <span className="text-xs font-medium text-sky-300">
                  {featuredLongReview.source}
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm sm:text-base text-slate-100 leading-relaxed">
                {(featuredLongReview.paragraphs ?? [featuredLongReview.quote]).map(
                  (paragraph, index) => (
                    <p key={index}>
                      {index === 0 ? `“${paragraph}` : paragraph}
                      {index ===
                      (featuredLongReview.paragraphs ?? [featuredLongReview.quote]).length - 1
                        ? '”'
                        : ''}
                    </p>
                  ),
                )}
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
