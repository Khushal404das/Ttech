import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Send,
  CheckCircle2,
  Sparkles,
  Phone,
  Mail,
  MessageSquare,
  Clock,
  ShieldCheck,
  Check,
  AlertCircle,
  Loader2,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import { copyInquiry } from '../lib/inquiryCopy';
import confetti from 'canvas-confetti';
import type { ProjectInquiry } from '../types';
import { SocialLinks } from './SocialLinks';
import { BookCallButton } from './BookCallButton';

interface InquirySectionProps {
  initialService?: string;
  initialStack?: string;
  initialBudget?: string;
  initialTimeline?: string;
  initialDescription?: string;
}

export const InquirySection: React.FC<InquirySectionProps> = ({
  initialService = 'SaaS Platform & Web App',
  initialStack = '.NET Core 9 + React 19 (Enterprise)',
  initialBudget = '$4,500 - $8,000 USD',
  initialTimeline = '6 - 8 Weeks',
  initialDescription = '',
}) => {
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState(initialService);
  const [preferredTech, setPreferredTech] = useState(initialStack);
  const [budgetRange, setBudgetRange] = useState(initialBudget);
  const [timeline, setTimeline] = useState(initialTimeline);
  const [projectDescription, setProjectDescription] = useState(initialDescription);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ clientName?: string; email?: string; phone?: string }>({});
  const [showContactOptions, setShowContactOptions] = useState(false);
  const [submittedData, setSubmittedData] = useState<ProjectInquiry | null>(null);

  useEffect(() => {
    if (initialService) setServiceType(initialService);
  }, [initialService]);

  useEffect(() => {
    if (initialStack) setPreferredTech(initialStack);
  }, [initialStack]);

  useEffect(() => {
    if (initialBudget) setBudgetRange(initialBudget);
  }, [initialBudget]);

  useEffect(() => {
    if (initialTimeline) setTimeline(initialTimeline);
  }, [initialTimeline]);

  useEffect(() => {
    if (initialDescription) setProjectDescription(initialDescription);
  }, [initialDescription]);

  useEffect(() => {
    if (submittedId) document.querySelector('.tt-inquiry-column')?.scrollIntoView({ block: 'start' });
  }, [submittedId]);

  const sanitizeInput = (text: string): string => {
    return text.replace(/[<>]/g, '').trim();
  };

  const validateForm = (): boolean => {
    const errors: { clientName?: string; email?: string; phone?: string } = {};
    const cleanName = sanitizeInput(clientName);
    const cleanEmail = sanitizeInput(email);
    const cleanPhone = sanitizeInput(phone);

    if (!cleanName || cleanName.length < 2) {
      errors.clientName = 'Please enter your full name (at least 2 characters).';
    } else if (cleanName.length > 100) {
      errors.clientName = 'Name must not exceed 100 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail) {
      errors.email = 'Please provide your business email address.';
    } else if (!emailRegex.test(cleanEmail)) {
      errors.email = 'Please enter a valid email address (e.g. name@company.com).';
    } else if (cleanEmail.length > 150) {
      errors.email = 'Email address is too long.';
    }

    if (cleanPhone) {
      const phoneRegex = /^[\d\s+\-()]{7,25}$/;
      if (!phoneRegex.test(cleanPhone)) {
        errors.phone = 'Please enter a valid phone or WhatsApp number.';
      }
    }

    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setErrorMsg('Please correct the highlighted fields before submitting.');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Bot honeypot protection: if filled, reject silently
    if (honeypot) {
      setSubmittedId(`ttech-${Date.now().toString().slice(-6)}`);
      setShowContactOptions(true);
      return;
    }

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);

    const cleanName = sanitizeInput(clientName);
    const cleanEmail = sanitizeInput(email);
    const cleanPhone = sanitizeInput(phone) || 'Not specified';
    const cleanDescription = sanitizeInput(projectDescription).slice(0, 2000) || 'General inquiry from website';

    const inquiryPayload: ProjectInquiry = {
      clientName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      serviceType,
      budgetRange: sanitizeInput(budgetRange),
      timeline: sanitizeInput(timeline),
      preferredTech,
      projectDescription: cleanDescription,
      status: 'new',
    };



    try {
      // 1. Send to server backend endpoint
      const serverRes = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...inquiryPayload,
          website_hp: honeypot,
          source: 'Contact page form',
        }),
      }).catch(() => null);

      // Only show success when the server confirms it received the inquiry
      if (!serverRes) {
        throw new Error('Could not reach our server. Please check your connection, or contact us on WhatsApp or email below.');
      }
      if (!serverRes.ok) {
        const errorData = await serverRes.json().catch(() => ({}));
        throw new Error((errorData as any).error || 'Server rejected the submission.');
      }

      const result = await serverRes.json();
      if (!result.success || !result.id) throw new Error('Could not confirm your inquiry. Please contact us by email or WhatsApp.');

      void copyInquiry(inquiryPayload);

      // Trigger Confetti
      try {
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore
      }

      setSubmittedId(result.id);
      setSubmittedData(inquiryPayload);
      setShowContactOptions(true);
    } catch (err: any) {
      console.error('Submission failed:', err);
      setErrorMsg(err.message || 'Unable to submit inquiry. Please use WhatsApp or email directly below.');
    } finally {
      setSubmitting(false);
    }
  };

  const generateWhatsAppMessage = () => {
    if (!submittedData) return '';
    
    const message = `🎯 *New Project Consultation Request*
━━━━━━━━━━━━━━━━━━━━
📋 *Reference ID:* #${submittedId}

👤 *Client Information:*
• Name: ${submittedData.clientName}
• Email: ${submittedData.email}
• Phone: ${submittedData.phone}

💼 *Project Details:*
• Service Type: ${submittedData.serviceType}
• Tech Stack: ${submittedData.preferredTech}
• Budget Range: ${submittedData.budgetRange}
• Timeline: ${submittedData.timeline}

📝 *Project Description:*
${submittedData.projectDescription}

━━━━━━━━━━━━━━━━━━━━
Looking forward to discussing this project!`;
    
    return encodeURIComponent(message);
  };

  const generateEmailBody = () => {
    if (!submittedData) return '';
    
    const body = `New Project Consultation Request - Reference ID: #${submittedId}

CLIENT INFORMATION:
----------------------------------------
Name: ${submittedData.clientName}
Email: ${submittedData.email}
Phone: ${submittedData.phone}

PROJECT DETAILS:
----------------------------------------
Service Type: ${submittedData.serviceType}
Preferred Tech Stack: ${submittedData.preferredTech}
Budget Range: ${submittedData.budgetRange}
Target Timeline: ${submittedData.timeline}

PROJECT DESCRIPTION:
----------------------------------------
${submittedData.projectDescription}

----------------------------------------

This inquiry was submitted via the Ttech SOLUTIONS website consultation form.
Please review and respond within 24 hours as per SLA.

Best regards,
Ttech SOLUTIONS Website Inquiry System`;
    
    return encodeURIComponent(body);
  };

  const handleWhatsAppSend = () => {
    const message = generateWhatsAppMessage();
    const whatsappUrl = `https://wa.me/923489763998?text=${message}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleEmailSend = () => {
    if (!submittedData) return;
    
    const subject = encodeURIComponent(`New Project Consultation Request - ${submittedData.serviceType}`);
    const body = generateEmailBody();
    const mailtoUrl = `mailto:teatech.solutionz@gmail.com?subject=${subject}&body=${body}`;
    
    // Try window.open first (works better on most systems)
    const emailWindow = window.open(mailtoUrl, '_self');
    
    // Fallback to window.location if window.open didn't work
    if (!emailWindow) {
      window.location.href = mailtoUrl;
    }
  };

  const handleResetForm = () => {
    setSubmittedId(null);
    setSubmittedData(null);
    setShowContactOptions(false);
    setClientName('');
    setEmail('');
    setPhone('');
    setProjectDescription('');
  };

  return (
    <motion.section
      id="contact"
      className="py-24 relative bg-(--bg-page) border-t border-(--border-color)"
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Agency Pitch & Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-(--accent-tint) border border-[#2563EB]/30 text-(color:--text-link) text-xs font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5 text-(color:--text-link)" />
                <span>Let&apos;s Build Together</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-(color:--text-heading) tracking-tight font-display mb-4">
                Tell us about{' '}
                <span className="bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] bg-clip-text text-transparent">
                  your project.
                </span>
              </h1>
              <p className="text-(color:--text-body) text-sm sm:text-base leading-relaxed">
                Share your goals, timeline and budget. We’ll review the details and reply within 24 hours with the next steps.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3">
              {/* Book a call — the quickest way to start */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-[#1D4ED8] to-[#0B1528] text-white shadow-[0_16px_32px_rgba(37,99,235,0.25)]">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">Fastest way to start</div>
                <div className="mt-1 font-display text-lg font-bold text-white">Prefer to talk it through?</div>
                <p className="mt-1 text-sm text-[#D8DEE9]">
                  Book a free 30-minute call — honest advice, a recommended approach and a ballpark budget.
                </p>
                <BookCallButton variant="dark" className="mt-4 w-full !py-3" />
              </div>

              <a
                href="tel:+923489763998"
                className="p-4 rounded-2xl bg-(--bg-surface) border border-(--border-color) hover:border-[#2563EB]/50 transition-all flex items-center gap-4 group cursor-pointer shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-(--accent-tint) border border-[#2563EB]/30 flex items-center justify-center text-(color:--text-link) group-hover:scale-105 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-(color:--text-muted)">Direct Phone Line</div>
                  <div className="text-sm font-bold text-(color:--text-heading) group-hover:text-(color:--text-link) transition-colors font-mono">
                    +92 348 9763998
                  </div>
                  <div className="text-[11px] text-(color:--text-link)">Call directly for immediate project consultation</div>
                </div>
              </a>

              <a
                href="https://wa.me/923489763998?text=Hello%20Ttech%20SOLUTIONS,%20I%20would%20like%20to%20discuss%20a%20project"
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl bg-(--bg-surface) border border-(--border-color) hover:border-emerald-500/50 transition-all flex items-center gap-4 group cursor-pointer shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-950/50 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-(color:--text-muted)">Direct WhatsApp Inquiry</div>
                  <div className="text-sm font-bold text-(color:--text-heading) group-hover:text-emerald-700 transition-colors font-mono">
                    +92 348 9763998
                  </div>
                  <div className="text-[11px] text-emerald-600">Chat with Engineering Lead · Typical reply: &lt; 15 mins</div>
                </div>
              </a>

              <a
                href="mailto:teatech.solutionz@gmail.com?subject=New%20Project%20Inquiry%20-%20Ttech%20SOLUTIONS"
                className="p-4 rounded-2xl bg-(--bg-surface) border border-(--border-color) hover:border-[#2563EB]/50 transition-all flex items-center gap-4 group cursor-pointer shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-(--accent-tint) border border-[#2563EB]/30 flex items-center justify-center text-(color:--text-link) group-hover:scale-105 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-(color:--text-muted)">Email Proposals &amp; RFPs</div>
                  <div className="text-sm font-bold text-(color:--text-heading) group-hover:text-(color:--text-link) transition-colors">
                    teatech.solutionz@gmail.com
                  </div>
                  <div className="text-[11px] text-(color:--text-link)">Formal NDA signed prior to code review</div>
                </div>
              </a>

              {/* Social profiles */}
              <div className="p-4 rounded-2xl bg-(--bg-surface) border border-(--border-color) shadow-sm">
                <div className="text-xs text-(color:--text-muted)">Follow Us</div>
                <div className="text-sm font-bold text-(color:--text-heading) mb-3">See our latest work &amp; updates</div>
                <SocialLinks variant="light" />
              </div>
            </div>

            {/* Guarantees */}
            <div className="p-4 rounded-2xl bg-(--bg-surface)/60 border border-(--border-color) space-y-2 text-xs text-(color:--text-body)">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-(color:--text-link)" />
                <span>Strict Non-Disclosure Agreement (NDA) Protected</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-(color:--text-link)" />
                <span>Direct Access to Senior .NET &amp; React Architects</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>No Commitment Initial Consultation</span>
              </div>
            </div>
          </div>

          {/* Right Column: Form or Success Confirmation */}
          <div className="lg:col-span-7 tt-inquiry-column">
            {submittedId && showContactOptions ? (
              <div className="rounded-3xl p-8 sm:p-10 bg-(--bg-page) border border-(--border-color) shadow-2xl text-center animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-[#3B82F6]/20 border-2 border-cyan-400 text-(color:--text-link) flex items-center justify-center mx-auto mb-6">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>

                <span className="text-xs font-mono font-bold text-(color:--text-link) uppercase tracking-widest">
                  Consultation Request Received
                </span>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-(color:--text-heading) font-display mt-2 mb-3">
                  Thank You, {clientName}!
                </h3>

                <p className="text-(color:--text-body) text-sm max-w-md mx-auto leading-relaxed mb-6">
                  Your project requirements for <strong className="text-(color:--text-heading)">{serviceType}</strong> have been logged under reference ID:
                </p>

                <div className="inline-block px-4 py-2 rounded-xl bg-(--bg-surface) border border-[#2563EB]/30 font-mono text-(color:--text-link) font-bold text-sm mb-6">
                  #{submittedId}
                </div>

                <div className="p-4 rounded-2xl bg-(--bg-surface)/70 border border-(--border-color) text-xs text-(color:--text-body) max-w-md mx-auto text-left space-y-1.5 mb-8">
                  <div><strong>Preferred Tech:</strong> {preferredTech}</div>
                  <div><strong>Estimated Budget:</strong> {budgetRange}</div>
                  <div><strong>Target Timeline:</strong> {timeline}</div>
                  <div><strong>Contact Email:</strong> {email}</div>
                </div>

                {/* Contact Method Selection */}
                <div className="mb-8">
                  <h4 className="text-base font-bold text-(color:--text-heading) mb-4">
                    Choose Your Preferred Contact Method:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
                    {/* WhatsApp Option */}
                    <button
                      onClick={handleWhatsAppSend}
                      className="group p-6 rounded-2xl bg-(--bg-surface) border-2 border-(--border-color) hover:border-emerald-500/50 hover:bg-emerald-50/50 transition-all cursor-pointer text-left"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-xl bg-emerald-950/50 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                          <MessageSquare className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-(color:--text-heading) group-hover:text-emerald-600 transition-colors">
                            Send via WhatsApp
                          </div>
                          <div className="text-[10px] text-(color:--text-muted) font-mono">
                            +92 348 9763998
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-(color:--text-body) leading-relaxed mb-2">
                        Instant messaging with our engineering team. Typical response time under 15 minutes.
                      </p>
                      <div className="flex items-center gap-1 text-emerald-600 text-xs font-semibold">
                        <span>Open WhatsApp</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>

                    {/* Email Option */}
                    <button
                      onClick={handleEmailSend}
                      className="group p-6 rounded-2xl bg-(--bg-surface) border-2 border-(--border-color) hover:border-[#2563EB]/50 hover:bg-(--accent-tint)/50 transition-all cursor-pointer text-left"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-xl bg-(--accent-tint) border border-[#2563EB]/30 flex items-center justify-center text-(color:--text-link) group-hover:scale-110 transition-transform">
                          <Mail className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-(color:--text-heading) group-hover:text-(color:--text-link) transition-colors">
                            Send via Email
                          </div>
                          <div className="text-[10px] text-(color:--text-muted) break-all">
                            teatech.solutionz@gmail.com
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-(color:--text-body) leading-relaxed mb-2">
                        Formal inquiry with detailed documentation. Response within 24 hours as per SLA.
                      </p>
                      <div className="flex items-center gap-1 text-(color:--text-link) text-xs font-semibold">
                        <span>Open Email</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  </div>
                </div>

                <div className="pt-4 border-t border-(--border-color)">
                  <button
                    onClick={handleResetForm}
                    className="px-5 py-2.5 rounded-xl bg-(--bg-tint) hover:bg-(--accent-tint) text-(color:--text-body) hover:text-(color:--text-heading) text-xs font-semibold cursor-pointer transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl p-6 sm:p-8 bg-(--bg-surface) border border-(--border-color)  shadow-2xl space-y-5"
              >
                <div className="flex items-center justify-between pb-3 border-b border-(--border-color)">
                  <h3 className="text-xl font-bold text-(color:--text-heading) font-display">
                    Project inquiry
                  </h3>
                  <span className="text-[11px] font-mono text-[#1E40AF] bg-(--accent-tint) px-2 py-0.5 rounded border border-(--border-color)">
                    Reply within 24 hours
                  </span>
                </div>

                {errorMsg && (
                  <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Honeypot Spam Protection Field - Hidden from Real Users */}
                <div className="hidden" aria-hidden="true" style={{ display: 'none' }}>
                  <label htmlFor="inquiry_hp_website">Website URL (Leave blank)</label>
                  <input
                    id="inquiry_hp_website"
                    type="text"
                    name="website_hp"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inquiry-name" className="block text-xs font-semibold text-(color:--text-body) mb-1.5">
                      Your Full Name *
                    </label>
                    <input id="inquiry-name"
                      type="text"
                      required
                      value={clientName}
                      maxLength={100}
                      onChange={(e) => {
                        setClientName(e.target.value);
                        if (fieldErrors.clientName) setFieldErrors((prev) => ({ ...prev, clientName: undefined }));
                      }}
                      placeholder="e.g. Johnathan Miller"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-(--bg-surface) border ${
                        fieldErrors.clientName ? 'border-red-400 focus:border-red-500' : 'border-(--border-color) focus:border-[#2563EB]'
                      } text-xs text-(color:--text-heading) placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#2563EB]/30`}
                    />
                    {fieldErrors.clientName && (
                      <p className="text-[11px] text-red-600 mt-1">{fieldErrors.clientName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="inquiry-email" className="block text-xs font-semibold text-(color:--text-body) mb-1.5">
                      Business Email Address *
                    </label>
                    <input id="inquiry-email"
                      type="email"
                      required
                      value={email}
                      maxLength={150}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="john@company.com"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-(--bg-surface) border ${
                        fieldErrors.email ? 'border-red-400 focus:border-red-500' : 'border-(--border-color) focus:border-[#2563EB]'
                      } text-xs text-(color:--text-heading) placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#2563EB]/30`}
                    />
                    {fieldErrors.email && (
                      <p className="text-[11px] text-red-600 mt-1">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inquiry-phone" className="block text-xs font-semibold text-(color:--text-body) mb-1.5">
                      WhatsApp / Phone (Optional)
                    </label>
                    <input id="inquiry-phone"
                      type="tel"
                      value={phone}
                      maxLength={25}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (fieldErrors.phone) setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+92 348 9763998"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-(--bg-surface) border ${
                        fieldErrors.phone ? 'border-red-400 focus:border-red-500' : 'border-(--border-color) focus:border-[#2563EB]'
                      } text-xs text-(color:--text-heading) placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#2563EB]/30`}
                    />
                    {fieldErrors.phone && (
                      <p className="text-[11px] text-red-600 mt-1">{fieldErrors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="inquiry-category" className="block text-xs font-semibold text-(color:--text-body) mb-1.5">
                      Primary Service Focus
                    </label>
                    <select id="inquiry-category"
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-(--bg-surface) border border-(--border-color) text-xs text-(color:--text-heading) focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/30"
                    >
                      {initialService && !['SaaS Platform & Web App', 'Custom Enterprise Software (.NET)', 'Full-Stack Web Application', 'Mobile App (iOS & Android)', 'Corporate Website', 'E-Commerce Solution', 'UI/UX Design System', 'AI Automation Workflow'].includes(initialService) && (
                        <option value={initialService}>{initialService}</option>
                      )}
                      <option value="SaaS Platform & Web App">SaaS Platform &amp; Web App</option>
                      <option value="Custom Enterprise Software (.NET)">Custom Enterprise Software (.NET)</option>
                      <option value="Full-Stack Web Application">Full-Stack Web Application</option>
                      <option value="Mobile App (iOS & Android)">Mobile app (iOS &amp; Android)</option>
                      <option value="Corporate Website">Corporate Website &amp; Portal</option>
                      <option value="E-Commerce Solution">E-Commerce Solution</option>
                      <option value="UI/UX Design System">UI/UX Design &amp; Figma</option>
                      <option value="AI Automation Workflow">AI Automation &amp; Agents</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="inquiry-stack" className="block text-xs font-semibold text-(color:--text-body) mb-1.5">
                      Preferred Stack
                    </label>
                    <select id="inquiry-stack"
                      value={preferredTech}
                      onChange={(e) => setPreferredTech(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-(--bg-surface) border border-(--border-color) text-xs text-(color:--text-heading) focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/30 font-mono"
                    >
                      {initialStack && !['.NET Core 9 + React 19 (Enterprise)', 'React + Next.js Full Stack', 'Node.js Express + React 19', 'Python FastAPI + AI + React', 'PHP / Laravel + Vue'].includes(initialStack) && (
                        <option value={initialStack}>{initialStack}</option>
                      )}
                      <option value=".NET Core 9 + React 19 (Enterprise)">.NET Core + React (Enterprise)</option>
                      <option value="React + Next.js Full Stack">React + Next.js Full Stack</option>
                      <option value="Node.js Express + React 19">Node.js Express + React 19</option>
                      <option value="Python FastAPI + AI + React">Python FastAPI + AI + React</option>
                      <option value="PHP / Laravel + Vue">PHP / Laravel + Vue/React</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="inquiry-budget" className="block text-xs font-semibold text-(color:--text-body) mb-1.5">
                      Estimated Budget
                    </label>
                    <input id="inquiry-budget"
                      type="text"
                      value={budgetRange}
                      maxLength={50}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      placeholder="$4,500 - $8,000 USD"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-(--bg-surface) border border-(--border-color) text-xs text-(color:--text-heading) focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/30"
                    />
                  </div>

                  <div>
                    <label htmlFor="inquiry-timeline" className="block text-xs font-semibold text-(color:--text-body) mb-1.5">
                      Target Timeline
                    </label>
                    <input id="inquiry-timeline"
                      type="text"
                      value={timeline}
                      maxLength={50}
                      onChange={(e) => setTimeline(e.target.value)}
                      placeholder="6 - 8 Weeks"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-(--bg-surface) border border-(--border-color) text-xs text-(color:--text-heading) focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/30"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiry-description" className="block text-xs font-semibold text-(color:--text-body) mb-1.5">
                    Project details
                  </label>
                  <textarea id="inquiry-description"
                    rows={4}
                    maxLength={2000}
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    placeholder="Tell us about your business goals, target audience, must-have features, or share links to any design mockups/wireframes..."
                    className="w-full p-3.5 rounded-2xl bg-(--bg-surface) border border-(--border-color) text-xs text-(color:--text-heading) placeholder-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/30 transition-colors"
                  />
                  <div className="flex justify-between items-center text-[10px] text-(color:--text-muted) mt-1">
                    <span>Max 2,000 characters</span>
                    <span>{projectDescription.length} / 2000</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#2563EB] via-blue-600 to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white font-extrabold text-sm shadow-xl shadow-[#2563EB]/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span className="text-white">Submitting Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-white" />
                        <span className="text-white">Send inquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
};


