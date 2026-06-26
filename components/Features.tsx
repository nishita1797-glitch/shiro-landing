"use client";

import { useEffect, useRef, useState } from "react";

const FEATURES_DATA = [
  {
    icon: "/svgs/cog-8-tooth.svg",
    title: "Intelligent Automation",
    description: "Automate complex workflows with zero manual intervention.",
  },
  {
    icon: "/svgs/chart-pie.svg",
    title: "Real-Time Analytics",
    description: "Monitor performance with live dashboards and AI insights.",
  },
  {
    icon: "/svgs/arrow-path.svg",
    title: "Seamless Integration",
    description: "Connect 500+ tools with one-click API bridges.",
  },
  {
    icon: "/svgs/cube-16-solid.svg",
    title: "Modular Architecture",
    description: "Deploy any component independently at any scale.",
  },
  {
    icon: "/svgs/arrow-trending-up.svg",
    title: "Predictive Scaling",
    description: "AI forecasts demand and scales infrastructure proactively.",
  },
  {
    icon: "/svgs/link-solid.svg",
    title: "Unified Data Mesh",
    description: "Break data silos with a single intelligent data layer.",
  },
];

export default function Features() {
  const activeIndexRef = useRef<number>(0);
  const [activeAccordion, setActiveAccordion] = useState<number | null>(0);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    // Check initial screen state
    setIsMobile(window.innerWidth < 768);

    let wasDesktop = window.innerWidth >= 768;

    const handleResize = () => {
      const isMobileNow = window.innerWidth < 768;
      const isDesktopNow = window.innerWidth >= 768;

      setIsMobile(isMobileNow);

      if (wasDesktop && isMobileNow) {
        // Crossed from desktop to mobile
        setActiveAccordion(activeIndexRef.current);
      }
      wasDesktop = isDesktopNow;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleCardClick = (index: number) => {
    if (isMobile) {
      setActiveAccordion((prev) => (prev === index ? null : index));
      activeIndexRef.current = index;
    }
  };

  const handleCardMouseEnter = (index: number) => {
    if (!isMobile) {
      activeIndexRef.current = index;
    }
  };

  return (
    <section id="features" className="py-20 px-6 bg-[#172B36] text-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-mono text-xs font-semibold text-[#FFC801] uppercase tracking-widest mb-3">
            Core Platform Features
          </h2>
          <h3 className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Engineered for Scale. Built for Speed.
          </h3>
          <p className="font-sans text-[#D9E8E2]/70 max-w-2xl mx-auto text-base sm:text-lg">
            Shiro provides the foundational building blocks for modern intelligent operations.
          </p>
        </div>

        {/* Bento / Accordion Container */}
        {/* On desktop: 3-column CSS Grid. On mobile: single-column accordion layout */}
        <div
          className="features-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
            gap: '24px',
          }}
        >
          {FEATURES_DATA.map((feature, index) => {
            const isOpen = isMobile ? activeAccordion === index : true;

            return (
              <article
                key={index}
                className="group relative bg-[#172B36] border border-[#D9E8E2]/10 rounded-2xl p-6 hover:scale-[1.02] hover:shadow-2xl hover:shadow-black/40 hover:border-[#FFC801]/30 transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-start"
                onMouseEnter={() => handleCardMouseEnter(index)}
                onClick={() => handleCardClick(index)}
              >
                {/* Accordion Trigger/Header (On desktop, this is just the card header) */}
                <div className="flex items-center justify-between md:mb-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-[#114C5A]/40 rounded-xl border border-[#D9E8E2]/10 group-hover:border-[#FFC801]/30 transition-all duration-200">
                      <img
                        src={feature.icon}
                        alt={`${feature.title} icon`}
                        width="20"
                        height="20"
                        style={{ display: 'inline-block', verticalAlign: 'middle' }}
                        className="icon-yellow"
                      />
                    </div>
                    <h4 className="font-mono text-lg font-bold text-white group-hover:text-[#FFC801] transition-colors duration-150">
                      {feature.title}
                    </h4>
                  </div>
                  {/* Chevron Icon for mobile accordion */}
                  <div className="md:hidden transition-transform duration-300">
                    <img
                      src="/svgs/chevron-down.svg"
                      alt={isOpen ? "Collapse panel" : "Expand panel"}
                      width="20"
                      height="20"
                      className={`transition-transform duration-300 ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                      style={{ display: 'inline-block', verticalAlign: 'middle', filter: "invert(100%)" }}
                    />
                  </div>
                </div>

                {/* Card Content / Accordion Body */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isMobile
                      ? (isOpen ? "max-h-[200px] opacity-100 mt-4" : "max-h-0 opacity-0")
                      : "max-h-none opacity-100 mt-4"
                  }`}
                >
                  <p className="font-sans text-sm sm:text-base text-[#D9E8E2]/80 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
