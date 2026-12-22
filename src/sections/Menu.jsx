import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SIGNATURE_MENU } from '../config/cafeData';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';

export default function Menu() {
  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-[#F8F3EA] py-16 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-7 border-b border-[#2B1B16]/12 pb-10 sm:gap-8 sm:pb-12 md:flex-row md:items-end">
          <SectionHeading
            label="Signature Selection"
            lines={['CRAFTED FOR', 'THE TABLE.']}
            subtitle="A glimpse of the dishes made fresh in the MIORA kitchen. Visit the café to explore our complete food and beverage menu."
          />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Button href="#contact" variant="outlineDark" icon={ArrowRight} className="w-full sm:w-auto">
              Explore Full Menu In-Cafe
            </Button>
          </motion.div>
        </div>

        {/* Editorial Alternating Showcases */}
        <div className="mt-12 space-y-16 sm:mt-16 sm:space-y-24 lg:mt-24 lg:space-y-32">
          {SIGNATURE_MENU.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={item.id}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                {/* Large Dominant Food Photography */}
                <div
                  className={`relative lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="group relative overflow-hidden bg-[#E9D8C3]"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-5 left-5 bg-[#2B1B16]/90 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E9D8C3]">
                      {item.featuredTag}
                    </span>
                  </motion.div>

                  {/* Overlapping Secondary Authentic Detail Shot */}
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.75, delay: 0.2 }}
                    className={`hidden w-40 border-4 border-[#F8F3EA] bg-[#E9D8C3] shadow-xl md:block lg:w-44 ${
                      isReversed
                        ? 'absolute -bottom-10 -left-8'
                        : 'absolute -bottom-10 -right-8'
                    }`}
                  >
                    <img
                      src={item.secondaryImage}
                      alt={`${item.title} view at MIORA CAFE`}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover object-center"
                    />
                  </motion.div>
                </div>

                {/* Editorial Text Column */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.75, delay: 0.12 }}
                  className={`lg:col-span-5 ${
                    isReversed
                      ? 'lg:order-1 lg:pr-6'
                      : 'lg:order-2 lg:pl-6'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-serif-editorial text-lg italic text-[#A65332]">
                      0{idx + 1}
                    </span>
                    <span className="h-px w-8 bg-[#A65332]/50" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#667052]">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif-editorial text-4xl font-medium leading-[1.04] text-[#2B1B16] sm:text-5xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 font-serif-editorial text-xl italic text-[#A65332]">
                    {item.subtitle}
                  </p>

                  <p className="mt-6 text-sm leading-relaxed text-[#2B1B16]/75 sm:text-[15px]">
                    {item.description}
                  </p>

                  <div className="mt-8 flex items-center gap-4 border-t border-[#2B1B16]/12 pt-6">
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#2B1B16]/60">
                      {item.priceNote}
                    </span>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
