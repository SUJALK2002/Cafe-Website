import { Instagram, ArrowUpRight, MapPin, Clock } from 'lucide-react';
import { CAFE_INFO, NAV_LINKS } from '../config/cafeData';
import MioraMark from './MioraMark';

export default function Footer() {
  return (
    <footer className="bg-[#2B1B16] text-[#F8F3EA]">
      {/* Subtle marigold-terracotta hairline divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#A65332]/60 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3.5">
              <MioraMark className="h-10 w-10 text-[#C58B36]" strokeColor="currentColor" />
              <div className="flex flex-col leading-none">
                <span className="font-serif-editorial text-3xl font-medium tracking-[0.2em] text-[#F8F3EA]">
                  MIORA
                </span>
                <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.44em] text-[#E9D8C3]/70">
                  Cafe
                </span>
              </div>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#E9D8C3]/75">
              {CAFE_INFO.tagline}
            </p>

            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2.5 border-b border-[#E9D8C3]/30 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E9D8C3] transition-colors hover:border-[#A65332] hover:text-[#F8F3EA]"
            >
              <Instagram className="h-4 w-4 text-[#C58B36]" strokeWidth={1.6} />
              Follow {CAFE_INFO.instagramHandle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C58B36]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#E9D8C3]/80 transition-colors hover:text-[#F8F3EA]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Hours Column */}
          <div className="lg:col-span-4">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C58B36]">
              Visit Us
            </h3>
            <div className="mt-5 space-y-5 text-sm leading-relaxed text-[#E9D8C3]/80">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A65332]" strokeWidth={1.8} />
                <div>
                  <p className="text-[#F8F3EA]">{CAFE_INFO.address.line1}</p>
                  <p>{CAFE_INFO.address.line2}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A65332]" strokeWidth={1.8} />
                <div>
                  <p className="text-[#F8F3EA]">{CAFE_INFO.hours.days}</p>
                  <p>{CAFE_INFO.hours.time}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#E9D8C3]/10 pt-8 text-[11px] tracking-[0.12em] text-[#E9D8C3]/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {CAFE_INFO.name}. All rights reserved.</p>
          <p className="uppercase tracking-[0.2em]">Pimpri Colony · PCMC</p>
        </div>
      </div>
    </footer>
  );
}
