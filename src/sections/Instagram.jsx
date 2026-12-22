import { motion } from 'framer-motion';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { CAFE_INFO, INSTAGRAM_GRID } from '../config/cafeData';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';

export default function InstagramSection() {
  return (
    <section className="relative overflow-hidden bg-[#A65332] py-20 text-[#F8F3EA] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            theme="dark"
            label={CAFE_INFO.instagramHandle}
            lines={["LET'S MAKE", 'MORE MEMORIES.']}
            subtitle="Follow along for good food, coffee moments, and everything happening at MIORA."
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.16 }}
          >
            <Button
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              variant="outlineLight"
              icon={ArrowUpRight}
              className="w-full border-[#F8F3EA]/80 hover:border-[#2B1B16] hover:bg-[#2B1B16] hover:text-[#F8F3EA] sm:w-auto"
            >
              <span className="inline-flex items-center gap-2">
                <Instagram className="h-3.5 w-3.5" strokeWidth={1.8} />
                Follow Miora
              </span>
            </Button>
          </motion.div>
        </div>

        {/* 4-Photo Square Editorial Strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-5">
          {INSTAGRAM_GRID.map((photo, idx) => (
            <motion.a
              key={photo.src}
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className="group relative aspect-square overflow-hidden bg-[#2B1B16]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#2B1B16]/0 opacity-0 transition-all duration-300 group-hover:bg-[#2B1B16]/45 group-hover:opacity-100">
                <Instagram className="h-6 w-6 text-[#F8F3EA]" strokeWidth={1.5} />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
