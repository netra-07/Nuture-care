"use client"
import { useState, useEffect, useRef } from "react";

const benefits = [
  { url: "/healthcheckup.png", text: "Free Checkups", desc: "Regular health assessments at no cost", index: "01" },
  { url: "/growthtracking.png", text: "Growth Tracking", desc: "Monitor developmental milestones", index: "02" },
  { url: "/nutrition.png", text: "Nutrition", desc: "Complete immunization schedule", index: "03" },
  { url: "/riskanalysis.png", text: "Risk Detection", desc: "Early identification of concerns", index: "04" },
];

const Benifit = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-black min-h-screen flex items-center justify-center px-6 py-20">
      <div ref={ref} className="w-full max-w-5xl">

        {/* Header — matches stats style */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-6 h-px bg-white/40" />
            <p className="text-xs font-medium tracking-[0.3em] uppercase text-white/30">
              What we offer
            </p>
          </div>
          <h2 className="text-5xl font-black text-white tracking-tight leading-tight">
            Free Monitoring <br />
            <span className="text-white/20">for children (0 – 4 years)</span>
          </h2>
        </div>

        {/* Top divider */}
        <div className="w-full h-px bg-white/10 mb-8" />

        {/* Cards grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {benefits.map((b, i) => (
            <BenefitCard
              key={b.text}
              {...b}
              delay={i * 120}
              visible={visible}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-8">
          <p className="text-white/20 text-xs tracking-wide">
            All services provided at no cost to families
          </p>
          <div className="w-6 h-px bg-white/20" />
        </div>

      </div>
    </div>
  );
};

export default Benifit;

const BenefitCard = ({
  url,
  text,
  desc,
  index,
  delay,
  visible,
}: {
  url: string;
  text: string;
  desc: string;
  index: string;
  delay: number;
  visible: boolean;
}) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(t);
  }, [visible, delay]);

  return (
    <div
      className={`group relative h-96 rounded-none overflow-hidden cursor-pointer transition-all duration-700 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <img
        src={url}
        alt={text}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 grayscale group-hover:grayscale-0"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10 group-hover:from-black/90 group-hover:via-black/20 transition-all duration-500" />

      <span className="absolute top-4 right-4 text-6xl font-black text-white/[0.06] select-none leading-none group-hover:text-white/[0.1] transition-all duration-500">
        {index}
      </span>

      <div className="absolute top-0 left-0 h-px w-8 bg-white/50 group-hover:w-full transition-all duration-500 ease-out" />

      <div className="absolute bottom-0 left-0 right-0 p-6 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <p className="text-xs font-medium tracking-[0.25em] uppercase text-white/30 mb-2">
          {index}
        </p>
        <span className="block text-xl font-black text-white tracking-tight leading-tight mb-2">
          {text}
        </span>
        <span className="block text-xs text-white/40 font-light tracking-wide opacity-0 max-h-0 overflow-hidden transition-all duration-400 group-hover:opacity-100 group-hover:max-h-10">
          {desc}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10 group-hover:bg-white/30 transition-all duration-500" />
    </div>
  );
};