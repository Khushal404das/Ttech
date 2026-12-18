import React, { useEffect, useRef, useState } from 'react';
import type Lenis from 'lenis';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Minus, Plus, ChevronRight, Check } from 'lucide-react';
import { SEO } from '../components/SEO';
import { OrganizationStructuredData, WebsiteStructuredData } from '../components/StructuredData';
import { HeroSection } from '../components/HeroSection';
import { Footer } from '../components/Footer';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import { Arrows, useSwipe } from '../components/StudioUI';
import { BOOKING_URL } from '../components/BookCallButton';
import { PROJECTS, getProject } from '../data/projects';
import { FAQ_GROUPS } from '../data/faq';

const services = [
  {
    name: 'Web development',
    key: 'web',
    includes: ['Responsive design', 'Search engine optimization', 'Booking and inquiry forms'],
    to: '/web-development-company-pakistan',
    text: 'Give customers a fast, accessible website where they can find your business, book an appointment or request a quote.',
  },
  {
    name: 'Mobile apps',
    key: 'mobile',
    includes: ['iOS and Android apps', 'React Native or Flutter', 'App Store and Google Play submission'],
    to: '/mobile-app-development-pakistan',
    text: 'Reach customers on iOS and Android with one codebase. We design the screens, build the app and help you launch on both stores.',
  },
  {
    name: 'SaaS platforms',
    key: 'saas',
    includes: ['Customer workspaces', 'Subscription billing', 'Role-based access'],
    to: '/services#web-apps-saas',
    text: 'Launch a subscription product with separate customer workspaces, user roles, payments and an admin dashboard.',
  },
  {
    name: 'E-commerce',
    key: 'store',
    includes: ['Product catalog', 'Online payments', 'Order and inventory management'],
    to: '/ecommerce-website-development',
    text: 'Connect your catalog, checkout and delivery in one storefront. Track inventory and handle orders from a single dashboard.',
  },
  {
    name: 'AI & automation',
    key: 'ai',
    includes: ['AI assistants', 'Workflow automation', 'Computer vision'],
    to: '/ai-automation-services',
    text: 'Turn repetitive tasks into automated workflows. We connect your apps, train assistants on your content and build computer vision tools.',
  },
  {
    name: 'UI/UX design',
    key: 'design',
    includes: ['User flows and wireframes', 'Interactive Figma prototypes', 'Reusable design components'],
    to: '/services#ui-ux-design',
    text: 'Test your idea with a clickable Figma prototype before development. Get a set of reusable components for future screens.',
  },
];

function revealService(event: React.FocusEvent<HTMLAnchorElement>) {
  const link = event.currentTarget;
  if (!link.matches(':focus-visible')) return;
  const marker = link.closest('article')?.previousElementSibling;
  if (!marker) return;

  // A landscape phone may fit only the copy. Keep the focused button visible.
  const inset = Math.min(
    parseFloat(getComputedStyle(marker).scrollMarginTop),
    window.innerHeight - link.offsetTop - link.offsetHeight - 24,
  );
  const top = marker.getBoundingClientRect().top + window.scrollY - inset;
  // Interrupt any ongoing smooth scroll, including the initial #services jump.
  const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
  if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
  else window.scrollTo({ top, behavior: 'instant' });
}

