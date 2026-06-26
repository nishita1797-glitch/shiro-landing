"use client";

import Link from "next/link";

const LINK_ICON = (
  <img
    src="/svgs/link.svg"
    alt=""
    width={14}
    height={14}
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
    className="opacity-40 group-hover:opacity-100 transition-opacity"
  />
);

const ulStyle: React.CSSProperties = { listStyle: 'none', padding: 0, margin: 0 };

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#172B36] border-t border-[#D9E8E2]/10 text-white font-sans py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col items-start">
            <Link href="/" className="font-mono text-2xl font-bold text-[#FFC801] tracking-tight mb-4">
              Shiro
            </Link>
            <p className="text-sm text-[#D9E8E2]/70 max-w-sm leading-relaxed mb-6">
              Empowering enterprise teams to automate complex data workflows with intelligent, real-time AI solutions.
            </p>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-7 grid grid-cols-3 gap-6">
            {/* Product Column */}
            <div>
              <h4 className="font-mono text-xs font-semibold text-[#FFC801] uppercase tracking-wider mb-4">
                Product
              </h4>
              <ul style={ulStyle} className="space-y-3 text-sm text-[#D9E8E2]/75">
                {[
                  { href: '#features', label: 'Features' },
                  { href: '#pricing', label: 'Pricing' },
                  { href: '#integrations', label: 'Integrations' },
                ].map(({ href, label }) => (
                  <li key={label}>
                    <Link href={href} className="hover:text-[#FFC801] transition-colors duration-150 flex items-center gap-2 group">
                      {LINK_ICON}
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h4 className="font-mono text-xs font-semibold text-[#FFC801] uppercase tracking-wider mb-4">
                Company
              </h4>
              <ul style={ulStyle} className="space-y-3 text-sm text-[#D9E8E2]/75">
                {[
                  { href: '#about', label: 'About Us' },
                  { href: '#careers', label: 'Careers' },
                  { href: '#blog', label: 'Blog' },
                ].map(({ href, label }) => (
                  <li key={label}>
                    <Link href={href} className="hover:text-[#FFC801] transition-colors duration-150 flex items-center gap-2 group">
                      {LINK_ICON}
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Column */}
            <div>
              <h4 className="font-mono text-xs font-semibold text-[#FFC801] uppercase tracking-wider mb-4">
                Legal
              </h4>
              <ul style={ulStyle} className="space-y-3 text-sm text-[#D9E8E2]/75">
                {[
                  { href: '#privacy', label: 'Privacy' },
                  { href: '#terms', label: 'Terms' },
                  { href: '#security', label: 'Security' },
                ].map(({ href, label }) => (
                  <li key={label}>
                    <Link href={href} className="hover:text-[#FFC801] transition-colors duration-150 flex items-center gap-2 group">
                      {LINK_ICON}
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="border-t border-[#D9E8E2]/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#D9E8E2]/50 gap-4">
          <p>&copy; {currentYear} Shiro Technologies Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#privacy" className="hover:underline">Privacy Policy</Link>
            <Link href="#terms" className="hover:underline">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
