"use client";

import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";
import { User, Target, Zap } from "lucide-react";

export default function About() {
  const { about, careerSummary, careerInterest } = resumeData;

  const highlights = [
    {
      icon: <User className="w-5 h-5" />,
      label: "Background",
      value: "BCA Final Year Student",
    },
    {
      icon: <Target className="w-5 h-5" />,
      label: "Focus",
      value: "Cybersecurity & Agentic AI",
    },
    {
      icon: <Zap className="w-5 h-5" />,
      label: "Passion",
      value: "Building Secure & Smart Systems",
    },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium uppercase tracking-widest text-violet-400 mb-3 block">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Get to Know Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 space-y-6"
          >
            <p className="text-gray-300 text-lg leading-relaxed">{about}</p>
            <p className="text-gray-400 leading-relaxed">{careerSummary}</p>
            <div className="mt-6 p-5 rounded-xl border border-violet-500/20 bg-violet-500/5">
              <p className="text-sm text-violet-300 font-medium mb-1">
                Career Interest
              </p>
              <p className="text-gray-300">{careerInterest}</p>
            </div>
          </motion.div>

          {/* Highlights Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2 space-y-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="group flex items-start gap-4 p-5 rounded-xl border border-white/5 bg-white/[0.02] hover:border-violet-500/30 hover:bg-violet-500/5 transition-all duration-300"
              >
                <div className="p-3 rounded-lg bg-violet-500/10 text-violet-400 group-hover:bg-violet-500/20 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">{item.label}</p>
                  <p className="text-white font-medium">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
