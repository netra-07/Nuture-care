"use client"
import { useState, useEffect, useRef } from "react";

const stats = [
  { value: 12480, label: "Children Monitored", suffix: "+", prefix: "" },
  { value: 98, label: "Success Rate", suffix: "%", prefix: "" },
  { value: 4, label: "Years of Care", suffix: " yrs", prefix: "0 –" },
  { value: 320, label: "Partner Clinics", suffix: "+", prefix: "" },
];

function useCountUp(target: number, duration: number = 2200, started: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, started]);

  return count;
}

function StatCard({
  value,
  label,
  suffix,
  prefix,
  delay,
  started,
  index,
}: {
  value: number;
  label: string;
  suffix: string;
  prefix: string;
  delay: number;
  started: boolean;
  index: number;
}) {
  const count = useCountUp(value, 2200, started);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      className={`relative flex flex-col justify-between p-8 border-r border-white/10 last:border-r-0 overflow-hidden group transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <span className="absolute -top-4 -right-2 text-[120px] font-black text-white/3 select-none leading-none group-hover:text-white/6 transition-all duration-500">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="w-8 h-px bg-white/40 mb-8 group-hover:w-full transition-all duration-500 ease-out" />

      <div className="relative z-10">
        <div className="flex items-end gap-1 leading-none">
          {prefix && (
            <span className="text-base font-light text-white/30 mb-3">{prefix}</span>
          )}
          <span className="text-6xl font-black tracking-tighter text-white">
            {count.toLocaleString()}
          </span>
          <span className="text-4xl font-black text-white/50 mb-1">{suffix}</span>
        </div>

        <p className="mt-4 text-xs font-medium tracking-[0.25em] uppercase text-white/30">
          {label}
        </p>
      </div>
    </div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6 py-20">
      <div ref={ref} className="w-full max-w-5xl">

        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-6 h-px bg-white/40" />
            <p className="text-xs font-medium tracking-[0.3em] uppercase text-white/30">
              By the numbers
            </p>
          </div>
          <h2 className="text-5xl font-black text-white tracking-tight leading-tight">
            Trusted by thousands <br />
            <span className="text-white/20">of families nationwide</span>
          </h2>
        </div>

        <div className="w-full h-px bg-white/10 mb-0" />

        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 divide-white/10 border-b border-white/10">
          {stats.map((stat, i) => (
            <StatCard
              key={stat.label}
              {...stat}
              index={i}
              delay={i * 120}
              started={started}
            />
          ))}
        </div>

        <div className="flex items-center justify-between mt-8">
          <p className="text-white/20 text-xs tracking-wide">
            Updated quarterly · Data as of 2025
          </p>
          <div className="w-6 h-px bg-white/20" />
        </div>

      </div>
    </div>
  );
}
