"use client";

const TESTIMONIALS_DATA = [
  {
    name: "Sarah Jenkins",
    role: "VP of Operations at LogiCorp",
    quote: "Shiro completely transformed our data orchestration. We reduced manual pipeline monitoring by 94% in the first two weeks.",
    initials: "SJ",
    gradient: "from-[#FFC801] to-[#FF9932]",
  },
  {
    name: "David Chen",
    role: "Principal Architect at CloudSync",
    quote: "The modular architecture of Shiro allowed us to deploy predictive scaling modules independently. Our cloud infrastructure costs dropped by 30%.",
    initials: "DC",
    gradient: "from-[#F1F6F4] to-[#D9E8E2]",
  },
  {
    name: "Elena Rostova",
    role: "Lead Engineer at FinTech Flow",
    quote: "Integrating over 500 APIs used to be a multi-month engineering effort. With Shiro, we connected our core systems in one afternoon.",
    initials: "ER",
    gradient: "from-[#114C5A] to-[#FFC801]",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-6 bg-[#172B36] border-t border-[#D9E8E2]/10 text-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-mono text-xs font-semibold text-[#FFC801] uppercase tracking-widest mb-3">
            Customer Success
          </h2>
          <h3 className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Trusted by Builders Worldwide.
          </h3>
          <p className="font-sans text-[#D9E8E2]/70 max-w-2xl mx-auto text-base sm:text-lg">
            See how operations and engineering teams are optimizing workflows at scale.
          </p>
        </div>

        {/* Grid */}
        <div className="testimonials-grid max-w-6xl mx-auto" style={{ gap: '24px' }}>
          {TESTIMONIALS_DATA.map((t, idx) => (
            <article
              key={idx}
              className="card bg-[#172B36] border border-[#D9E8E2]/10 rounded-2xl flex flex-col justify-between group"
              style={{ padding: '24px' }}
            >
              {/* Quote */}
              <p className="font-sans text-base text-[#D9E8E2]/85 italic leading-relaxed mb-8">
                "{t.quote}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 border-t border-[#D9E8E2]/10 pt-6">
                {/* Styled Avatar Circle */}
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-tr ${t.gradient} flex items-center justify-center text-[#172B36] font-mono font-bold text-lg shadow-md`}
                >
                  {t.initials}
                </div>
                <div>
                  <h4 className="font-mono text-sm font-bold text-white group-hover:text-[#FFC801] transition-colors duration-150">
                    {t.name}
                  </h4>
                  <p className="font-sans text-xs text-[#D9E8E2]/60">{t.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
