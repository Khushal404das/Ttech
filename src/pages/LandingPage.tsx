import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BadgeCheck, CheckCircle2, ChevronDown, Clock, Wallet } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Footer } from '../components/Footer';
import { BookCallButton, BOOKING_URL } from '../components/BookCallButton';
import { ProjectVisual } from '../components/ProjectVisual';
import { BreadcrumbStructuredData, JsonLd, ORG_ID } from '../components/StructuredData';
import { LANDING_PAGES, type LandingPage as LandingPageData } from '../data/landingPages';
import { getProject, type Project } from '../data/projects';
import { CONTENT_UPDATED, formatDate } from '../data/site';

const serviceArt: Record<string, string> = {
  'web-development-company-pakistan': 'web',
  'restaurant-website-development': 'mobile',
  'ecommerce-website-development': 'store',
  'mobile-app-development-pakistan': 'mobile',
  'ai-automation-services': 'ai',
};

const SITE = 'https://ttechsolutionz.dev';

const PROCESS = [
  { title: 'Free 30-min call', text: 'We learn about your business and goals, and suggest the right approach.' },
  { title: 'Fixed written quote', text: 'Features, timeline and price in writing within 24 hours.' },
  { title: 'Design, then build', text: 'You approve the design, then see live progress every two weeks.' },
  { title: 'Launch & support', text: 'We launch, hand over all the code, and fix any bugs free for 30 days.' },
];

