import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, ArrowUpRight, ChevronDown, Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { SocialLinks } from './SocialLinks';
import { Brand, Modal } from './StudioUI';
import { LANDING_PAGES } from '../data/landingPages';
import { PROJECTS } from '../data/projects';

const menus = {
  Services: [
    { label: 'Web development', to: '/web-development-company-pakistan' },
    { label: 'Mobile apps', to: '/mobile-app-development-pakistan' },
    { label: 'E-commerce', to: '/ecommerce-website-development' },
    { label: 'AI & automation', to: '/ai-automation-services' },
    { label: 'Restaurant websites', to: '/restaurant-website-development' },
    { label: 'SaaS platforms', to: '/services#web-apps-saas' },
    { label: 'UI/UX design', to: '/services#ui-ux-design' },
    { label: 'All services', to: '/services' },
  ],
  Products: PROJECTS.map((p) => ({ label: p.shortTitle, to: '/work/' + p.slug })),
};
type MenuName = keyof typeof menus;
const pages = [
  { label: 'Refer', to: '/refer' },
  { label: 'Portfolio', to: '/work' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/contact' },
];

function SideMenu({ close }: { close: () => void }) {
  return (
    <Modal title="menu and contact info" variant="drawer" onDismiss={close}>
      <Brand />
      <nav className="tt-mobile-links" aria-label="Mobile">
        <Link to="/">Home</Link>
        {Object.entries(menus).map(([name, links]) => (
          <details key={name}>
            <summary>
              {name}
              <ChevronDown size={18} />
            </summary>
            {links.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </details>
        ))}
        {pages.map((p) => (
          <Link key={p.to} to={p.to}>
            {p.label}
          </Link>
        ))}
        <Link to="/faq">FAQ</Link>
      </nav>
      <p>We design and build websites, apps and AI tools for businesses around the world.</p>
      <h2>Contact info</h2>
      <div className="tt-contacts">
        <a href="tel:+923489763998">
          <Phone />
          +92 348 9763998
        </a>
        <a href="mailto:teatech.solutionz@gmail.com">
          <Mail />
          teatech.solutionz@gmail.com
        </a>
        <span>
          <MapPin />
          Pakistan · Working worldwide
        </span>
        <a href="https://wa.me/923489763998" target="_blank" rel="noreferrer">
          <MessageCircle />
          Chat on WhatsApp <ArrowUpRight />
        </a>
      </div>
      <h2>Follow us</h2>
      <SocialLinks />
      <Link to="/contact" className="tt-btn">
        Start a project <ArrowUpRight size={19} />
      </Link>
    </Modal>
  );
}

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  const location = useLocation();
  const [open, setOpen] = useState<MenuName | null>(null);
  const clicked = useRef<MenuName | null>(null);
  const [panel, setPanel] = useState(false);
  const header = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 0);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  const buttons = useRef<Partial<Record<MenuName, HTMLButtonElement | null>>>({});
  useEffect(() => {
    setPanel(false);
    setOpen(null);
  }, [location]);
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        buttons.current[open]?.focus();
        setOpen(null);
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);
  const { pathname } = location;
  // Hash fragments are client-only, including on a direct pre-rendered visit.
  const [hash, setHash] = useState('');
  useEffect(() => setHash(location.hash), [location.hash]);
  const active =
    pathname === '/'
      ? hash === '#about'
        ? 'About'
        : 'Home'
      : pathname.startsWith('/work/')
        ? 'Products'
        : pathname === '/services' || LANDING_PAGES.some((p) => '/' + p.slug === pathname)
          ? 'Services'
          : pages.find((p) => p.to === pathname)?.label;
  return (
    <header
      className="tt-header"
      data-scrolled={scrolled}
      ref={header}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null);
      }}
    >
      <div className="tt-wrap tt-bar">
        <Brand />
        <nav className="tt-nav" aria-label="Main navigation">
          <Link className={active === 'Home' ? 'active' : ''} to="/">
            Home
          </Link>
          {(Object.keys(menus) as MenuName[]).map((name) => (
            <div
              key={name}
              className="tt-nav-group"
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') {
                  clicked.current = null;
                  setOpen(name);
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') setOpen(null);
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null);
              }}
            >
              <button
                ref={(el) => {
                  buttons.current[name] = el;
                }}
                aria-expanded={open === name}
                aria-controls={'menu-' + name}
                className={active === name ? 'active' : ''}
                onClick={(e) => {
                  const next = open === name && (clicked.current === name || e.detail === 0) ? null : name;
                  clicked.current = next;
                  setOpen(next);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setOpen(name);
                    requestAnimationFrame(() =>
                      document.querySelector<HTMLAnchorElement>('#menu-' + name + ' a')?.focus(),
                    );
                  }
                }}
              >
                {name}
                <ChevronDown size={15} />
              </button>
              <div id={'menu-' + name} className="tt-dropdown" hidden={open !== name}>
                {menus[name].map((link) => (
                  <Link key={link.to} to={link.to}>
                    {link.label}
                    <ArrowUpRight size={16} />
                  </Link>
                ))}
              </div>
            </div>
          ))}
          {pages.map((p) => (
            <Link key={p.to} to={p.to} className={active === p.label ? 'active' : ''}>
              {p.label}
            </Link>
          ))}
        </nav>
        <div className="tt-tools">
          <button type="button" className="tt-theme" aria-label={`Switch to ${nextTheme} mode`}
            title={`Switch to ${nextTheme} mode`} onClick={() => setTheme(nextTheme)}>
            <Sun size={19} aria-hidden="true" />
            <Moon size={19} aria-hidden="true" />
          </button>
          <Link className="tt-btn" to="/services#estimator">
            Get a quote <ArrowUpRight size={19} />
          </Link>
          <button
            className="tt-menu"
            onClick={() => {
              setOpen(null);
              setPanel(true);
            }}
            aria-label="Open menu and contact info"
            aria-expanded={panel}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      {panel && <SideMenu close={() => setPanel(false)} />}
    </header>
  );
}
