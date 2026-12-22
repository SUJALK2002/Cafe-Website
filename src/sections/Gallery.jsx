import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { GALLERY_ITEMS } from '../config/cafeData';
import SectionHeading from '../components/SectionHeading';

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const touchStartX = useRef(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);
  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);
  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 48) {
      if (deltaX > 0) showPrev();
      else showNext();
    }
    touchStartX.current = null;
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="grain-overlay relative bg-[#F8F3EA] py-16 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end md:gap-6">
          <SectionHeading
            label="Visual Diary"
            lines={['MOMENTS AT', 'MIORA.']}
          />
          <p className="max-w-sm text-sm leading-relaxed text-[#2B1B16]/70">
            Real corners, real plates, and warm afternoon light. Tap any frame
            to view up close.
          </p>
        </div>

        {/* Pinterest-Inspired Masonry Layout (2 cols on mobile, 3 on desktop) */}
        <div className="mt-10 columns-2 gap-3 space-y-3 sm:mt-14 sm:gap-5 sm:space-y-5 lg:columns-3 lg:gap-6 lg:space-y-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.65,
                delay: (idx % 3) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              aria-label={`View ${item.caption}`}
              className="group relative block w-full break-inside-avoid overflow-hidden bg-[#E9D8C3] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A65332]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]"
              />

              {/* Mobile-friendly subtle bottom gradient caption, rich hover overlay on desktop */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B1B16]/80 via-[#2B1B16]/25 to-transparent p-2.5 sm:hidden">
                <p className="font-serif-editorial text-sm italic leading-tight text-[#F8F3EA]">
                  {item.caption}
                </p>
              </div>

              <div className="absolute inset-0 hidden flex-col justify-between bg-[#2B1B16]/0 p-5 opacity-0 transition-all duration-300 group-hover:bg-[#2B1B16]/45 group-hover:opacity-100 sm:flex">
                <div className="flex items-center justify-between">
                  <span className="bg-[#F8F3EA]/95 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#2B1B16]">
                    {item.tag}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#2B1B16]/70 text-[#F8F3EA]">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
                <p className="font-serif-editorial text-xl italic text-[#F8F3EA]">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Touch Swipe Support */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#2B1B16]/96 p-4 sm:p-8"
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery viewer"
              className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#E9D8C3]/30 text-[#F8F3EA] transition-colors hover:border-[#A65332] hover:bg-[#A65332] sm:top-5 sm:right-5 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Desktop Side Arrows */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photograph"
              className="absolute left-5 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#E9D8C3]/30 bg-[#2B1B16]/60 text-[#F8F3EA] transition-colors hover:border-[#A65332] hover:bg-[#A65332] sm:inline-flex cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photograph"
              className="absolute right-5 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#E9D8C3]/30 bg-[#2B1B16]/60 text-[#F8F3EA] transition-colors hover:border-[#A65332] hover:bg-[#A65332] sm:inline-flex cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Image & Caption */}
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[82vh] w-full max-w-4xl flex-col items-center"
            >
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[68vh] w-auto max-w-full object-contain shadow-2xl sm:max-h-[76vh]"
              />
              <div className="mt-4 flex w-full items-center justify-between gap-4 text-[#E9D8C3] sm:mt-5">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C58B36]">
                    {activeItem.tag}
                  </span>
                  <p className="font-serif-editorial text-lg italic text-[#F8F3EA] sm:text-2xl">
                    {activeItem.caption}
                  </p>
                </div>
                <span className="shrink-0 text-xs tracking-[0.2em] text-[#E9D8C3]/65">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(GALLERY_ITEMS.length).padStart(2, '0')}
                </span>
              </div>

              {/* Mobile Bottom Prev/Next Controls */}
              <div className="mt-5 flex w-full items-center justify-between gap-4 sm:hidden">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 border border-[#E9D8C3]/30 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F8F3EA]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 border border-[#E9D8C3]/30 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F8F3EA]"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
