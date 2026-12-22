import { motion } from 'framer-motion';
import { MapPin, Clock, Instagram, Navigation, ArrowUpRight } from 'lucide-react';
import { CAFE_INFO, ASSETS } from '../config/cafeData';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';

export default function Location() {
  return (
    <section
      id="contact"
      className="grain-overlay relative bg-[#F8F3EA] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Details + Signage */}
          <div className="lg:col-span-6">
            <SectionHeading
              label="Find Us"
              lines={['VISIT', 'MIORA CAFE.']}
              subtitle="Step off the street into warm brick interiors, soft greenery, and a table waiting for you."
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.14 }}
              className="mt-10 space-y-7 border-t border-[#2B1B16]/12 pt-8"
            >
              {/* Address */}
              <div className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[#E9D8C3] text-[#A65332]">
                  <MapPin className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#A65332]">
                    Address
                  </p>
                  <p className="mt-1.5 font-serif-editorial text-xl font-medium leading-snug text-[#2B1B16] sm:text-2xl">
                    {CAFE_INFO.address.line1}
                  </p>
                  <p className="text-sm text-[#2B1B16]/75">
                    {CAFE_INFO.address.line2}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[#E9D8C3] text-[#667052]">
                  <Clock className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#667052]">
                    Opening Hours
                  </p>
                  <p className="mt-1.5 font-serif-editorial text-xl font-medium text-[#2B1B16] sm:text-2xl">
                    {CAFE_INFO.hours.days}
                  </p>
                  <p className="text-sm text-[#2B1B16]/75">
                    {CAFE_INFO.hours.time}
                  </p>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[#E9D8C3] text-[#2B1B16]">
                  <Instagram className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#2B1B16]/60">
                    Connect
                  </p>
                  <a
                    href={CAFE_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 font-serif-editorial text-xl font-medium text-[#2B1B16] transition-colors hover:text-[#A65332] sm:text-2xl"
                  >
                    {CAFE_INFO.instagramHandle}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-9 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <Button
                href={CAFE_INFO.directionsUrl}
                target="_blank"
                rel="noreferrer"
                variant="primary"
                icon={Navigation}
                className="w-full sm:w-auto"
              >
                Get Directions
              </Button>
              <Button
                href={CAFE_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                variant="outlineDark"
                className="w-full sm:w-auto"
              >
                Message on Instagram
              </Button>
            </motion.div>
          </div>

          {/* Right: Official MIORA Exterior Poster + Signage */}
          <div className="space-y-5 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border border-[#2B1B16]/12 bg-[#E9D8C3] p-2.5 shadow-lg"
            >
              <img
                src={ASSETS.hoursPoster}
                alt="Official MIORA CAFE exterior signage and opening hours poster"
                loading="lazy"
                className="w-full object-cover object-center"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.14 }}
              className="overflow-hidden border border-[#2B1B16]/12 bg-[#2B1B16]"
            >
              <img
                src={ASSETS.exteriorSignage}
                alt="MIORA CAFE storefront signage beneath striped awning in Pimpri Colony"
                loading="lazy"
                className="aspect-[2/1] w-full object-cover object-center"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
