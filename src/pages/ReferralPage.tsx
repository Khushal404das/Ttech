import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Plus,
  Users,
  Code2,
  Building2,
  Send,
  Handshake,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { Footer } from '../components/Footer';
import './referral.css';

const whatsapp =
  'https://wa.me/923489763998?text=' +
  encodeURIComponent(
    'Hi Ttech Solutionz! I’d like to introduce a client. Can we discuss the referral terms?',
  );
const services = [
  'Online store',
  'Business website',
  'Custom software / SaaS',
  'Mobile app',
  'AI automation',
  'Other',
];
const steps = [
  [
    'Spot a project',
    'A shop needs online ordering, a clinic wants easier booking, or a team spends hours on manual reports. Start with a problem you know about.',
  ],
  [
    'Make the introduction',
    'Ask the client for permission, then share their contact details and what they need. You don’t have to write a proposal or know how to code.',
  ],
  [
    'We review the project',
    'Our team checks whether the referral qualifies and discusses scope and budget with the client. We confirm your rate of up to 15% in writing.',
  ],
  [
    'Receive your commission',
    'Once the client pays, we verify eligible revenue and calculate your commission using the agreed rate. Your agreement sets the payment method and timing.',
  ],
];
const examples = [
  ['Online store', 1000],
  ['Custom portal', 2500],
  ['Mobile app', 5000],
  ['Enterprise software', 10000],
] as const;
const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});
const faq = [
  [
    'Who can refer a client?',
    'Students, creators, freelancers, consultants and business owners can introduce a client who has agreed to hear from us.',
  ],
  [
    'Do I need technical experience?',
    'No. Tell us what the client wants to accomplish. Our team handles the technical discussion and estimate.',
  ],
  [
    'How much could I earn?',
    'You can earn up to 15% of eligible payments on an approved first project. We agree on the exact rate in writing. The calculator shows examples only. Submitting a lead does not guarantee a payment.',
  ],
  [
    'When and how will I be paid?',
    'Payment depends on verified client payments. We confirm the currency, payment method and timing in writing for each approved referral.',
  ],
  [
    'What if the client already knows Ttech?',
    'Tell us about any earlier conversations. We’ll check the project history before confirming whether the introduction qualifies.',
  ],
  [
    'Can I refer an international client?',
    'Yes. Include the country and a suitable time to contact them in the project notes so we can check availability.',
  ],
  [
    'Can I introduce more than one client?',
    'Use a separate form for each client so we can review each introduction and follow up with you individually.',
  ],
  [
    'How is an agency partnership different?',
    'A referral is an introduction. For ongoing collaboration or development under your agency’s brand, contact us to discuss a delivery arrangement.',
  ],
];

