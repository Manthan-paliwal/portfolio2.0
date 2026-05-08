"use client";

import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";

export default function About() {
  const { aboutText, skills, codeBlock } = resumeData;

  return (
    <section id="about" className="py-[60px]">
      <div className="max-w-[1200px] mx-auto px-5">
        <h2 className="section-title">About Me</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mt-[60px]">
          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <p className="mb-5 leading-loose text-[var(--muted-text)] text-lg">
              {aboutText}
            </p>
            <div className="mt-8">
              <h3 className="text-[var(--text)] mb-5 text-xl font-semibold">
                Skills & Technologies
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Code Animation Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="flex justify-center items-center"
          >
            <div className="bg-black/50 border border-[rgba(255,56,56,0.3)] rounded-xl p-8 font-mono text-lg text-[var(--accent)] shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
              <div className="mb-2">const developer = {"{"}</div>
              <div className="mb-2 ml-5">name: &apos;{codeBlock.name}&apos;,</div>
              <div className="mb-2 ml-5">role: &apos;{codeBlock.role}&apos;,</div>
              <div className="mb-2 ml-5">
                passion: &apos;{codeBlock.passion}&apos;
              </div>
              <div>{"}"}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
