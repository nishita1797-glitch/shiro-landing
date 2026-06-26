"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#172B36]/80 backdrop-blur-md border-b border-[#D9E8E2]/10 py-4 shadow-lg"
          : "bg-transparent py-6"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-mono text-2xl font-bold tracking-tight group">
          {/* Cute cat face SVG — 32×32, forsythia yellow */}
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            style={{ flexShrink: 0, transition: 'transform 200ms ease' }}
            className="group-hover:rotate-6"
          >
            {/* Left ear */}
            <polygon points="4,14 9,3 14,14" fill="#FFC801" />
            {/* Right ear */}
            <polygon points="18,14 23,3 28,14" fill="#FFC801" />
            {/* Inner left ear */}
            <polygon points="6,13 9,6 12,13" fill="#FF9932" opacity="0.7" />
            {/* Inner right ear */}
            <polygon points="20,13 23,6 26,13" fill="#FF9932" opacity="0.7" />
            {/* Head circle */}
            <circle cx="16" cy="19" r="12" fill="#FFC801" />
            {/* Left eye */}
            <ellipse cx="12" cy="18" rx="2" ry="2.2" fill="#172B36" />
            {/* Right eye */}
            <ellipse cx="20" cy="18" rx="2" ry="2.2" fill="#172B36" />
            {/* Left eye shine */}
            <circle cx="12.8" cy="17.2" r="0.7" fill="white" />
            {/* Right eye shine */}
            <circle cx="20.8" cy="17.2" r="0.7" fill="white" />
            {/* Nose */}
            <polygon points="16,21.5 14.5,23.2 17.5,23.2" fill="#FF9932" />
            {/* Left whisker */}
            <line x1="5" y1="22" x2="13" y2="22.8" stroke="#114C5A" strokeWidth="0.8" strokeLinecap="round" />
            <line x1="5" y1="24" x2="13" y2="23.6" stroke="#114C5A" strokeWidth="0.8" strokeLinecap="round" />
            {/* Right whisker */}
            <line x1="27" y1="22" x2="19" y2="22.8" stroke="#114C5A" strokeWidth="0.8" strokeLinecap="round" />
            <line x1="27" y1="24" x2="19" y2="23.6" stroke="#114C5A" strokeWidth="0.8" strokeLinecap="round" />
            {/* Smile */}
            <path d="M14 25 Q16 27 18 25" stroke="#114C5A" strokeWidth="0.9" strokeLinecap="round" fill="none" />
          </svg>
          {/* "Sh" white, "iro" forsythia */}
          <span>
            <span style={{ color: '#ffffff' }}>Sh</span>
            <span style={{ color: '#FFC801' }}>iro</span>
          </span>
        </Link>
        <div className="flex items-center font-sans text-xs sm:text-sm font-medium text-[#D9E8E2]/85" style={{ gap: '2rem' }}>
          <Link href="#features" className="hover:text-[#FFC801] transition-colors duration-150">
            Features
          </Link>
          <Link href="#pricing" className="hover:text-[#FFC801] transition-colors duration-150">
            Pricing
          </Link>
          <Link href="#docs" className="hover:text-[#FFC801] transition-colors duration-150">
            Docs
          </Link>
          <Link href="#blog" className="hover:text-[#FFC801] transition-colors duration-150">
            Blog
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="#pricing"
            className="font-sans px-5 py-2.5 rounded-full text-sm font-semibold bg-[#FFC801] text-[#172B36] hover:bg-[#FFC801]/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 shadow-md"
          >
            Get Started
          </Link>
        </div>
      </nav>
    </header>
  );
}
