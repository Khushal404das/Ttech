import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';

export { Brand } from './InteractiveLogo';

export function Modal({
  title,
  onDismiss,
  variant,
  children,
}: {
  title: string;
  onDismiss: () => void;
  variant: 'drawer' | 'reel';
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    const root = document.documentElement;
    const old = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = old;
      dialog.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={'tt-dialog tt-' + variant}
      aria-label={title}
      data-lenis-prevent
      onCancel={onDismiss}
      onClick={(e) => {
        if (e.target === e.currentTarget) onDismiss();
      }}
    >
      <div className="tt-dialog-inner">
        <button className="tt-circle tt-close" onClick={onDismiss} aria-label={'Close ' + title}>
          <X size={22} />
        </button>
        {children}
      </div>
    </dialog>
  );
}

export function Arrows({ label, move }: { label: string; move: (amount: number) => void }) {
  return (
    <div className="tt-arrows">
      <button className="tt-circle" aria-label={'Previous ' + label} onClick={() => move(-1)}>
        <ArrowLeft size={20} />
      </button>
      <button className="tt-circle" aria-label={'Next ' + label} onClick={() => move(1)}>
        <ArrowRight size={20} />
      </button>
    </div>
  );
}

export function useSwipe(move: (amount: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart(e: React.TouchEvent) {
      const finger = e.touches[0];
      start.current = e.touches.length === 1 ? { x: finger.clientX, y: finger.clientY } : null;
    },
    onTouchEnd(e: React.TouchEvent) {
      if (!start.current) return;
      const dx = e.changedTouches[0].clientX - start.current.x;
      const dy = e.changedTouches[0].clientY - start.current.y;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1);
      start.current = null;
    },
  };
}
