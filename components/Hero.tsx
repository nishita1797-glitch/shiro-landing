"use client";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-[#114C5A] to-[#172B36] py-20 px-6"
    >
      {/* Decorative backdrop elements */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#FFC801] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#FF9932] rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#172B36]/60 border border-[#D9E8E2]/15 text-xs font-semibold text-[#D9E8E2] uppercase tracking-widest mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-[#FFC801] animate-ping" />
          Next-Gen AI Platform
        </div>

        {/* Headline */}
        <h1 className="font-mono text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1] mb-8 max-w-4xl">
          Automate Everything. <br />
          <span className="text-[#FFC801] bg-gradient-to-r from-[#FFC801] to-[#FF9932] bg-clip-text text-transparent">
            Intelligently.
          </span>
        </h1>

        {/* Subtext */}
        <p className="font-sans text-lg sm:text-xl text-[#D9E8E2] max-w-3xl leading-relaxed mb-12 font-light">
          Shiro connects your data pipelines, eliminates manual workflows, and delivers real-time intelligence at scale.
        </p>

        {/* Buttons */}
        <div className="flex flex-row flex-wrap items-center justify-center gap-4 font-sans">
          <a
            href="#pricing"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#FFC801] text-[#172B36] font-semibold rounded-lg hover:bg-[#FFC801]/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-[#FFC801]/10 text-center text-sm sm:text-base"
          >
            Start Free Trial
            <img
              src="/svgs/arrow-trending-up.svg"
              alt="Arrow pointing upward and right, indicating growth"
              width="20"
              height="20"
              style={{ display: 'inline-block', verticalAlign: 'middle' }}
            />
          </a>
          <a
            href="#features"
            className="flex items-center justify-center px-6 py-3 border-2 border-white/20 text-white font-semibold rounded-lg hover:bg-white/5 hover:border-white/40 active:scale-[0.98] transition-all duration-200 text-center text-sm sm:text-base"
          >
            Watch Demo
          </a>
        </div>
      </div>
    </section>
  );
}
