"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function AboutSection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative bg-[#26282B] overflow-hidden"
    >
      <div className="container-luxury py-[80px] lg:py-[120px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* ── Left: visual with pattern bg ── */}
          <motion.div
            className="relative"
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={0}
          >
            <div className="relative aspect-[5/7] overflow-hidden">
              {/* Pattern bg layer */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `repeating-linear-gradient(
                    45deg,
                    rgba(255,255,255,0.15) 0px,
                    rgba(255,255,255,0.15) 1px,
                    transparent 1px,
                    transparent 12px
                  )`,
                }}
              />
              {/* Main image placeholder */}
              <div className="w-full h-full bg-[#303236] flex items-end p-8">
                <div className="text-white/20">
                  <div className="text-6xl font-black mb-2">SP</div>
                  <div className="text-xs uppercase tracking-widest">Visual Placeholder</div>
                </div>
              </div>
            </div>

            {/* Floating stat card */}
            <motion.div
              className="absolute -bottom-6 -right-6 bg-[#303031] border border-white/10 p-6"
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={0.3}
            >
              <div className="text-4xl font-black text-white mb-1">56+</div>
              <div className="text-xs text-white/50 uppercase tracking-widest">Fuel Stations</div>
            </motion.div>
          </motion.div>

          {/* ── Right: text content ── */}
          <div className="space-y-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={0.15}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-white/40 font-semibold mb-3">
                About Us
              </p>
              <h2 className="text-[2.25rem] font-black leading-[1.1] text-white mb-2">
                "SOCAR PETROLEUM"
              </h2>
              <h3 className="text-[2rem] font-[300] leading-[1.2] text-white/60">
                Joint Stock Company
              </h3>
            </motion.div>

            <motion.p
              className="text-sm font-[600] leading-relaxed text-white/70 max-w-lg"
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={0.25}
            >
              Carries out wholesale and retail sales of petroleum products across
              the Republic of Azerbaijan through oil terminal bases and fuel filling
              stations, delivering energy where it matters most.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={0.35}
            >
              <Link
                href="/about"
                className="btn-luxury group"
              >
                Learn More
                <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
