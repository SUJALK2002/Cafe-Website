import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ASSETS } from '../config/cafeData';

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[68svh] w-full items-center overflow-hidden bg-[#2B1B16] py-20 sm:min-h-[78vh] sm:py-32"
    >
      {/* Full-width parallax outdoor canopy & marigold backdrop */}
      <motion.div style={{ y }} className="absolute inset-0 -top-12 -bottom-12 w-full">
        <img
          src={ASSETS.outdoorCanopy}
          alt="MIORA CAFE outdoor seating draped in beige canopy fabric and marigold garlands"
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#2B1B16]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B16]/85 via-[#2B1B16]/35 to-[#2B1B16]/60" />
      </motion.div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Heading Block */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="inline-block h-px w-10 bg-[#C58B36]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E9D8C3]">
              Outdoor Courtyard &amp; Canopy
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-editorial text-[clamp(2.5rem,10vw,5.25rem)] font-medium uppercase leading-[0.95] tracking-[0.02em] text-[#F8F3EA]"
          >
            YOUR FAVOURITE
            <span className="block italic text-[#E9D8C3]">HANGOUT SPOT.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-6 max-w-lg text-base font-light leading-relaxed text-[#F8F3EA]/85 sm:text-lg"
          >
            Good food. Beautiful spaces. Better memories.
          </motion.p>
        </div>

        {/* Paired Real Outdoor Seating Detail Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="overflow-hidden border border-[#E9D8C3]/25 bg-[#2B1B16]/75 p-2.5 backdrop-blur-sm">
            <div className="overflow-hidden">
              <img
                src={ASSETS.outdoorSeating}
                alt="Rattan chairs, courtyard tables, lush greenery, and serene stone corner at MIORA CAFE"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-between px-2 pt-3 pb-1 text-[#E9D8C3]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em]">
                Under the Draped Canopy
              </span>
              <span className="font-serif-editorial text-sm italic text-[#C58B36]">
                11 AM – 11 PM
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
