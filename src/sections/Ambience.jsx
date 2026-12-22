import { motion } from 'framer-motion';
import { ASSETS } from '../config/cafeData';
import SectionHeading from '../components/SectionHeading';

export default function Ambience() {
  return (
    <section
      id="ambience"
      className="relative overflow-hidden bg-[#E9D8C3]/55 py-16 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              label="Interior & Ambience"
              lines={['EVERY CORNER', 'HAS A STORY.']}
            />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.14 }}
            className="max-w-md text-sm leading-relaxed text-[#2B1B16]/75 sm:text-[15px] lg:col-span-5 lg:justify-self-end"
          >
            Exposed brick walls meet sculpted warm lighting, glass-framed
            stairways, and cascading rings of greenery — designed to feel calm
            from the very first step inside.
          </motion.p>
        </div>

        {/* Asymmetric Editorial Collage */}
        <div className="mt-14 grid gap-5 md:grid-cols-12 lg:mt-16 lg:gap-6">
          {/* Dominant Large Photo */}
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden bg-[#2B1B16] md:col-span-7"
          >
            <img
              src={ASSETS.interiorMain}
              alt="MIORA CAFE main interior with brick walls, glass railing staircase, and hanging circular greenery lights"
              loading="lazy"
              className="aspect-[4/5] h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04] md:aspect-auto md:min-h-[580px]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B1B16]/80 via-[#2B1B16]/25 to-transparent px-6 pt-16 pb-5 text-[#F8F3EA]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C58B36]">
                Main Floor
              </p>
              <p className="mt-1 font-serif-editorial text-xl italic">
                The Staircase &amp; Ring Canopy
              </p>
            </figcaption>
          </motion.figure>

          {/* Stacked Complementary Details */}
          <div className="grid gap-5 md:col-span-5 lg:gap-6">
            <motion.figure
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.1 }}
              className="group relative overflow-hidden bg-[#2B1B16]"
            >
              <img
                src={ASSETS.interiorLights}
                alt="Circular halo lighting intertwined with trailing green foliage at MIORA CAFE"
                loading="lazy"
                className="aspect-[16/11] h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B1B16]/75 to-transparent px-5 pt-12 pb-4 text-[#F8F3EA]">
                <p className="font-serif-editorial text-lg italic">
                  Trailing Greenery &amp; Halo Lights
                </p>
              </figcaption>
            </motion.figure>

            <motion.figure
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.2 }}
              className="group relative overflow-hidden bg-[#2B1B16]"
            >
              <img
                src={ASSETS.interiorBarStairs}
                alt="Espresso machine counter beside the brick staircase and sculpted wall"
                loading="lazy"
                className="aspect-[16/11] h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B1B16]/75 to-transparent px-5 pt-12 pb-4 text-[#F8F3EA]">
                <p className="font-serif-editorial text-lg italic">
                  The Brew Bar &amp; Warm Brick Details
                </p>
              </figcaption>
            </motion.figure>
          </div>
        </div>

        {/* Lower Accent Strip: Courtyard + Table Moment */}
        <div className="mt-5 grid gap-5 md:grid-cols-12 lg:mt-6 lg:gap-6">
          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="group relative overflow-hidden bg-[#2B1B16] md:col-span-5"
          >
            <img
              src={ASSETS.pizzaInterior}
              alt="Table view looking past pizza toward the staircase and sculpted wall"
              loading="lazy"
              className="aspect-[4/3] h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </motion.figure>

          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group relative overflow-hidden bg-[#2B1B16] md:col-span-7"
          >
            <img
              src={ASSETS.outdoorSeating}
              alt="MIORA CAFE outdoor seating with woven chairs, potted plants, and natural stone wall"
              loading="lazy"
              className="aspect-[16/9] h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B1B16]/75 to-transparent px-6 pt-12 pb-4 text-[#F8F3EA]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C58B36]">
                Courtyard
              </p>
              <p className="mt-0.5 font-serif-editorial text-lg italic">
                Woven seating, serene stone wall &amp; open air
              </p>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
