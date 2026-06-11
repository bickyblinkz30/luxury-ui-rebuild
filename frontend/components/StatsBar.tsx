"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { statsData } from "@/lib/tokens";

function useCountUp(target: number, active: boolean, duration = 1800) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const steps = 60;
    const step  = target / steps;
    const ms    = duration / steps;
    const id    = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(id);
      } else {
        setCount(Math.floor(start));
      }
    }, ms);
    return () => clearInterval(id);
  }, [active, target, duration]);

  return count;
}

function StatItem({
  value,
  label,
  icon,
  delay,
  active,
}: {
  value: number;
  label: string;
  icon: string;
  delay: number;
  active: boolean;
}) {
  const count = useCountUp(value, active, 1600 + delay * 200);

  return (
    <motion.div
      className="flex flex-col items-center text-center group"
      initial={{ opacity: 0, y: 30 }}
      animate={active ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: delay * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="w-16 h-16 mb-4 flex items-center justify-center border border-white/10
                      group-hover:border-white/30 transition-colors duration-300 bg-white/3">
        <span className="text-2xl">{icon}</span>
      </div>
      <div className="text-4xl font-black text-white mb-1 tabular-nums">
        {count.toLocaleString()}
        {value >= 1000 ? "" : ""}
      </div>
      <div className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/40">
        {label}
      </div>
    </motion.div>
  );
}

export default function StatsBar() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="bg-[#26282B] border-y border-white/10">
      <div className="container-luxury py-[50px]">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {statsData.map((stat, i) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              label={stat.label}
              icon={stat.icon}
              delay={i}
              active={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