export default function LandingPage({ page }: { page: LandingPageData }) {
  const navigate = useNavigate();
  const projects = page.relatedProjects.map(getProject).filter(Boolean) as Project[];
  const others = LANDING_PAGES.filter((p) => p.slug !== page.slug);
  const goToQuote = () => navigate('/contact', { state: { service: page.contactService } });

  return (
    <>
      <SEO
        title={page.seoTitle}
        description={page.seoDescription}
        canonical={`/${page.slug}`}
        ogImage={`/og/${page.slug}.jpg`}
        ogImageAlt={page.h1}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          dateModified: CONTENT_UPDATED,
          name: page.h1,
          description: page.seoDescription,
          serviceType: page.navLabel,
          url: `${SITE}/${page.slug}`,
          areaServed: [{ '@type': 'Country', name: 'Pakistan' }, { '@type': 'Place', name: 'Worldwide' }],
          provider: { '@type': 'ProfessionalService', '@id': ORG_ID, name: 'Ttech SOLUTIONS', url: `${SITE}/` },
          offers: { '@type': 'Offer', priceCurrency: 'USD', description: `Typical investment ${page.pricing.range} · ${page.pricing.timeline}` },
        }}
      />
      <BreadcrumbStructuredData items={[{ name: 'Services', path: '/services' }, { name: page.navLabel, path: `/${page.slug}` }]} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />

      <main className="flex-1 bg-(--bg-page) pt-20">
        <section className="tt-night tt-landing">
          <div className="tt-wrap">
            <div>
              <p className="tt-kicker">{page.eyebrow}</p>
              <h1>{page.h1}</h1>
              <p>{page.intro}</p>
              <div className="tt-actions">
                <button type="button" onClick={goToQuote} className="tt-btn">
                  Get a fixed quote <ArrowRight size={18} />
                </button>
                <a className="tt-text-link" href={BOOKING_URL} target="_blank" rel="noreferrer">Book a free call</a>
              </div>
            </div>
            <img alt="" src={'/studio/' + (serviceArt[page.slug] ?? 'web') + '.webp'}/>
          </div>
        </section>

        <div className="mx-auto max-w-5xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
          {/* At a glance — short, quotable facts for readers and AI answer engines */}
          <section aria-labelledby="glance" className="rounded-3xl border border-(--border-color) bg-(--bg-surface) p-6 sm:p-8">
            <h2 id="glance" className="font-display text-xl font-bold text-(color:--text-heading)">
              {page.navLabel} at a glance
            </h2>
            <dl className="mt-4 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
              {[
                ['Typical price', `${page.pricing.range} (fixed written quote)`],
                ['Typical timeline', page.pricing.timeline],
                ['Payments', '30% to start · 40% at mid-project demo · 30% at launch'],
                ['Ownership', '100% of source code, designs and accounts'],
                ['After launch', '30 days of free bug fixes, optional monthly care'],
                ['Who builds it', 'Ttech SOLUTIONS, Pakistan — serving clients worldwide'],
              ].map(([k, v]) => (
                <div key={k} className="border-b border-[#EEF4FC] pb-3">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-(color:--text-muted)">{k}</dt>
                  <dd className="mt-1 font-medium text-(color:--text-heading)">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-(color:--text-muted)">
              Last updated <time dateTime={CONTENT_UPDATED}>{formatDate(CONTENT_UPDATED)}</time>
            </p>
          </section>

          {/* Ideal for */}
          <section>
            <h2 className="font-display text-2xl font-extrabold text-(color:--text-heading) sm:text-3xl">Who this is for</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {page.idealFor.map((item) => (
                <li key={item} className="flex gap-2.5 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-4 text-sm leading-relaxed text-(color:--text-body)">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-(color:--text-link)" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Includes */}
          <section>
            <h2 className="font-display text-2xl font-extrabold text-(color:--text-heading) sm:text-3xl">{page.includesTitle}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.includes.map((f) => (
                <div key={f.title} className="rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5">
                  <h3 className="font-display text-base font-bold text-(color:--text-heading)">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-(color:--text-body)">{f.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Pricing + why us */}
          <section className="grid gap-6 lg:grid-cols-5">
            <div className="rounded-3xl bg-[#0B1528] p-6 text-white sm:p-8 lg:col-span-2">
              <h2 className="font-display text-xl font-bold text-white">Typical investment</h2>
              <div className="mt-4 font-display text-3xl font-extrabold text-[#60A5FA]">{page.pricing.range}</div>
              <div className="mt-1 text-sm text-[#A7B0C2]">{page.pricing.timeline}</div>
              <p className="mt-4 text-sm leading-relaxed text-[#D8DEE9]">{page.pricing.note}</p>
              <p className="mt-3 text-xs text-[#A7B0C2]">Final price is a fixed written quote — agreed before work starts.</p>
            </div>
            <div className="rounded-3xl border border-(--border-color) bg-(--bg-surface) p-6 sm:p-8 lg:col-span-3">
              <h2 className="font-display text-xl font-bold text-(color:--text-heading)">Why work with Ttech</h2>
              <ul className="mt-4 space-y-3">
                {page.whyUs.map((w) => (
                  <li key={w} className="flex gap-2.5 text-sm leading-relaxed text-(color:--text-body)">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-(color:--text-link)" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Process */}
          <section>
            <h2 className="font-display text-2xl font-extrabold text-(color:--text-heading) sm:text-3xl">How it works</h2>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map((s, i) => (
                <li key={s.title} className="rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] font-display text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold text-(color:--text-heading)">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-(color:--text-body)">{s.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Related work */}
          {projects.length > 0 && (
            <section>
              <div className="flex items-end justify-between gap-4">
                <h2 className="font-display text-2xl font-extrabold text-(color:--text-heading) sm:text-3xl">Recent work</h2>
                <Link to="/work" className="shrink-0 text-sm font-semibold text-(color:--text-link) no-underline hover:underline">
                  All case studies →
                </Link>
              </div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/work/${p.slug}`}
                    className="group overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface) no-underline hover:shadow-[0_16px_32px_rgba(37,99,235,0.12)]"
                  >
                    <ProjectVisual project={p} className="aspect-[16/10] w-full" />
                    <div className="p-4">
                      <div className="font-display text-base font-bold text-(color:--text-heading) group-hover:text-(color:--text-link)">{p.shortTitle}</div>
                      <p className="mt-1 text-xs leading-relaxed text-(color:--text-body)">{p.tagline}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* FAQ */}
          <section>
            <h2 className="font-display text-2xl font-extrabold text-(color:--text-heading) sm:text-3xl">Frequently asked questions</h2>
            <div className="mt-5 space-y-3">
              {page.faq.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 open:shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-(color:--text-heading) [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-(color:--text-link) transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-(color:--text-body)">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="rounded-3xl bg-gradient-to-br from-[#1D4ED8] to-[#0B1528] p-8 text-center text-white sm:p-12">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Let&apos;s talk about your project</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#D8DEE9] sm:text-base">
              Book a free 30-minute call. You&apos;ll get honest advice, a recommended approach and a ballpark budget — no obligation.
            </p>
            <div className="mt-6 flex justify-center">
              <BookCallButton variant="dark" />
            </div>
          </section>

          {/* Other services (internal links) */}
          <nav aria-label="Other services">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-(color:--text-muted)">Other services</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  to={`/${o.slug}`}
                  className="rounded-xl border border-(--border-color) bg-(--bg-surface) px-3.5 py-2 text-sm font-medium text-(color:--text-link) no-underline hover:border-[#2563EB]"
                >
                  {o.navLabel}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </main>
      <Footer onOpenConsultation={() => navigate('/contact')} />
    </>
  );
}
