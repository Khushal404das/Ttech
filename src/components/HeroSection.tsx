import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CupLight } from './InteractiveLogo';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { Modal } from './StudioUI';

const slides = [
  {
    label: 'Software development agency',
    lines: ['We build', 'digital products', 'that scale.'],
    copy: 'We design and develop websites, mobile apps, SaaS platforms and AI solutions for businesses worldwide.',
    image: 'ttech',
    action: 'Start a project',
    to: '/contact',
  },
  {
    label: 'Web & app development',
    lines: ['One product.', 'Every screen.', 'Built for you.'],
    copy: 'From your first storefront to a full web platform, we build for the way customers browse, buy and come back.',
    image: 'web',
    action: 'Web services',
    to: '/web-development-company-pakistan',
  },
  {
    label: 'AI & automation',
    lines: ['Give your team', 'more time', 'with AI.'],
    copy: 'We connect the tools you already use to automate repetitive work, from handling inquiries to publishing content.',
    image: 'ai',
    action: 'AI solutions',
    to: '/ai-automation-services',
  },
];

const tech = [
  ['react', 'React'],
  ['nextdotjs', 'Next.js'],
  ['nodedotjs', 'Node.js'],
  ['python', 'Python'],
  ['flutter', 'Flutter'],
  ['docker', 'Docker'],
  ['figma', 'Figma'],
  ['dotnet', '.NET'],
];

function TechnologyStrip({ playing }: { playing: boolean }) {
  return (
    <section className="tt-stack" aria-label="Technologies we use">
      <div className="tt-logo-track" data-playing={playing}>
        {[0, 1].map(copy => (
          <div className="tt-logos" key={copy} aria-hidden={copy === 1}>
            {tech.map(([logo, label]) => (
              <div key={logo} className={'tt-tech tt-' + logo}>
                <img src={'/studio/tech/' + logo + '.svg'} width="33" height="33" alt={logo === 'dotnet' ? label : ''} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

// A lightweight field of lights around the artwork, attracted to nearby pointers.
function Sparks({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx || paused) return;
    const host = canvas.parentElement!;
    const points = Array.from({ length: 95 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.3 + 0.4,
      speed: Math.random() * 0.018 + 0.004,
    }));
    let w = 0,
      h = 0,
      px = -500,
      py = -500,
      frame = 0,
      last = 0;
    const fit = () => {
      const scale = Math.min(window.devicePixelRatio, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    };
    const move = (e: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      px = e.clientX - bounds.left;
      py = e.clientY - bounds.top;
    };
    const reset = () => {
      px = py = -500;
    };
    function draw(time: number) {
      frame = requestAnimationFrame(draw);
      if (!ctx || time - last < 32) return;
      last = time;
      ctx.clearRect(0, 0, w, h);
      const t = time / 1000;
      for (const p of points) {
        const x = p.x * w + 12 * Math.sin(t * 0.4 + p.y * 30);
        const y = (1 - ((p.y + p.speed * t) % 1)) * h;
        const reach = Math.max(0, 1 - Math.hypot(px - x, py - y) / 160);
        ctx.globalAlpha =
          (0.45 + 0.3 * Math.sin(2 * t + p.x * 40) + reach * 0.2) * Math.min(1, y / 80, (h - y) / 80);
        ctx.fillStyle = reach ? '#94dfff' : '#358eff';
        ctx.beginPath();
        ctx.arc(x + (px - x) * reach * 0.42, y + (py - y) * reach * 0.42, p.r + reach * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const resize = new ResizeObserver(fit);
    resize.observe(canvas);
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    visible.observe(canvas);
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', reset);
    return () => {
      resize.disconnect();
      visible.disconnect();
      cancelAnimationFrame(frame);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', reset);
      ctx.clearRect(0, 0, w, h);
    };
  }, [paused]);
  return <canvas className="tt-sparks" ref={ref} aria-hidden="true" />;
}

export function HeroSection() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reel, setReel] = useState(false);
  const section = useRef<HTMLElement>(null);
  const slide = slides[index];
  const location = useLocation();
  useEffect(() => {
    if (!location.hash) setIndex(0);
  }, [location.key, location.hash]);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPlaying(!motion.matches);
    update();
    motion.addEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(section.current!);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', update);
    };
  }, []);
  useEffect(() => {
    if (!playing || !visible || reel || focused) return;
    const timer = setInterval(() => {
      if (!document.hidden && !document.querySelector('dialog[open]'))
        setIndex((n) => (n + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [playing, visible, reel, focused, index]);
  return (
    <>
      <section
        ref={section}
        className="tt-hero"
        aria-label="Ttech highlights"
        aria-roledescription="carousel"
      >
        <div className="tt-wrap tt-hero-content">
          <div className="tt-hero-copy" aria-live={playing ? 'off' : 'polite'}>
            <div key={index} className="tt-slide-copy">
              <p className="tt-kicker">{slide.label}</p>
              <h1>
                {slide.lines[0]} <br />
                {slide.lines[1]} <br />
                <em>{slide.lines[2]}</em>
              </h1>
              <p className="tt-intro">{slide.copy}</p>
            </div>
            <div className="tt-actions" onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
              <Link className="tt-btn" to={slide.to}>
                {slide.action}
                <ArrowUpRight size={21} />
              </Link>
              <button className="tt-watch" onClick={() => setReel(true)}>
                <span>
                  <Play size={16} fill="currentColor" />
                </span>
                Watch showreel
              </button>
            </div>
          </div>
          <div
            className="tt-hero-art"
            onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
            onBlur={() => setFocused(false)}
          >
            {slides.map((s, i) => (
              <img
                alt=""
                className={index === i ? 'current' : ''}
                key={s.image}
                fetchPriority={i === 0 ? 'high' : 'low'}
                src={'/studio/' + s.image + '.webp'}
              />
            ))}
            {index === 0 && <CupLight />}
            <Sparks paused={!playing || reel} />
          </div>
          <div className="tt-hero-bottom">
            <Link className="tt-scroll" to="/#services">
              Scroll to explore <ArrowDown size={17} />
            </Link>
          </div>
        </div>
      </section>
      <TechnologyStrip playing={playing} />
      {reel && (
        <Modal variant="reel" title="showreel" onDismiss={() => setReel(false)}>
          <video
            autoPlay
            controls
            playsInline
            muted
            aria-label="Ttech Solutionz project showreel"
            src="/studio/showreel.mp4"
          />
          <div className="tt-reel-caption">
            Ttech Solutionz{' '}
            <Link to="/work">
              Explore all projects <ArrowUpRight size={17} />
            </Link>
          </div>
        </Modal>
      )}
    </>
  );
}
