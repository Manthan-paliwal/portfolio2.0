"use client";

import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";
import {
  Code2,
  Shield,
  Brain,
  Wrench,
  Users,
} from "lucide-react";
import { useState } from "react";

type SkillCategory = "programming" | "cybersecurity" | "ai" | "tools";

const categoryMeta: Record<
  SkillCategory,
  { icon: React.ReactNode; label: string; color: string; gradient: string }
> = {
  programming: {
    icon: <Code2 className="w-5 h-5" />,
    label: "Programming",
    color: "text-cyan-400",
    gradient: "from-cyan-500 to-blue-500",
  },
  cybersecurity: {
    icon: <Shield className="w-5 h-5" />,
    label: "Cybersecurity",
    color: "text-green-400",
    gradient: "from-green-500 to-emerald-500",
  },
  ai: {
    icon: <Brain className="w-5 h-5" />,
    label: "AI & Intelligence",
    color: "text-violet-400",
    gradient: "from-violet-500 to-purple-500",
  },
  tools: {
    icon: <Wrench className="w-5 h-5" />,
    label: "Tools & Automation",
    color: "text-amber-400",
    gradient: "from-amber-500 to-orange-500",
  },
};

function SkillBar({
  name,
  level,
  gradient,
  delay,
}: {
  name: string;
  level: number;
  gradient: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
          {name}
        </span>
        <span className="text-xs text-gray-500">{level}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
          className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { skills } = resumeData;
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("programming");

  const categories = Object.keys(categoryMeta) as SkillCategory[];

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 bg-[#0a0a0f]"
    >
      {/* Subtle background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.05),transparent_50%)]" />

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
            Skills
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Technical Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => {
            const meta = categoryMeta[cat];
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? `bg-white/10 text-white border border-white/20 shadow-lg`
                    : `text-gray-400 border border-white/5 hover:border-white/10 hover:text-gray-300 hover:bg-white/5`
                }`}
              >
                <span className={activeCategory === cat ? meta.color : ""}>
                  {meta.icon}
                </span>
                {meta.label}
              </button>
            );
          })}
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Active Category Skills */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-5 p-6 rounded-2xl border border-white/5 bg-white/[0.02]"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2 rounded-lg bg-gradient-to-r ${categoryMeta[activeCategory].gradient} text-white`}>
                {categoryMeta[activeCategory].icon}
              </div>
              <h3 className="text-lg font-semibold text-white">
                {categoryMeta[activeCategory].label}
              </h3>
            </div>
            {skills[activeCategory].map((skill, i) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
                gradient={categoryMeta[activeCategory].gradient}
                delay={i * 0.08}
              />
            ))}
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-gradient-to-r from-pink-500 to-rose-500 text-white">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-white">Soft Skills</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {skills.soft.map((skill, i) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.06 }}
                  className="px-4 py-3 rounded-xl border border-white/5 bg-white/[0.02] text-sm text-gray-300 hover:border-violet-500/30 hover:bg-violet-500/5 hover:text-white transition-all duration-300 text-center"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* All Skills Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {categories.map((cat, i) => {
            const meta = categoryMeta[cat];
            const catSkills = skills[cat];
            return (
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                onClick={() => {
                  setActiveCategory(cat);
                  document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="cursor-pointer group p-5 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300"
              >
                <div className={`p-2 rounded-lg bg-gradient-to-r ${meta.gradient} text-white w-fit mb-3`}>
                  {meta.icon}
                </div>
                <h4 className="text-white font-semibold mb-2">{meta.label}</h4>
                <p className="text-sm text-gray-500">
                  {catSkills.map((s) => s.name).join(" · ")}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
