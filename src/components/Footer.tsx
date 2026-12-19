import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { SocialLinks } from './SocialLinks';
import { LANDING_PAGES } from '../data/landingPages';
import { Brand } from './StudioUI';

export function Footer({ onOpenConsultation }: { onOpenConsultation: () => void }) {
  return (
    <footer className="tt-footer">
      <div className="tt-wrap">
        <div className="tt-footer-main">
          <div>
            <Brand />
            <p>Think. Transform. Trust.</p>
            <SocialLinks />
          </div>
          <div className="tt-foot-links">
            <h3>Explore</h3>
            <Link to="/#about">About Ttech</Link>
            <Link to="/work">Portfolio</Link>
            <Link to="/services#estimator">Cost estimator</Link>
            <Link to="/services#ai-consultant">AI consultant</Link>
            <Link to="/refer">Refer a client</Link>
            <Link to="/faq">FAQs</Link>
          </div>
          <div className="tt-foot-links">
            <h3>Services</h3>
            {LANDING_PAGES.map((p) => (
              <Link key={p.slug} to={'/' + p.slug}>
                {p.navLabel}
              </Link>
            ))}
            <Link to="/services">
              All services <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="tt-foot-links">
            <h3>Get in touch</h3>
            <a href="mailto:teatech.solutionz@gmail.com">teatech.solutionz@gmail.com</a>
            <a href="tel:+923489763998">+92 348 9763998</a>
            <a href="https://wa.me/923489763998" target="_blank" rel="noreferrer">
              WhatsApp <ArrowUpRight size={15} />
            </a>
            <button onClick={onOpenConsultation} className="tt-text-link">
              Start a project <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
        <div className="tt-copyright">
          <span>© {new Date().getFullYear()} Ttech Solutionz</span>
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms</Link>
          <button
            className="tt-circle"
            aria-label="Back to top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
              })
            }
          >
            <ArrowUp size={19} />
          </button>
        </div>
      </div>
    </footer>
  );
}
