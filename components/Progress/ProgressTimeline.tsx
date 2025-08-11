"use client";

import { motion, useAnimation, useInView, Variants  } from "framer-motion";
import { useRef, useEffect } from "react";

type Step = {
  number: string;
  title: string;
  description: string;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Discussion and Planning",
    description: "Everything starts with a thorough discussion of the client's goals and requirements.",
  },
  {
    number: "02",
    title: "Design and Mock-Up",
    description: "Based on this, our designer creates the initial mock-up.",
  },
  {
    number: "03",
    title: "Development and MVP",
    description: "Development begins in parallel with refining the mock-up. If the client prefers.",
  },
  {
    number: "04",
    title: "Development and MVP",
    description: "Everything starts with a thorough discussion of the client's goals and requirements.",
  },
  {
    number: "05",
    title: "Launch and Support",
    description: "Development begins in parallel with refining the mock-up. If the client prefers, we can...",
  },
];

const StepCard = ({ step, isLeft }: { step: Step; isLeft: boolean }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-100px 0px -100px 0px" }); // trigger varem
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      controls.start("hidden"); // ⬅️ Fade-out kui ei ole enam in-view
    }
  }, [isInView, controls]);

  const variants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1], // <-- Bezier curve (easeOut)
    },
  },
};

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={variants}
      className={`flex justify-${isLeft ? "start" : "end"} w-full relative`}
    >
      <div className={`w-1/2 ${isLeft ? "pr-10 text-right" : "pl-10 text-left"}`}>
        <div className="bg-black p-6 rounded-md border border-gray-800 relative z-10 shadow-xl">
          <div className="text-white font-bold text-xl mb-1">{step.title}</div>
          <div className="text-gray-400 text-sm">{step.description}</div>
        </div>
      </div>

      <div className="absolute left-1/2 transform -translate-x-1/2 bg-black border border-white rounded-full w-14 h-14 flex items-center justify-center text-white font-mono text-lg z-20">
        {step.number}
      </div>
    </motion.div>
  );
};


export default function ProgressTimeline() {
  return (
    <div className="relative max-w-6xl mx-auto py-32 px-4 mb-80">
      {/* Keskjoon */}
      <div className="border-l border-gray-600 absolute h-full left-1/2 transform -translate-x-1/2" />

      {/* Timeline-i sammud */}
      <div className="space-y-48">
        {steps.map((step, index) => (
          <StepCard key={step.number} step={step} isLeft={index % 2 === 0} />
        ))}
      </div>
    </div>
  );
}
