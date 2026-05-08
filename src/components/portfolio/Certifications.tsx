"use client";

import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";
import { Award, Heart } from "lucide-react";

export default function Certifications() {
  const { certifications, achievements } = resumeData;

  return (
    <section
      id="certifications"
      className="relative py-24 sm:py-32 bg-[#0a0a0f]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.04),transparent_50%)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium uppercase tracking-widest text-violet-400 mb-3 block">
            Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Certifications & Achievements
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Certifications */}
          <div className="lg:col-span-2">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="text-lg font-semibold text-white mb-6 flex items-center gap-2"
            >
              <Award className="w-5 h-5 text-violet-400" />
              Certifications
            </motion.h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group p-5 rounded-xl border border-white/5 bg-white/[0.02] hover:border-violet-500/30 hover:bg-violet-500/5 transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 p-1.5 rounded-md bg-violet-500/10 text-violet-400 shrink-0">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors leading-snug">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        {cert.issuer} · {cert.year}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements / Leadership */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="text-lg font-semibold text-white mb-6 flex items-center gap-2"
            >
              <Heart className="w-5 h-5 text-pink-400" />
              Leadership & Volunteering
            </motion.h3>
            <div className="space-y-4">
              {achievements.map((ach, i) => (
                <motion.div
                  key={ach.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="group p-5 rounded-xl border border-white/5 bg-white/[0.02] hover:border-pink-500/30 hover:bg-pink-500/5 transition-all duration-300"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 font-medium">
                      {ach.year}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-white group-hover:text-pink-300 transition-colors">
                    {ach.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">{ach.description}</p>
                </motion.div>
              ))}
            </div>

            {/* GitHub Stats Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="mt-6 p-5 rounded-xl border border-white/5 bg-white/[0.02] text-center"
            >
              <p className="text-sm text-gray-400 mb-3">GitHub Activity</p>
              <div className="flex items-center justify-center gap-6">
                <div>
                  <p className="text-2xl font-bold text-white">4</p>
                  <p className="text-xs text-gray-500">Repositories</p>
                </div>
                <div className="w-px h-10 bg-white/10" />
                <div>
                  <p className="text-2xl font-bold text-violet-400">Active</p>
                  <p className="text-xs text-gray-500">Contributor</p>
                </div>
              </div>
              <a
                href={resumeData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-xs text-violet-400 hover:text-violet-300 transition-colors"
              >
                View Profile →
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
