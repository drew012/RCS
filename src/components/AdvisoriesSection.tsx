import { useState } from 'react';
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import {
  ASSETS,
  OFFICIAL_FACEBOOK_EMBEDS,
  PASTORAL_ADVISORIES,
} from '../data/ncrData';

export function AdvisoriesSection() {
  const [viewMode, setViewMode] = useState<'digest' | 'facebook'>('digest');
  const [expandedLead, setExpandedLead] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const leadAdvisory = PASTORAL_ADVISORIES[0];
  const secondaryAdvisories = PASTORAL_ADVISORIES.slice(1, 3);
  const bulletinAdvisory = PASTORAL_ADVISORIES[3];

  return (
    <section
      id="advisories"
      className="py-16 lg:py-20 bg-white border-b border-[#E4E1DA]"
      aria-label="Chaplaincy Service Announcements"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header with Interactive View Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E4E1DA]">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A6D1F]">
              BJMP Chaplaincy Service
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
              Featured Advisories &amp; Updates
            </h2>
            <p className="mt-2 text-sm text-[#4B5563] max-w-xl">
              Official pastoral announcements, spiritual formations, and
              regional service directives.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div
              role="tablist"
              aria-label="Advisories Display Mode"
              className="inline-flex items-center p-1 bg-[#F3F1EC] rounded-md"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'digest'}
                onClick={() => setViewMode('digest')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'digest'
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-[#4B5563] hover:text-[#0B1F3A]'
                }`}
              >
                Editorial Digest
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'facebook'}
                onClick={() => setViewMode('facebook')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'facebook'
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-[#4B5563] hover:text-[#0B1F3A]'
                }`}
              >
                Live Facebook Stream (5)
              </button>
            </div>

            <a
              href="https://www.facebook.com/bjmpchaplaincyservice"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F3D7A] hover:text-[#0B1F3A] whitespace-nowrap shrink-0"
            >
              <span>Visit Official Page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Mode A: 3-Tier Editorial Front-Page Layout */}
        {viewMode === 'digest' ? (
          <div className="mt-10 space-y-10">
            {/* Tier 1: Lead Story */}
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pb-10 border-b border-[#E4E1DA]">
              <div className="lg:col-span-6">
                <div className="w-full h-full min-h-[280px] rounded-lg overflow-hidden bg-[#ECE9E2] border border-[#E4E1DA]">
                  {!imgFailed ? (
                    <img
                      src={ASSETS.advisoryFormation}
                      alt="BJMP Officers attending a Values Formation and Leadership Symposium"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full min-h-[280px] flex items-center justify-center p-8 bg-[#0B1F3A] text-white font-serif text-xl text-center">
                      BJMP NCR Values Formation Symposium
                    </div>
                  )}
                </div>
                <p className="mt-2 text-xs font-serif italic text-[#6B7280]">
                  Fig. 1 — Regional personnel gathered for the quarterly Values
                  Formation and Ethical Stewardship convocation.
                </p>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                  <span className="font-semibold text-[#9A6D1F]">
                    {leadAdvisory.kicker}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{leadAdvisory.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadAdvisory.source}</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold leading-snug text-[#0B1F3A]">
                  {leadAdvisory.title}
                </h3>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4B5563]">
                  {leadAdvisory.summary}
                </p>

                {expandedLead && (
                  <p className="mt-4 pt-4 border-t border-[#E4E1DA] text-sm leading-relaxed text-[#374151]">
                    {leadAdvisory.body}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => setExpandedLead((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F3D7A] hover:text-[#0B1F3A] cursor-pointer"
                  >
                    <span>
                      {expandedLead ? 'Collapse Full Directive' : 'Read Full Directive'}
                    </span>
                    {expandedLead ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setViewMode('facebook')}
                    className="text-sm font-medium text-[#4B5563] hover:text-[#0B1F3A] underline underline-offset-4 cursor-pointer"
                  >
                    View Embedded Facebook Posts
                  </button>
                </div>
              </div>
            </article>

            {/* Tier 2: Secondary Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10 border-b border-[#E4E1DA]">
              {secondaryAdvisories.map((item) => (
                <article key={item.id} className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                      <span className="font-semibold text-[#9A6D1F]">
                        {item.kicker}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.date}</span>
                    </div>
                    <h3 className="mt-2.5 font-serif text-xl font-semibold text-[#0B1F3A]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                      {item.summary}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                      {item.body}
                    </p>
                  </div>
                  <p className="mt-4 text-xs text-[#6B7280]">
                    Issued by {item.source}
                  </p>
                </article>
              ))}
            </div>

            {/* Tier 3: Compact Archival Bulletin Row */}
            <article className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#F8F7F4] border border-[#E4E1DA] rounded-lg px-6 py-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                  <span className="font-semibold text-[#9A6D1F]">
                    {bulletinAdvisory.kicker}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{bulletinAdvisory.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{bulletinAdvisory.source}</span>
                </div>
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#0B1F3A]">
                  {bulletinAdvisory.title}
                </h3>
                <p className="mt-1 text-sm text-[#4B5563]">
                  {bulletinAdvisory.summary}
                </p>
              </div>
              <a
                href="#contact"
                className="text-sm font-semibold text-[#0F3D7A] hover:text-[#0B1F3A] whitespace-nowrap shrink-0"
              >
                Request Facilitation →
              </a>
            </article>
          </div>
        ) : (
          /* Mode B: Official Preserved Facebook Post Embeds */
          <div className="mt-10">
            <p className="text-xs text-[#6B7280] mb-6">
              Displaying official embedded posts from BJMP Chaplaincy Service and
              BJMP CAR Chaplaincy. If your browser restricts third-party embeds,
              visit the official page directly above.
            </p>
            <div className="columns-1 lg:columns-2 gap-8 space-y-8">
              {OFFICIAL_FACEBOOK_EMBEDS.map((post) => (
                <div
                  key={post.id}
                  className="break-inside-avoid rounded-lg border border-[#E4E1DA] bg-[#F8F7F4] p-4 flex flex-col items-center"
                >
                  <div className="w-full flex items-center justify-between text-xs text-[#6B7280] pb-3 mb-3 border-b border-[#E4E1DA]">
                    <span className="font-semibold text-[#0B1F3A]">
                      {post.title}
                    </span>
                    <span>{post.source}</span>
                  </div>
                  <div className="w-full overflow-x-auto flex justify-center bg-white rounded border border-[#E4E1DA]/70">
                    <iframe
                      title={post.title}
                      src={post.iframeSrc}
                      width="500"
                      height={post.height}
                      style={{ border: 'none', overflow: 'hidden', maxWidth: '100%' }}
                      scrolling="no"
                      allowFullScreen
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
