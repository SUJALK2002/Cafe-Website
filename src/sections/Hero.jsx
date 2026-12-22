import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { CAFE_INFO, ASSETS } from '../config/cafeData';
import Button from '../components/Button';

export default function Hero() {
  const sectionRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.7], [0, 60]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#2B1B16] md:items-center"
    >
      {/* Background Video / Fallback Poster */}
      <motion.div
        style={{ scale: mediaScale }}
        className="absolute inset-0 h-full w-full"
      >
        <img
          src={ASSETS.interiorMain}
          alt="MIORA CAFE warm brick interior"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
            videoReady ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={ASSETS.interiorMain}
          onCanPlay={() => setVideoReady(true)}
          className={`h-full w-full object-cover object-center transition-opacity duration-1000 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src={CAFE_INFO.heroVideo} type="video/mp4" />
        </video>

        {/* Cinematic layered overlay for crisp editorial readability */}
        <div className="absolute inset-0 bg-[#2B1B16]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B16]/90 via-[#2B1B16]/30 to-[#2B1B16]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2B1B16]/75 via-[#2B1B16]/25 to-transparent" />
      </motion.div>

      {/* Main Editorial Content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-24 sm:px-8 sm:pt-32 sm:pb-20 md:py-28 lg:px-12"
      >
        <div className="max-w-3xl">
          {/* Small Label */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 flex items-center gap-3 sm:mb-6 sm:gap-3.5"
          >
            <span className="inline-block h-px w-8 bg-[#C58B36] sm:w-10" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E9D8C3] sm:text-[11px] sm:tracking-[0.32em]">
              A Place to Pause &amp; Unwind
            </span>
          </motion.div>

          {/* Editorial Display Heading */}
          <h1 className="font-serif-editorial text-[clamp(2.65rem,12vw,6.5rem)] font-medium uppercase leading-[0.94] tracking-[0.02em] text-[#F8F3EA]">
            {['GOOD TIMES.', 'GREAT TASTE.', 'MIORA.'].map((line, idx) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.2 + idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`block ${
                    idx === 2 ? 'italic text-[#E9D8C3]' : ''
                  }`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Supporting Line */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-lg text-[14px] font-light leading-relaxed text-[#F8F3EA]/85 sm:mt-7 sm:text-base"
          >
            {CAFE_INFO.tagline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <Button href="#menu" variant="primary" icon={ArrowRight} className="w-full sm:w-auto">
              Explore Menu
            </Button>
            <Button href="#story" variant="outlineLight" className="w-full sm:w-auto">
              Discover Miora
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Metadata & Scroll Indicator */}
      <div className="pointer-events-none absolute inset-x-0 bottom-7 z-10 mx-auto flex max-w-7xl items-end justify-between px-6 sm:px-8 lg:px-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.95, duration: 0.8 }}
          className="hidden text-[10px] font-medium uppercase tracking-[0.28em] text-[#E9D8C3]/70 sm:block"
        >
          {CAFE_INFO.address.line2} · {CAFE_INFO.hours.time}
        </motion.p>

        <motion.a
          href="#story"
          aria-label="Scroll down to Our Story"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="pointer-events-auto ml-auto flex flex-col items-center gap-2 text-[#E9D8C3]/80 transition-colors hover:text-[#F8F3EA]"
        >
          <span className="text-[9px] font-semibold uppercase tracking-[0.34em]">
            Scroll
          </span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-4 w-4 text-[#C58B36]" strokeWidth={1.6} />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
