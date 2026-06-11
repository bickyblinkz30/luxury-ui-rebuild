"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { slidesData } from "@/lib/tokens";

const AUTOPLAY_INTERVAL = 5000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = slidesData.length;

  const go = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  const prev = () => go((current - 1 + total) % total);
  const next = useCallback(() => go((current + 1) % total), [current, go, total]);

  useEffect(() => {
    const id = setInterval(next, AUTOPLAY_INTERVAL);
    return () => clearInterval(id);
  }, [next]);

  const variants = {
    enter:  (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit:   (dir: number) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0 }),
  };

  return (
    <section className="relative h-screen overflow-hidden bg-[#26282B]">
      {/* ── Slides ── */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute inset-0"
        >
          {/* Background image — dark gradient overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slidesData[current].image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" />

          {/* Slide content */}
          <div className="relative h-full container-luxury flex flex-col justify-center pt-44">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="max-w-2xl"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-white/50 font-semibold mb-4">
                SOCAR Petroleum
              </p>
              <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-black leading-[1.05] text-white mb-4 text-balance">
                {slidesData[current].title}
              </h1>
              <p className="text-lg font-light text-white/70 mb-8 max-w-lg">
                {slidesData[current].subtitle}
              </p>
              <a href="#about" className="btn-luxury">
                Explore More
              </a>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* ── Slide counter ── */}
      <div className="absolute bottom-8 left-0 right-0 container-luxury flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-3xl font-black text-white tabular-nums">
            {String(current + 1).padStart(2, "0")}
          </span>
          <div className="w-12 h-px bg-white/30" />
          <span className="text-sm font-light text-white/40 tabular-nums">
            {String(total).padStart(2, "0")}
          </span>
        </div>

        {/* Progress dots */}
        <div className="hidden md:flex items-center gap-2">
          {slidesData.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className={`transition-all duration-400 ${
                i === current
                  ? "w-8 h-0.5 bg-white"
                  : "w-2 h-0.5 bg-white/30 hover:bg-white/60"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Prev / Next */}
        <div className="flex items-center gap-2">
          <button
            onClick={prev}
            className="w-10 h-10 border border-white/20 flex items-center justify-center
                       text-white/60 hover:text-white hover:border-white/60
                       transition-all duration-300"
            aria-label="Previous slide"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={next}
            className="w-10 h-10 border border-white/20 flex items-center justify-center
                       text-white/60 hover:text-white hover:border-white/60
                       transition-all duration-300"
            aria-label="Next slide"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-medium">Scroll</span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
      </div>
    </section>
  );
}
