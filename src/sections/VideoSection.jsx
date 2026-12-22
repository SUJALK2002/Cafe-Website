import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { CAFE_INFO, ASSETS } from '../config/cafeData';
import SectionHeading from '../components/SectionHeading';

export default function VideoSection() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  return (
    <section className="relative overflow-hidden bg-[#2B1B16] py-16 text-[#F8F3EA] sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Narrative Side */}
          <div className="lg:col-span-5">
            <SectionHeading
              theme="dark"
              label="Behind The Espresso Bar"
              lines={['CRAFTED WITH CARE.', 'SERVED WITH LOVE.']}
              subtitle="Every pour begins with patience, precision, and warmth — from the first hiss of espresso extraction to the moment your cup reaches the table."
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-10 flex items-center gap-4 border-t border-[#E9D8C3]/15 pt-7"
            >
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause coffee film' : 'Play coffee film'}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#E9D8C3]/40 bg-[#A65332]/20 text-[#F8F3EA] transition-all duration-300 hover:border-[#A65332] hover:bg-[#A65332] cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" fill="currentColor" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4" fill="currentColor" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#E9D8C3]/25 text-[#E9D8C3] transition-colors hover:border-[#C58B36] hover:text-[#F8F3EA] cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" strokeWidth={1.6} />
                ) : (
                  <Volume2 className="h-4 w-4" strokeWidth={1.6} />
                )}
              </button>

              <div className="ml-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C58B36]">
                  MIORA Film
                </p>
                <p className="text-xs text-[#E9D8C3]/70">
                  {isPlaying ? 'Playing Espresso Preparation' : 'Paused'}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Cinematic Framed Video Presentation (distinct from full-bleed hero) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-7"
          >
            <div className="relative overflow-hidden border border-[#E9D8C3]/15 bg-[#1D120F] p-2 sm:p-3">
              <div className="relative overflow-hidden aspect-[4/4] sm:aspect-[16/10]">
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={ASSETS.interiorBarStairs}
                  onClick={togglePlay}
                  className="h-full w-full cursor-pointer object-cover object-bottom scale-[1.04]"
                >
                  <source src={CAFE_INFO.heroVideo} type="video/mp4" />
                </video>

                {/* Subtle vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B1B16]/50 via-transparent to-[#2B1B16]/20" />

                {/* Minimal corner caption */}
                <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.26em] text-[#F8F3EA]/85">
                  <span>Espresso Extraction</span>
                  <span className="text-[#C58B36]">Fresh Daily</span>
                </div>
              </div>
            </div>

            {/* Decorative accent line */}
            <div className="pointer-events-none absolute -top-3 -right-3 hidden h-24 w-24 border-t border-r border-[#C58B36]/40 sm:block" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
