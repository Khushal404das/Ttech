import React, { createContext, useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import './interactive-logo.css';

// Only the logo artwork listens for a pulse. The link, focus target and
// carousel stay mounted while the one-shot SVG animations replay.
const LogoContext = createContext({ sequence: 0, pulse: () => {} });

export function LogoProvider({ children }: { children: React.ReactNode }) {
  const [sequence, setSequence] = useState(0);
  return (
    <LogoContext.Provider value={{ sequence, pulse: () => setSequence((n) => n + 1) }}>
      {children}
    </LogoContext.Provider>
  );
}

function useLogo() {
  const { sequence, pulse } = useContext(LogoContext);
  const events = {
    onPointerEnter(event: React.PointerEvent) {
      if (event.pointerType !== 'touch') pulse();
    },
    onFocus(event: React.FocusEvent) {
      if (event.currentTarget.matches(':focus-visible')) pulse();
    },
    onClick: pulse,
  };
  return { sequence, events };
}

export function Brand() {
  const { sequence, events } = useLogo();
  return (
    <Link to="/" className="tt-brand" aria-label="Ttech Solutionz home" {...events}>
      <img src="/studio/blue-glass.webp" width="1774" height="887" alt="Ttech Solutionz" />
      <span key={sequence} className="tt-glass-glint" aria-hidden="true" />
    </Link>
  );
}

// Paths follow the copper traces and steam in public/studio/ttech.webp.
// Both the overlay and the underlying image use the same aspect ratio.
const circuits = [
  'M317 299L300 300 270 276 208 280 196 268 193 243',
  'M316 310L289 312 255 284 202 287 184 270 182 244',
  'M313 324L265 330 247 314 208 316 183 292 137 289',
  'M314 339L266 343 246 370 201 370 170 338',
  'M316 353L295 356 273 382 204 385',
  'M352 375L346 384 317 375 288 410 253 413 245 425',
  'M395 282L432 287 455 256',
  'M420 300L441 298 470 261 500 256 520 223',
  'M423 316L465 311 484 286 514 281 535 249 564 239',
  'M425 329L470 324 492 294 525 287 542 259 572 247',
  'M424 343L446 342 480 374 520 365',
  'M417 354L441 352 466 375',
];
const vapour = [
  'M260 229C181 188 225 121 285 101S365 37 331 -12',
  'M351 221C296 157 349 126 386 108S461 56 341 -4',
  'M457 202C390 140 433 103 481 83S541 44 518 -6',
];

export function CupLight() {
  const { sequence, events } = useLogo();
  return (
    <>
      <button
        type="button"
        aria-label="Light up the Ttech cup"
        className="tt-cup-button"
        {...events}
        onPointerMove={(e) => {
          if (e.pointerType === 'touch') return;
          const box = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            '--spot',
            e.clientX - box.left + 'px ' + (e.clientY - box.top) + 'px',
          );
        }}
        onPointerLeave={(e) => e.currentTarget.style.removeProperty('--spot')}
      />
      <svg className="tt-cup-light" viewBox="0 0 760 608" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="tt-chip-glow">
            <stop stopColor="#efffff" />
            <stop offset=".21" stopColor="#52efff" stopOpacity=".97" />
            <stop offset=".5" stopColor="#008cff" stopOpacity=".54" />
            <stop offset="1" stopColor="#004cff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g key={sequence}>
          <ellipse className="tt-power" cx="369" cy="326" rx="113" ry="103" fill="url(#tt-chip-glow)" />
          <g className="tt-current">
            {circuits.map((path, i) => (
              <path
                key={path}
                d={path}
                pathLength="100"
                style={{ animationDelay: 95 + (i % 6) * 45 + 'ms' }}
              />
            ))}
            {vapour.map((path, i) => (
              <path
                key={path}
                d={path}
                pathLength="100"
                className="tt-plume"
                style={{ animationDelay: 425 + i * 85 + 'ms' }}
              />
            ))}
          </g>
          <g className="tt-surge" stroke="#5acaff">
            <ellipse cx="368" cy="529" rx="280" ry="32" />
            <ellipse cx="368" cy="529" rx="280" ry="32" style={{ animationDelay: '470ms' }} />
          </g>
        </g>
      </svg>
    </>
  );
}
