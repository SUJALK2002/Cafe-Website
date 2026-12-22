import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Instagram, ArrowUpRight } from 'lucide-react';
import { CAFE_INFO, NAV_LINKS } from '../config/cafeData';
import MioraMark from './MioraMark';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#2B1B16]/95 py-3 shadow-[0_8px_30px_rgba(43,27,22,0.18)] backdrop-blur-md border-b border-[#E9D8C3]/10'
            : 'bg-gradient-to-b from-[#2B1B16]/70 via-[#2B1B16]/30 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12">
          {/* Left: Wordmark + subtle monogram */}
          <a
            href="#home"
            className="group flex items-center gap-2.5 text-[#F8F3EA] transition-opacity hover:opacity-90 sm:gap-3"
            aria-label="MIORA CAFE Home"
          >
            <MioraMark
              className="h-7 w-7 shrink-0 text-[#E9D8C3] transition-transform duration-500 group-hover:rotate-6"
              strokeColor="currentColor"
            />
            <div className="flex flex-col leading-none">
              <span className="font-serif-editorial text-lg font-semibold tracking-[0.2em] text-[#F8F3EA] sm:text-2xl sm:tracking-[0.22em]">
                MIORA
              </span>
              <span className="mt-0.5 text-[8px] font-medium uppercase tracking-[0.38em] text-[#E9D8C3]/80 sm:text-[9px] sm:tracking-[0.42em]">
                Cafe
              </span>
            </div>
          </a>

          {/* Center / Right Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F8F3EA]/90 transition-colors hover:text-[#F8F3EA]"
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#C58B36] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Right: Instagram + Visit Us CTA */}
          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Follow MIORA CAFE on Instagram"
              className="text-[#F8F3EA]/85 transition-colors hover:text-[#C58B36]"
            >
              <Instagram className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 border border-[#E9D8C3]/55 px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F8F3EA] transition-all duration-300 hover:border-[#A65332] hover:bg-[#A65332]"
            >
              Visit Us
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="p-2 text-[#F8F3EA]/90 hover:text-[#C58B36]"
            >
              <Instagram className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#F8F3EA]/25 text-[#F8F3EA] transition-colors hover:border-[#C58B36]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#2B1B16] lg:hidden"
          >
            <motion.nav
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile Navigation"
              className="flex h-full flex-col justify-between px-8 pt-28 pb-12"
            >
              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * idx, duration: 0.4 }}
                    className="border-b border-[#E9D8C3]/10 py-4 font-serif-editorial text-4xl font-normal tracking-wide text-[#F8F3EA] transition-colors hover:text-[#C58B36]"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>

              <div className="space-y-6">
                <div className="space-y-1 text-xs leading-relaxed text-[#E9D8C3]/75">
                  <p className="uppercase tracking-[0.22em] text-[#C58B36]">
                    {CAFE_INFO.hours.days} · {CAFE_INFO.hours.time}
                  </p>
                  <p>{CAFE_INFO.address.line1}</p>
                  <p>{CAFE_INFO.address.line2}</p>
                </div>

                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#A65332] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F8F3EA]"
                >
                  Visit Miora Cafe
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
