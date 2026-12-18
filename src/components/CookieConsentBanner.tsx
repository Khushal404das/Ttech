import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, X, Check, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const STORAGE_KEY = 'ttech_cookie_consent_status';

export const CookieConsentBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const analytics = import.meta.env.VITE_GA_MEASUREMENT_ID;
      if (!stored && analytics && analytics !== 'G-TODO_ANALYTICS_ID') {
        // Show after a brief delay for optimal page load UX
        const timer = setTimeout(() => setIsVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // ignore
    }
  }, []);

  // Let other fixed widgets (chat button) know the banner is on screen
  useEffect(() => {
    const root = document.documentElement;
    if (isVisible) root.setAttribute('data-cookie-banner', 'open');
    else root.removeAttribute('data-cookie-banner');
    return () => root.removeAttribute('data-cookie-banner');
  }, [isVisible]);

  const handleAccept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'accepted');
    } catch {}
    setIsVisible(false);

    // Initialize analytics if configured
    if (typeof window !== 'undefined' && (window as any).initializeAnalytics) {
      (window as any).initializeAnalytics();
    }
  };

  const handleDecline = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'declined');
    } catch {}
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-50 p-5 rounded-2xl bg-(--bg-surface) border border-(--border-color) shadow-2xl text-(color:--text-body) text-xs leading-relaxed"
          aria-label="Cookie consent banner"
        >
          <div className="flex items-start gap-3.5 mb-3">
            <div className="p-2.5 rounded-xl bg-(--accent-tint) border border-(--border-color) text-(color:--text-link) shrink-0">
              <Cookie className="w-5 h-5 text-(color:--text-link)" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-bold text-(color:--text-heading) font-display mb-1 flex items-center gap-1.5">
                <span>Privacy &amp; Cookie Preferences</span>
              </h3>
              <p>
                We use privacy-friendly cookies to enhance site navigation, measure aggregate performance, and secure our contact channels. Review our{' '}
                <Link to="/privacy" className="text-(color:--text-link) font-semibold hover:underline">
                  Privacy Policy
                </Link>{' '}
                for details.
              </p>
            </div>
            <button
              onClick={handleDecline}
              className="p-1 rounded-lg text-(color:--text-muted) hover:text-(color:--text-heading) hover:bg-(--bg-tint) transition-colors"
              aria-label="Close cookie banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleAccept}
              className="flex-1 py-2 px-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Accept Cookies</span>
            </button>
            <button
              type="button"
              onClick={handleDecline}
              className="py-2 px-3 rounded-xl bg-(--bg-page) hover:bg-(--accent-tint) text-(color:--text-body) font-medium text-xs border border-(--border-color) transition-colors"
            >
              Essential Only
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
