import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  Calculator,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Clock,
  DollarSign,
  ShieldCheck,
  Cpu,
  Send,
  Copy,
  Check,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ProjectEstimatorSectionProps {
  initialService?: string;
  onServiceChange?: (service: string) => void;
  initialStack?: string;
  onLockEstimate: (estimateSummary: {
    serviceType: string;
    stack: string;
    features: string[];
    urgency: string;
    budgetRange: string;
    timeline: string;
  }) => void;
}

export const ProjectEstimatorSection: React.FC<ProjectEstimatorSectionProps> = ({
  initialService = 'SaaS Platform & Multi-Tenant App',
  onServiceChange,
  initialStack = '.NET Core 9 + React 19 (Enterprise)',
  onLockEstimate,
}) => {
  const [localService, setLocalService] = useState(initialService);
  const selectedService = onServiceChange ? initialService : localService;
  const setSelectedService = onServiceChange ?? setLocalService;
  const isMobileApp = selectedService === 'Mobile App (iOS & Android)';
  const [webStack, setWebStack] = useState(initialStack);
  const [appStack, setAppStack] = useState('React Native');
  const selectedStack = isMobileApp ? appStack : webStack;
  const setSelectedStack = isMobileApp ? setAppStack : setWebStack;
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'User Authentication & Roles (JWT/RBAC)',
    'Admin Analytics Dashboard',
    'Cloud Azure / Docker Deployment',
  ]);
  const [urgency, setUrgency] = useState<'standard' | 'accelerated' | 'enterprise'>('standard');
  const [copied, setCopied] = useState(false);

  // Mobile baseline follows the price and timeline on the mobile service page.
  const services = [
    { title: 'SaaS Platform & Multi-Tenant App', basePrice: 4200, baseWeeks: 6 },
    { title: 'Custom Enterprise Software (.NET)', basePrice: 4800, baseWeeks: 7 },
    { title: 'Full Stack Web Application', basePrice: 3400, baseWeeks: 5 },
    { title: 'Corporate Website & Landing Page', basePrice: 1800, baseWeeks: 2 },
    { title: 'E-Commerce Store & Checkout', basePrice: 3200, baseWeeks: 4 },
    { title: 'UI/UX Design & Figma Prototype', basePrice: 1500, baseWeeks: 2 },
    { title: 'AI Automation & Intelligent Pipeline', basePrice: 2800, baseWeeks: 3 },
    { title: 'Mobile App (iOS & Android)', basePrice: 5000, baseWeeks: 6 },
  ];

  // Tech Stacks
  const stacks = isMobileApp ? [
    { name: 'React Native', badge: 'iOS + Android', modifier: 1 },
    { name: 'Flutter', badge: 'iOS + Android', modifier: 1 },
  ] : [
    { name: '.NET Core 9 + React 19 (Enterprise)', badge: 'Recommended', modifier: 1.0 },
    { name: 'React + Next.js Full Stack', badge: 'High Velocity', modifier: 0.95 },
    { name: 'Node.js Express + React 19', badge: 'Popular', modifier: 0.95 },
    { name: 'Python FastAPI + AI + React', badge: 'AI Native', modifier: 1.05 },
    { name: 'PHP / Laravel + Vue or React', badge: 'Rapid CMS', modifier: 0.9 },
  ];

  // Feature Options
  const featureOptions = [
    { name: 'User Authentication & Roles (JWT/RBAC)', cost: 600, hours: 24 },
    { name: 'Stripe Subscriptions & Payment Gateway', cost: 850, hours: 32 },
    { name: 'Gemini AI Automation & Smart Agent', cost: 1100, hours: 40 },
    { name: 'Real-time SignalR / WebSockets Sync', cost: 750, hours: 28 },
    { name: 'Admin Analytics Dashboard', cost: 900, hours: 35 },
    { name: 'Cloud Azure / Docker Deployment', cost: 650, hours: 20 },
    { name: 'Mobile PWA Responsive Optimization', cost: 500, hours: 18 },
    { name: 'Advanced SEO & Schema.org Rich Data', cost: 450, hours: 16 },
  ];

  // Calculation
  const calculation = useMemo(() => {
    const currentService = services.find((s) => s.title === selectedService) || services[0];
    const currentStack = stacks.find((s) => s.name === selectedStack) || stacks[0];

    let featuresTotal = 0;
    let featuresHours = 0;
    selectedFeatures.forEach((fName) => {
      const feat = featureOptions.find((fo) => fo.name === fName);
      if (feat) {
        featuresTotal += feat.cost;
        featuresHours += feat.hours;
      }
    });

    let urgencyMultiplier = 1.0;
    let weeksMultiplier = 1.0;

    if (urgency === 'accelerated') {
      urgencyMultiplier = 1.25;
      weeksMultiplier = 0.65;
    } else if (urgency === 'enterprise') {
      urgencyMultiplier = 1.4;
      weeksMultiplier = 1.5;
    }

    const rawTotal = (currentService.basePrice + featuresTotal) * currentStack.modifier * urgencyMultiplier;
    const minBudget = Math.max(isMobileApp ? currentService.basePrice : 0, Math.round(rawTotal * 0.92 / 50) * 50);
    const maxBudget = Math.round(rawTotal * 1.15 / 50) * 50;

    const baseWeeks = Math.max(2, Math.round(currentService.baseWeeks * weeksMultiplier));
    const maxWeeks = baseWeeks + (urgency === 'enterprise' || isMobileApp ? 4 : 2);
    const totalHours = Math.round((currentService.baseWeeks * 25 + featuresHours) * (urgency === 'enterprise' ? 1.3 : 1.0));

    return {
      minBudget,
      maxBudget,
      timeline: `${baseWeeks} - ${maxWeeks} Weeks`,
      estimatedHours: `${totalHours - 20} - ${totalHours + 30} hrs`,
      budgetRangeStr: `$${minBudget.toLocaleString('en-US')} - $${maxBudget.toLocaleString('en-US')} USD`,
    };
  }, [selectedService, selectedStack, selectedFeatures, urgency]);

  const handleLockEstimate = () => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
    });

    onLockEstimate({
      serviceType: selectedService,
      stack: selectedStack,
      features: selectedFeatures,
      urgency,
      budgetRange: calculation.budgetRangeStr,
      timeline: calculation.timeline,
    });
  };

  const copyEstimateSummary = () => {
    const text = `Ttech SOLUTIONS Project Estimate:
Service: ${selectedService}
Preferred Stack: ${selectedStack}
Add-on Features: ${selectedFeatures.join(', ')}
Urgency: ${urgency}
Estimated Budget: ${calculation.budgetRangeStr}
Estimated Timeline: ${calculation.timeline}
Guaranteed: Clean Code, 100% On-Time Delivery, 24/7 Support`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <motion.section
      id="estimator"
      className="py-24 relative bg-(--bg-page) border-t border-(--border-color)"
      initial={{ opacity: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-(--accent-tint) border border-[#2563EB]/30 text-(color:--text-link) text-xs font-semibold mb-3">
            <Calculator className="w-3.5 h-3.5 text-(color:--text-link)" />
            <span>Transparent Pricing &amp; Timeline Calculator</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-(color:--text-heading) tracking-tight font-display mb-4">
            Interactive Project Cost &amp;{' '}
            <span className="bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] bg-clip-text text-transparent">
              Timeline Estimator
            </span>
          </h2>
          <p className="text-(color:--text-body) text-base sm:text-lg">
            Choose a project, features and delivery schedule to see an estimated price and timeline.
          </p>
        </div>

        <button className="tt-quote-preview" onClick={() => {
          document.getElementById('estimator-step-5')?.scrollIntoView({
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
          });
        }}>
          <span aria-live="polite">{calculation.budgetRangeStr}</span>
          <span>See details <ArrowRight size={15}/></span>
        </button>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls (Left 7 Cols) */}
          <div className="lg:col-span-7 space-y-8 bg-(--bg-surface) p-6 sm:p-8 rounded-3xl border border-(--border-color) shadow-sm">
            {/* Step 1: Select Service */}
            <div id="estimator-step-1" className="scroll-mt-28">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-bold text-(color:--text-heading) flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#2563EB]/10 text-(color:--text-link) text-xs flex items-center justify-center font-mono font-bold">
                    1
                  </span>
                  <span>What do you want to build?</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {services.map((srv) => (
                  <button
                    key={srv.title} aria-pressed={selectedService === srv.title}
                    type="button"
                    onClick={() => setSelectedService(srv.title)}
                    className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer ${
                      selectedService === srv.title
                        ? 'bg-(--accent-tint) border-[#2563EB] text-(color:--text-heading) shadow-sm'
                        : 'bg-(--bg-surface) border-(--border-color) text-(color:--text-body) hover:border-[#60A5FA]'
                    }`}
                  >
                    <div className="text-xs font-bold">{srv.title}</div>
                    <div className="text-[11px] text-(color:--text-muted) mt-1">From {srv.baseWeeks} weeks base</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Select Stack */}
            <div id="estimator-step-2" className="scroll-mt-28 pt-4 border-t border-(--border-color)">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-bold text-(color:--text-heading) flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#2563EB]/10 text-(color:--text-link) text-xs flex items-center justify-center font-mono font-bold">
                    2
                  </span>
                  <span>Choose your technology</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {stacks.map((stk) => (
                  <button
                    key={stk.name} aria-pressed={selectedStack===stk.name}
                    type="button"
                    onClick={() => setSelectedStack(stk.name)}
                    className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer ${
                      selectedStack === stk.name
                        ? 'bg-(--accent-tint) border-[#2563EB] text-(color:--text-heading) shadow-sm'
                        : 'bg-(--bg-surface) border-(--border-color) text-(color:--text-body) hover:border-[#60A5FA]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-bold">{stk.name}</div>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#2563EB]/10 text-(color:--text-link) font-mono">
                        {stk.badge}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Feature Add-ons */}
            <div id="estimator-step-3" className="scroll-mt-28 pt-4 border-t border-(--border-color)">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-bold text-(color:--text-heading) flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#2563EB]/10 text-(color:--text-link) text-xs flex items-center justify-center font-mono font-bold">
                    3
                  </span>
                  <span>Choose features ({selectedFeatures.length} selected)</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {featureOptions.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.name);
                  return (
                    <button
                      key={feat.name} aria-pressed={isChecked}
                      type="button"
                      onClick={() => {
                        setSelectedFeatures((prev) =>
                          isChecked
                            ? prev.filter((f) => f !== feat.name)
                            : [...prev, feat.name]
                        );
                      }}
                      className={`p-3 rounded-2xl text-left border transition-all cursor-pointer flex items-center justify-between ${
                        isChecked
                          ? 'bg-(--accent-tint) border-[#2563EB] text-(color:--text-heading)'
                          : 'bg-(--bg-surface) border-(--border-color) text-(color:--text-body) hover:border-[#60A5FA]'
                      }`}
                    >
                      <div className="text-xs font-medium pr-2">{feat.name}</div>
                      <div className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                        isChecked ? 'bg-[#2563EB] text-white' : 'border border-[#CBD5E1]'
                      }`}>
                        {isChecked && <Check className="w-3 h-3" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Urgency */}
            <div id="estimator-step-4" className="scroll-mt-28 pt-4 border-t border-(--border-color)">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-bold text-(color:--text-heading) flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#2563EB]/10 text-(color:--text-link) text-xs flex items-center justify-center font-mono font-bold">
                    4
                  </span>
                  <span>Choose a delivery schedule</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'standard', title: 'Standard Sprint', desc: 'Standard Agile Pace' },
                  { id: 'accelerated', title: 'Accelerated Fast-Track', desc: 'Dedicated Sprint Pod' },
                  { id: 'enterprise', title: 'Enterprise SLA', desc: 'Extensive QA & Redundancy' },
                ].map((item) => (
                  <button
                    key={item.id} aria-pressed={urgency===item.id}
                    type="button"
                    onClick={() => setUrgency(item.id as any)}
                    className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                      urgency === item.id
                        ? 'bg-(--accent-tint) border-[#2563EB] text-(color:--text-heading) shadow-sm'
                        : 'bg-(--bg-surface) border-(--border-color) text-(color:--text-body) hover:border-[#60A5FA]'
                    }`}
                  >
                    <div className="text-xs font-bold">{item.title}</div>
                    <div className="text-[10px] text-(color:--text-muted) mt-0.5">{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Real-time Calculation Summary Card (Right 5 Cols) */}
          <div id="estimator-step-5" className="lg:col-span-5 sticky top-24 space-y-6 scroll-mt-28">
            <div className="rounded-3xl p-6 sm:p-8 bg-(--bg-surface) border border-(--border-color) shadow-[0_10px_30px_rgba(37,99,235,0.08)]">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-(--border-color)">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#2563EB] animate-pulse" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-(color:--text-link)">
                    Live Calculation
                  </span>
                </div>
                <button
                  onClick={copyEstimateSummary}
                  className="flex items-center gap-1.5 text-xs text-(color:--text-muted) hover:text-(color:--text-heading) transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
                </button>
              </div>

              {/* Budget Display */}
              <div className="mb-6">
                <div className="text-xs text-(color:--text-muted) font-medium mb-1">
                  Estimated Investment Range
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-(color:--text-heading) font-display tracking-tight">
                  {calculation.budgetRangeStr}
                </div>
                <div className="text-[11px] text-(color:--text-muted) mt-1">
                  *Includes architecture design, clean code development &amp; 30-day post-launch warranty.
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6 p-4 rounded-2xl bg-(--bg-page) border border-(--border-color)">
                <div>
                  <div className="text-[11px] text-(color:--text-muted) flex items-center gap-1">
                    <Clock className="w-3 h-3 text-(color:--text-link)" />
                    <span>Estimated Timeline</span>
                  </div>
                  <div className="text-base font-bold text-(color:--text-heading) mt-0.5">
                    {calculation.timeline}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] text-(color:--text-muted) flex items-center gap-1">
                    <Cpu className="w-3 h-3 text-(color:--text-link)" />
                    <span>Sprint Dev Hours</span>
                  </div>
                  <div className="text-base font-bold text-(color:--text-heading) mt-0.5">
                    {calculation.estimatedHours}
                  </div>
                </div>
              </div>

              {/* Specs Breakdown */}
              <div className="space-y-2 mb-8 text-xs text-(color:--text-body)">
                <div className="flex justify-between py-1 border-b border-(--border-color)/60">
                  <span className="text-(color:--text-muted)">Target Category:</span>
                  <span className="font-semibold text-(color:--text-heading) truncate max-w-[200px]">{selectedService}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-(--border-color)/60">
                  <span className="text-(color:--text-muted)">Tech Architecture:</span>
                  <span className="font-semibold text-(color:--text-heading) truncate max-w-[200px]">{selectedStack}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-(--border-color)/60">
                  <span className="text-(color:--text-muted)">Features Selected:</span>
                  <span className="font-semibold text-(color:--text-link)">{selectedFeatures.length} modules</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-(color:--text-muted)">After launch</span>
                  <span className="text-emerald-600 font-semibold">30 days of bug fixes</span>
                </div>
              </div>

              {/* Lock & Consult CTA */}
              <button
                onClick={handleLockEstimate}
                className="w-full py-4 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-extrabold text-sm shadow-[0_8px_20px_rgba(37,99,235,0.3)] hover:shadow-[0_10px_25px_rgba(37,99,235,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>Continue with this estimate</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

