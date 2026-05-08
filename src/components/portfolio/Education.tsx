"use client";

import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";
import { GraduationCap, BookOpen } from "lucide-react";

export default function Education() {
  const { education } = resumeData;

  return (
    <section id="education" className="relative py-24 sm:py-32 bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,rgba(6,182,212,0.04),transparent_50%)]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium uppercase tracking-widest text-cyan-400 mb-3 block">
            Education
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Academic Background
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-violet-500 mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-8">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-cyan-500/30 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                {/* Icon */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 text-cyan-400 group-hover:from-cyan-500/30 group-hover:to-violet-500/30 transition-all duration-300">
                  <GraduationCap className="w-8 h-8" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <h3 className="text-xl font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {edu.degree}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>

                  <p className="text-violet-400 font-medium mb-1">
                    {edu.institution}
                  </p>
                  <p className="text-gray-500 text-sm mb-4">{edu.period}</p>

                  {/* Coursework */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-400 font-medium">
                        Relevant Coursework
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="text-xs px-3 py-1.5 rounded-lg border border-white/5 bg-white/[0.02] text-gray-300 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all duration-300"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
