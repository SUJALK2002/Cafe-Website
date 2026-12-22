import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../config/cafeData';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';

export default function About() {
  return (
    <section
      id="story"
      className="grain-overlay relative overflow-hidden bg-[#F8F3EA] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photograph Side */}
          <div className="relative lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(8% 0% 0% 0%)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden bg-[#E9D8C3]"
            >
              <img
                src={ASSETS.interiorMain}
                alt="MIORA CAFE brick walls, modern glass-railing staircase, hanging plants, and warm circular lights"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
            </motion.div>

            {/* Subtle architectural framing accent */}
            <div className="pointer-events-none absolute -right-4 -bottom-4 -z-10 hidden h-full w-full border border-[#A65332]/25 sm:block" />

            {/* Minimal floating caption */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="relative mx-4 -mt-8 bg-[#2B1B16] px-5 py-4 text-[#F8F3EA] shadow-xl sm:absolute sm:mx-0 sm:mt-0 sm:-bottom-6 sm:left-8 sm:px-6"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C58B36]">
                The Space
              </p>
              <p className="mt-1 font-serif-editorial text-lg italic tracking-wide">
                Warm brick, greenery &amp; golden glow
              </p>
            </motion.div>
          </div>

          {/* Editorial Copy Side */}
          <div className="pt-2 lg:col-span-6 lg:pl-8 lg:pt-0">
            <SectionHeading
              label="The Miora Experience"
              lines={['NOT JUST A CAFE.', "IT'S A FEELING."]}
              subtitle="From the warm corners to the little details, MIORA is a space made for good conversations, memorable moments, and flavours worth coming back for."
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-10 grid grid-cols-2 gap-6 border-y border-[#2B1B16]/12 py-7 sm:grid-cols-3"
            >
              <div>
                <p className="font-serif-editorial text-2xl font-medium text-[#A65332] sm:text-3xl">
                  Terracotta
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#2B1B16]/65">
                  Warm Brick Walls
                </p>
              </div>
              <div>
                <p className="font-serif-editorial text-2xl font-medium text-[#667052] sm:text-3xl">
                  Botanical
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#2B1B16]/65">
                  Hanging Greenery
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-serif-editorial text-2xl font-medium text-[#2B1B16] sm:text-3xl">
                  Slow Mornings
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#2B1B16]/65">
                  &amp; Late Nights
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <Button href="#ambience" variant="dark" icon={ArrowRight}>
                Explore The Space
              </Button>
              <Button href="#contact" variant="ghostDark">
                Plan Your Visit
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