function ServiceStack() {
  const deck = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = deck.current!;
    const cards = Array.from(container.querySelectorAll<HTMLElement>('.tt-service-card'));
    let frame = 0;

    // Sticky positioning handles the scroll. Measure the unscaled wrappers so
    // the animation tracks actual overlap in either direction, even on touch.
    const paint = () => {
      frame = 0;
      const boxes = cards.map((card) => card.getBoundingClientRect());
      cards.slice(0, -1).forEach((card, i) => {
        const distance = boxes[i + 1].top - boxes[i].top;
        const covered = Math.max(0, Math.min(1, 1 - distance / boxes[i].height));
        const value = covered.toFixed(4);
        if (card.style.getPropertyValue('--covered') !== value) {
          card.style.setProperty('--covered', value);
        }
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const resize = new ResizeObserver(() => {
      // On short screens let the whole card scroll into view before pinning.
      const height = Math.max(...cards.map((card) => card.offsetHeight));
      container.style.setProperty('--tallest', height + 'px');
      schedule();
    });
    cards.forEach((card) => resize.observe(card));
    const visible = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener('scroll', schedule, { passive: true });
        schedule();
      } else {
        window.removeEventListener('scroll', schedule);
      }
    });
    visible.observe(container);
    return () => {
      resize.disconnect();
      visible.disconnect();
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="services" className="tt-section tt-services" aria-labelledby="services-heading">
      <div className="tt-wrap">
        <div className="tt-title-row">
          <div>
            <p className="tt-kicker">Our services</p>
            <h2 id="services-heading">
              What we build<span>.</span>
            </h2>
          </div>
          <Link className="tt-text-link" to="/services">
            All services <ArrowUpRight size={19} />
          </Link>
        </div>
        <div className="tt-service-deck" ref={deck}>
          {services.map((service, i) => (
            <React.Fragment key={service.key}>
              {/* The normal-flow marker lets keyboard users revisit a covered card. */}
              <div className="tt-service-start" aria-hidden="true" />
              <article className="tt-service-card" aria-labelledby={'service-' + service.key}>
                <div className="tt-service-face">
                  <span className="tt-service-number" aria-hidden="true">
                    <svg viewBox="0 0 72 72" fill="none">
                      <path d="M0 0H72Q55 0 55 17V41Q55 55 41 55H17Q0 55 0 72Z" fill="var(--stack-bg)" />
                      <path
                        d="M71.5 1.5Q55 1.5 55 18V41Q55 55 41 55H18Q1.5 55 1.5 71.5"
                        stroke="var(--stack-line)"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                    <span>0{i + 1}.</span>
                  </span>
                  <div className="tt-service-copy">
                    <h3 id={'service-' + service.key}>{service.name}</h3>
                    <p>{service.text}</p>
                    <ul>
                      {service.includes.map((item) => (
                        <li key={item}>
                          <Check size={17} strokeWidth={2.4} aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link
                      className="tt-btn"
                      to={service.to}
                      aria-label={'Explore service: ' + service.name}
                      onFocus={revealService}
                    >
                      Explore service <ArrowUpRight size={19} />
                    </Link>
                  </div>
                  <div className="tt-service-art">
                    <img src={'/studio/' + service.key + '.webp'} alt="" loading="lazy" decoding="async" />
                  </div>
                </div>
              </article>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

const highlights = [
  'ciro-ai',
  'movieflix',
  'mcvt-system',
  'nikkah-junction',
  'social-autopilot',
  'weather-app',
]
  .map((slug) => getProject(slug)!)
  .filter(Boolean);

function WorkShowcase() {
  const [index, select] = useState(0);
  const move = (d: number) => select((i) => (i + d + highlights.length) % highlights.length);
  const swipe = useSwipe(move);
  const item = highlights[index];
  const to = '/work/' + item.slug;
  return (
    <section
      className="tt-night tt-section"
      id="work"
      aria-label="Selected work"
      aria-roledescription="carousel"
    >
      <div className="tt-wrap">
        <div className="tt-title-row">
          <div>
            <p className="tt-kicker">Portfolio</p>
            <h2>
              Selected work<span>.</span>
            </h2>
          </div>
          <Link to="/work" className="tt-text-link">
            All {PROJECTS.length} projects <ArrowUpRight size={19} />
          </Link>
        </div>
        <div className="tt-project" {...swipe}>
          <Link to={to} className={'tt-project-shot tt-shot-' + item.slug}>
            {item.image && (
              <img key={item.slug} fetchPriority="low" src={item.image.src} alt={item.image.alt} />
            )}
          </Link>
          <div className="tt-project-content">
            <div aria-live="polite">
              <div key={item.slug} className="tt-slide-copy">
                <p className="tt-project-type">{item.category}</p>
                <h3>{item.shortTitle}</h3>
                <p>{item.tagline}</p>
                <Link className="tt-text-link" to={to}>
                  View case study <ArrowUpRight size={19} />
                </Link>
              </div>
            </div>
            <div className="tt-controls">
              <Arrows label="project" move={move} />
              <span className="tt-count">
                0{index + 1} <span className="tt-total"> / 0{highlights.length}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  [
    'Discovery',
    'We start with a free 30-minute call about your goals, users and budget. You get a written proposal with a fixed price and a timeline.',
  ],
  [
    'Design',
    'We map the steps customers take, then build a clickable Figma prototype. You can test the flow and suggest changes before we write code.',
  ],
  [
    'Development',
    'We build in two-week sprints and send a live demo after each one. Your feedback helps us decide what to refine next.',
  ],
  [
    'Launch',
    'We test across devices, deploy the product and hand over the source code and accounts. We fix bugs free for the first 30 days.',
  ],
];
const metrics = [
  { value: 2, unit: ' weeks', label: 'Between live demos' },
  { value: 100, unit: '%', label: 'Source code ownership' },
  { value: 30, unit: ' days', label: 'Free bug fixes after launch' },
];

function About() {
  const [step, change] = useState(0);
  return (
    <section id="about" className="tt-section tt-wrap">
      <div className="tt-split">
        <div>
          <p className="tt-kicker">About Ttech</p>
          <h2>
            From first call <br />
            to launch<span>.</span>
          </h2>
          <p className="tt-about">
            We’re a software team based in Pakistan. You work directly with the people designing and building
            your product, wherever you are.
          </p>
          <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="tt-text-link">
            Book a free call <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="tt-process">
          <div className="tt-steps">
            {steps.map(([title], i) => (
              <button key={title} onClick={() => change(i)} aria-pressed={step === i}>
                <span>0{i + 1}</span>
                {title}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <p key={step}>{steps[step][1]}</p>
          </div>
          <button className="tt-text-link" onClick={() => change((step + 1) % steps.length)}>
            {step === 3 ? 'Back to discovery' : 'Next step'} <ArrowRight size={18} />
          </button>
        </div>
      </div>
      <div className="tt-metrics">
        {metrics.map((m) => (
          <div key={m.label}>
            <strong>
              <AnimatedCounter to={m.value} duration={900} />
              {m.unit}
            </strong>
            <p>{m.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const questions = [
  FAQ_GROUPS[2].items[1],
  FAQ_GROUPS[1].items[0],
  FAQ_GROUPS[1].items[5],
  FAQ_GROUPS[3].items[0],
  FAQ_GROUPS[3].items[1],
];

function Questions() {
  const [opened, set] = useState<number | null>(0);
  return (
    <section className="tt-questions" id="questions">
      <div className="tt-wrap tt-split tt-section">
        <div>
          <p className="tt-kicker">FAQs</p>
          <h2>
            Common <br />
            questions<span>.</span>
          </h2>
          <Link className="tt-text-link" to="/faq">
            View all FAQs <ArrowUpRight size={18} />
          </Link>
        </div>
        <div>
          {questions.map(({ q, a }, i) => (
            <div className="tt-question" key={q}>
              <h3>
                <button
                  aria-expanded={opened === i}
                  aria-controls={'answer-' + i}
                  onClick={() => set(opened === i ? null : i)}
                >
                  {q}
                  {opened === i ? <Minus /> : <Plus />}
                </button>
              </h3>
              <div hidden={opened !== i} id={'answer-' + i}>
                <p>{a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  return (
    <>
      <SEO
        title="Ttech Solutionz | Web, App, SaaS & AI Development Agency"
        description="Software agency in Pakistan building fast websites, mobile apps, SaaS platforms and AI automation for clients worldwide. Fixed quotes, full code ownership."
        canonical="/"
      />
      <OrganizationStructuredData />
      <WebsiteStructuredData />
      <main className="tt-home">
        <HeroSection />
        <ServiceStack />
        <WorkShowcase />
        <About />
        <Questions />
        <section className="tt-outro tt-night">
          <div className="tt-wrap tt-section">
            <h2>
              Let’s build <span className="tt-gradient">together.</span>
            </h2>
            <div className="tt-actions">
              <Link to="/contact" className="tt-btn">
                Start a project <ArrowUpRight size={20} />
              </Link>
              <Link to="/services#estimator" className="tt-text-link">
                Estimate cost <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer onOpenConsultation={() => navigate('/contact')} />
    </>
  );
}
