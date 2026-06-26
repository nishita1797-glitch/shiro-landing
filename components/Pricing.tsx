"use client";

import { useEffect, useRef } from "react";
import { PRICING_MATRIX, CURRENCY_CONFIG, ANNUAL_DISCOUNT } from "../lib/pricing";

export default function Pricing() {
  const currencyRef = useRef<"USD" | "INR" | "EUR">("USD");
  const isAnnualRef = useRef<boolean>(false);

  // Price text node refs
  const priceRefs = {
    Starter: useRef<HTMLSpanElement>(null),
    Pro: useRef<HTMLSpanElement>(null),
    Enterprise: useRef<HTMLSpanElement>(null),
  };

  // Currency symbol refs
  const symbolRefs = {
    Starter: useRef<HTMLSpanElement>(null),
    Pro: useRef<HTMLSpanElement>(null),
    Enterprise: useRef<HTMLSpanElement>(null),
  };

  // Cycle text node refs (/mo or /yr)
  const cycleRefs = {
    Starter: useRef<HTMLSpanElement>(null),
    Pro: useRef<HTMLSpanElement>(null),
    Enterprise: useRef<HTMLSpanElement>(null),
  };

  const updatePrices = (currencyKey: "USD" | "INR" | "EUR", isAnnual: boolean) => {
    const config = CURRENCY_CONFIG[currencyKey];
    const multiplier = config.multiplier;
    const symbol = config.symbol;
    const discount = isAnnual ? ANNUAL_DISCOUNT : 1;

    Object.entries(PRICING_MATRIX).forEach(([plan, data]) => {
      const base = data.base_usd;
      const finalPrice = Math.round(base * multiplier * discount);

      const pRef = priceRefs[plan as keyof typeof PRICING_MATRIX];
      const sRef = symbolRefs[plan as keyof typeof PRICING_MATRIX];
      const cRef = cycleRefs[plan as keyof typeof PRICING_MATRIX];

      if (pRef.current) pRef.current.textContent = String(finalPrice);
      if (sRef.current) sRef.current.textContent = symbol;
      if (cRef.current) cRef.current.textContent = isAnnual ? "/yr" : "/mo";
    });
  };

  useEffect(() => {
    // Run on initial mount to set default prices ($19, $49, $99 monthly)
    updatePrices("USD", false);
  }, []);

  const handleCurrencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    currencyRef.current = e.target.value as "USD" | "INR" | "EUR";
    updatePrices(currencyRef.current, isAnnualRef.current);
  };

  const handleBillingToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    isAnnualRef.current = e.target.checked;
    updatePrices(currencyRef.current, isAnnualRef.current);
  };

  return (
    <section id="pricing" className="py-20 px-6 bg-[#172B36] text-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-mono text-xs font-semibold text-[#FFC801] uppercase tracking-widest mb-3">
            Flexible Plans
          </h2>
          <h3 className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Transparent Pricing. Scaling with You.
          </h3>
          <p className="font-sans text-[#D9E8E2]/70 max-w-2xl mx-auto text-base sm:text-lg mb-12">
            Choose a plan that matches your pipeline scale. Upgrade or downgrade anytime.
          </p>

          {/* Pricing Controls (Currency and Billing Cycle) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6" style={{ marginBottom: '32px' }}>
            {/* Billing toggle pill */}
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input
                type="checkbox"
                onChange={handleBillingToggle}
                className="sr-only peer"
                aria-label="Toggle annual billing discount"
              />
              <div className="w-52 h-12 bg-[#114C5A]/40 rounded-full border border-[#D9E8E2]/15 p-1 flex items-center justify-between font-sans text-sm font-medium relative">
                {/* Sliding indicator */}
                <div className="absolute top-1 left-1 bottom-1 w-[100px] bg-[#FFC801] rounded-full transition-transform duration-150 ease-out peer-checked:translate-x-[100px]" />
                <span className="w-1/2 text-center z-10 transition-colors duration-150 text-[#172B36] peer-checked:text-[#D9E8E2]">
                  Monthly
                </span>
                <span className="w-1/2 text-center z-10 transition-colors duration-150 text-[#D9E8E2] peer-checked:text-[#172B36] flex items-center justify-center gap-1">
                  Annual <span className="text-[10px] opacity-75">-20%</span>
                </span>
              </div>
            </label>

            {/* Currency selector dropdown */}
            <div className="relative inline-block w-44">
              <select
                onChange={handleCurrencyChange}
                aria-label="Select pricing currency"
                className="w-full bg-[#114C5A]/40 border border-[#D9E8E2]/15 text-[#D9E8E2] px-4 py-3 pr-10 rounded-full appearance-none font-sans font-medium outline-none focus:border-[#FFC801]/50 cursor-pointer transition-colors duration-150 text-sm"
              >
                <option value="USD">USD ($)</option>
                <option value="INR">INR (₹)</option>
                <option value="EUR">EUR (€)</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                <img
                  src="/svgs/chevron-down.svg"
                  alt="Dropdown indicator chevron icon"
                  width="20"
                  height="20"
                  style={{ display: 'inline-block', verticalAlign: 'middle' }}
                  className="icon-yellow"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid using custom fallback pricing-grid */}
        <div className="pricing-grid max-w-6xl mx-auto" style={{ gap: '24px' }}>
          {/* Starter Plan */}
          <article className="card bg-[#172B36] border border-[#D9E8E2]/10 rounded-2xl flex flex-col justify-between relative group" style={{ padding: '24px' }}>
            <div>
              <h4 className="font-mono text-xl font-bold text-white mb-2">Starter</h4>
              <p className="font-sans text-sm text-[#D9E8E2]/60 mb-6">
                Perfect for developers testing out automated integrations.
              </p>
              <div className="flex items-baseline mb-6 font-mono">
                <span ref={symbolRefs.Starter} className="text-2xl font-semibold text-[#FFC801] mr-1">
                  $
                </span>
                <span ref={priceRefs.Starter} className="text-5xl font-bold text-white tracking-tight">
                  19
                </span>
                <span ref={cycleRefs.Starter} className="text-sm font-sans text-[#D9E8E2]/60 ml-2">
                  /mo
                </span>
              </div>
              <ul className="space-y-4 font-sans text-[#D9E8E2]/85 text-sm border-t border-[#D9E8E2]/10 pt-6">
                <li className="flex items-start gap-3">
                  <img src="/svgs/link.svg" alt="Link icon" width="16" height="16" style={{ display: 'inline-block', verticalAlign: 'middle', marginTop: '3px' }} className="icon-yellow flex-shrink-0" />
                  Up to 5 automated pipelines
                </li>
                <li className="flex items-start gap-3">
                  <img src="/svgs/link.svg" alt="Link icon" width="16" height="16" style={{ display: 'inline-block', verticalAlign: 'middle', marginTop: '3px' }} className="icon-yellow flex-shrink-0" />
                  Real-time event streams (10k/mo)
                </li>
                <li className="flex items-start gap-3">
                  <img src="/svgs/link.svg" alt="Link icon" width="16" height="16" style={{ display: 'inline-block', verticalAlign: 'middle', marginTop: '3px' }} className="icon-yellow flex-shrink-0" />
                  1-click integrations (up to 3)
                </li>
                <li className="flex items-start gap-3">
                  <img src="/svgs/link.svg" alt="Link icon" width="16" height="16" style={{ display: 'inline-block', verticalAlign: 'middle', marginTop: '3px' }} className="icon-yellow flex-shrink-0" />
                  Community support
                </li>
              </ul>
            </div>
            <button className="mt-8 w-full py-3 bg-[#114C5A]/40 border border-[#D9E8E2]/10 text-white font-semibold rounded-lg hover:bg-[#114C5A]/60 hover:border-[#FFC801]/30 active:scale-[0.98] transition-all duration-150 text-sm">
              Get Started
            </button>
          </article>

          {/* Pro Plan - Highlighted */}
          <article className="card bg-[#172B36] rounded-2xl flex flex-col justify-between relative group shadow-xl shadow-[#FFC801]/5 scale-[1.03] z-10" style={{ padding: '24px', border: '2px solid #FFC801' }}>
            <div className="absolute top-0 right-8 -translate-y-1/2 bg-[#FFC801] text-[#172B36] px-4 py-1 rounded-full text-xs font-bold font-sans uppercase tracking-widest">
              Recommended
            </div>
            <div>
              <h4 className="font-mono text-xl font-bold text-white mb-2">Pro</h4>
              <p className="font-sans text-sm text-[#D9E8E2]/60 mb-6">
                Ideal for growing teams looking to scale operational efficiency.
              </p>
              <div className="flex items-baseline mb-6 font-mono">
                <span ref={symbolRefs.Pro} className="text-2xl font-semibold text-[#FFC801] mr-1">
                  $
                </span>
                <span ref={priceRefs.Pro} className="text-5xl font-bold text-white tracking-tight">
                  49
                </span>
                <span ref={cycleRefs.Pro} className="text-sm font-sans text-[#D9E8E2]/60 ml-2">
                  /mo
                </span>
              </div>
              <ul className="space-y-4 font-sans text-[#D9E8E2]/85 text-sm border-t border-[#D9E8E2]/10 pt-6">
                <li className="flex items-start gap-3">
                  <img src="/svgs/link.svg" alt="Link icon" width="16" height="16" style={{ display: 'inline-block', verticalAlign: 'middle', marginTop: '3px' }} className="icon-yellow flex-shrink-0" />
                  Unlimited automated pipelines
                </li>
                <li className="flex items-start gap-3">
                  <img src="/svgs/link.svg" alt="Link icon" width="16" height="16" style={{ display: 'inline-block', verticalAlign: 'middle', marginTop: '3px' }} className="icon-yellow flex-shrink-0" />
                  Real-time event streams (1M/mo)
                </li>
                <li className="flex items-start gap-3">
                  <img src="/svgs/link.svg" alt="Link icon" width="16" height="16" style={{ display: 'inline-block', verticalAlign: 'middle', marginTop: '3px' }} className="icon-yellow flex-shrink-0" />
                  All 500+ integrations included
                </li>
                <li className="flex items-start gap-3">
                  <img src="/svgs/link.svg" alt="Link icon" width="16" height="16" style={{ display: 'inline-block', verticalAlign: 'middle', marginTop: '3px' }} className="icon-yellow flex-shrink-0" />
                  Predictive scaling insights
                </li>
                <li className="flex items-start gap-3">
                  <img src="/svgs/link.svg" alt="Link icon" width="16" height="16" style={{ display: 'inline-block', verticalAlign: 'middle', marginTop: '3px' }} className="icon-yellow flex-shrink-0" />
                  Priority 24/7 support
                </li>
              </ul>
            </div>
            <button className="mt-8 w-full py-3 bg-[#FFC801] text-[#172B36] font-semibold rounded-lg hover:bg-[#FFC801]/90 active:scale-[0.98] transition-all duration-150 text-sm shadow-md">
              Get Started
            </button>
          </article>

          {/* Enterprise Plan */}
          <article className="card bg-[#172B36] border border-[#D9E8E2]/10 rounded-2xl flex flex-col justify-between relative group" style={{ padding: '24px' }}>
            <div>
              <h4 className="font-mono text-xl font-bold text-white mb-2">Enterprise</h4>
              <p className="font-sans text-sm text-[#D9E8E2]/60 mb-6">
                Tailored architectures for massive, mission-critical operations.
              </p>
              <div className="flex items-baseline mb-6 font-mono">
                <span ref={symbolRefs.Enterprise} className="text-2xl font-semibold text-[#FFC801] mr-1">
                  $
                </span>
                <span ref={priceRefs.Enterprise} className="text-5xl font-bold text-white tracking-tight">
                  99
                </span>
                <span ref={cycleRefs.Enterprise} className="text-sm font-sans text-[#D9E8E2]/60 ml-2">
                  /mo
                </span>
              </div>
              <ul className="space-y-4 font-sans text-[#D9E8E2]/85 text-sm border-t border-[#D9E8E2]/10 pt-6">
                <li className="flex items-start gap-3">
                  <img src="/svgs/link.svg" alt="Link icon" width="16" height="16" style={{ display: 'inline-block', verticalAlign: 'middle', marginTop: '3px' }} className="icon-yellow flex-shrink-0" />
                  Custom data mesh architecture
                </li>
                <li className="flex items-start gap-3">
                  <img src="/svgs/link.svg" alt="Link icon" width="16" height="16" style={{ display: 'inline-block', verticalAlign: 'middle', marginTop: '3px' }} className="icon-yellow flex-shrink-0" />
                  Dedicated AI agent nodes
                </li>
                <li className="flex items-start gap-3">
                  <img src="/svgs/link.svg" alt="Link icon" width="16" height="16" style={{ display: 'inline-block', verticalAlign: 'middle', marginTop: '3px' }} className="icon-yellow flex-shrink-0" />
                  Infinite event scaling
                </li>
                <li className="flex items-start gap-3">
                  <img src="/svgs/link.svg" alt="Link icon" width="16" height="16" style={{ display: 'inline-block', verticalAlign: 'middle', marginTop: '3px' }} className="icon-yellow flex-shrink-0" />
                  Custom API bridge creation
                </li>
                <li className="flex items-start gap-3">
                  <img src="/svgs/link.svg" alt="Link icon" width="16" height="16" style={{ display: 'inline-block', verticalAlign: 'middle', marginTop: '3px' }} className="icon-yellow flex-shrink-0" />
                  SLA-backed dedicated support
                </li>
              </ul>
            </div>
            <button className="mt-8 w-full py-3 bg-[#114C5A]/40 border border-[#D9E8E2]/10 text-white font-semibold rounded-lg hover:bg-[#114C5A]/60 hover:border-[#FFC801]/30 active:scale-[0.98] transition-all duration-150 text-sm">
              Get Started
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