function Blueprint() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const items = Array.from(list.current!.children);
    const update = () => {
      const distances = items.map((el) => {
        const r = el.getBoundingClientRect();
        return Math.abs(r.top + r.height / 2 - window.innerHeight * 0.55);
      });
      setActive(distances.indexOf(Math.min(...distances)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return (
    <section className="ref-road">
      <header>
        <small>How it works</small>
        <h2>
          From introduction
          <br />
          to <em>commission.</em>
        </h2>
        <p>You make the connection. Our team takes care of the estimate, contract and delivery.</p>
      </header>
      <ol ref={list}>
        {steps.map(([title, copy], i) => (
          <li key={title} className={i === active ? 'lit' : ''}>
            {i < steps.length - 1 && (
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M 99 0 C 99 60 1 40 1 100" vectorEffect="non-scaling-stroke" />
              </svg>
            )}
            <article>
              <small>0{i + 1} / 04</small>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Calculator() {
  const [amount, setAmount] = useState(2500);
  const [rate, setRate] = useState(15);
  return (
    <section className="ref-calc ref-panel">
      <small>Commission examples · USD</small>
      <h2>What could you earn?</h2>
      <p>
        Choose a first project and adjust its example rate up to 15%. These figures illustrate the math and
        don’t guarantee earnings.
      </p>
      <div className="ref-examples">
        {examples.map(([name, value]) => (
          <button key={name} aria-pressed={value === amount} onClick={() => setAmount(value)}>
            {name}
            <span>{usd.format(value)} project</span>
            <strong>{usd.format((value * rate) / 100)}</strong>
          </button>
        ))}
      </div>
      <div className="ref-math">
        <label>
          Example rate · {rate}%
          <input type="range" min="1" max="15" value={rate} onChange={(e) => setRate(+e.target.value)} />
        </label>
        <output>
          {usd.format(amount)} × {rate}% = <b>{usd.format((amount * rate) / 100)}</b>
        </output>
      </div>
    </section>
  );
}

function ReferralForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget);
    const field = (key: string) => String(data.get(key) || '').trim();
    const contact = field('contact');
    if (!field('name') || !field('business')) return setError('Please enter both names.');
    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) &&
      !/^\+?\d{7,15}$/.test(contact.replace(/[\s().-]/g, ''))
    )
      return setError('Enter a valid client email or phone number with country code.');
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: field('name'),
          email: field('email'),
          serviceType: 'Referral — ' + field('service'),
          source: 'Client referral form',
          website_hp: field('website_hp'),
          projectDescription: [
            'Referred client: ' + field('business'),
            'Contact: ' + contact,
            'Permission to share confirmed by referrer.',
            field('notes'),
          ].join('\n'),
        }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await res.json();
      if (!res.ok || !result.success || !result.id) throw new Error();
      setReceipt(result.id);
    } catch {
      setError(
        'We couldn’t confirm receipt. Your details are still here. Try again or contact us on WhatsApp.',
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section id="referral" className="ref-form">
      <small>Client introduction</small>
      <h2>
        Refer a <em>client.</em>
      </h2>
      <p>We’ll follow up with you by email. Please leave out payment details.</p>
      {receipt ? (
        <div className="ref-panel" role="status">
          <CheckCircle2 />
          <h3>Referral received</h3>
          <p>Keep your reference {receipt} for follow-up.</p>
          <button className="tt-btn" onClick={() => setReceipt('')}>
            Refer another client
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="ref-panel">
          <fieldset>
            <legend>What does the client need?</legend>
            {services.map((s, i) => (
              <label key={s}>
                <input type="radio" required name="service" value={s} defaultChecked={!i} />
                <span>{s}</span>
              </label>
            ))}
          </fieldset>
          <input hidden name="website_hp" autoComplete="off" tabIndex={-1} />
          <div className="ref-fields">
            <label>
              Your name
              <input required autoComplete="name" name="name" maxLength={120} />
            </label>
            <label>
              Your email
              <input required type="email" name="email" autoComplete="email" maxLength={200} />
            </label>
            <label>
              Client or business name
              <input required name="business" autoComplete="off" maxLength={150} />
            </label>
            <label>
              Client email or WhatsApp
              <input required name="contact" autoComplete="off" maxLength={200} />
            </label>
          </div>
          <label>
            Project notes (optional)
            <textarea
              rows={3}
              name="notes"
              maxLength={1200}
              placeholder="What would the client like to build?"
            />
          </label>
          <label className="ref-consent">
            <input type="checkbox" name="consent" required />
            <span>
              I have the client’s permission to share these details with Ttech Solutionz and agree to the{' '}
              <Link to="/privacy">privacy policy</Link>.
            </span>
          </label>
          {error && (
            <p role="alert">
              {error} <a href={whatsapp}>Open WhatsApp</a>
            </p>
          )}
          <button className="tt-btn" type="submit" disabled={busy}>
            {busy ? 'Sending…' : 'Submit referral for review'}
            <Send size={17} />
          </button>
        </form>
      )}
    </section>
  );
}

const resources = [
  ['web', 'Website development', '/web-development-company-pakistan'],
  ['store', 'E-commerce stores', '/ecommerce-website-development'],
  ['ai', 'AI automation', '/ai-automation-services'],
];

export default function ReferralPage() {
  const navigate = useNavigate();
  return (
    <>
      <SEO
        title="Refer a Client and Earn up to 15% | Ttech Solutionz"
        canonical="/refer"
        description="Introduce a client to Ttech Solutionz for website, app or AI projects. Earn up to 15% on an approved first project."
      />
      <main className="ref">
        <section className="ref-hero">
          <div className="ref-orbit" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="ref-window">
            <small>
              <Handshake size={20} /> Ttech Solutionz referral program
            </small>
            <h1>
              Refer a client.
              <br />
              <em>Earn up to 15%.</em>
            </h1>
            <p>
              Know a business that needs a website, an app or AI automation? Introduce us and earn up to 15%
              of the eligible amount paid on their first approved project.
            </p>
            <div className="ref-actions">
              <Link className="tt-btn" to="#referral">
                Submit a referral <ArrowDown size={18} />
              </Link>
              <a href={whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle size={19} />
                Refer via WhatsApp
                <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="ref-note">
              No coding skills needed <span>·</span> Commission subject to approval
            </div>
          </div>
        </section>
        <div className="tt-wrap ref-body">
          <Blueprint />
          <Calculator />
          <ReferralForm />
          <section>
            <small>Who can take part?</small>
            <h2>Is this a good fit?</h2>
            <div className="ref-grid">
              <article>
                <Users />
                <h3>Referrers</h3>
                <p>
                  Students, designers, marketers and consultants can connect clients with the technical help
                  they need.
                </p>
              </article>
              <article>
                <Code2 />
                <h3>Project types</h3>
                <p>
                  Introduce a business planning a website, online store, mobile app, custom platform or AI
                  workflow.
                </p>
              </article>
              <article>
                <Building2 />
                <h3>Businesses</h3>
                <p>
                  Think of restaurants taking online orders, retailers managing stock or service teams
                  scheduling appointments.
                </p>
              </article>
            </div>
          </section>
          <section className="ref-narrow">
            <small>Common questions</small>
            <h2>Referral FAQs</h2>
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={20} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </section>
          <aside className="ref-panel ref-agency">
            <div>
              <small>Agency partnerships</small>
              <h3>Need a development partner?</h3>
              <p>Tell us about your agency’s projects and the support you need.</p>
            </div>
            <Link className="tt-btn" to="/contact">
              Discuss a partnership <ArrowUpRight size={18} />
            </Link>
          </aside>
          <section className="ref-narrow">
            <small>Before you refer</small>
            <h2>Referral terms</h2>
            <p>
              Only approved first projects qualify for a commission of up to 15%. We confirm eligibility, the
              commission rate and the payment schedule in writing for each approved project.
            </p>
            <details>
              <summary>
                Review the referral guidelines <Plus />
              </summary>
              <p>
                Get permission before sharing a business contact. Send only the details we need to make the
                introduction. We check for existing leads and duplicate submissions.
              </p>
              <p>
                The written agreement defines eligible revenue and how we handle refunds. Repeat work is
                outside this first-project offer. We calculate commission only after verifying payment from
                the client.
              </p>
              <p>
                Read our <Link to="/privacy">privacy policy</Link> and <Link to="/terms">website terms</Link>{' '}
                or <Link to="/contact">ask about a specific project</Link>.
              </p>
            </details>
          </section>
          <section>
            <small>Referral resources</small>
            <h2>Explore our services</h2>
            <div className="ref-grid">
              {resources.map(([img, title, url]) => (
                <Link to={url} key={img}>
                  <img loading="lazy" src={'/studio/' + img + '.webp'} alt="" />
                  <h3>
                    {title}
                    <ArrowUpRight />
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer onOpenConsultation={() => navigate('/contact')} />
    </>
  );
}
