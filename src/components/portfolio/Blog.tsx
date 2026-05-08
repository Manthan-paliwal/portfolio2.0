"use client";

import { motion } from "framer-motion";
import { BookOpen, ArrowRight } from "lucide-react";

const upcomingTopics = [
  {
    title: "Building Agentic AI Systems",
    description: "A deep dive into autonomous AI agent architectures and decision-making workflows.",
    tag: "AI & Automation",
  },
  {
    title: "Getting Started with Ethical Hacking",
    description: "Beginner's guide to cybersecurity ethics, tools, and responsible vulnerability assessment.",
    tag: "Cybersecurity",
  },
  {
    title: "Workflow Automation with n8n",
    description: "How to design event-driven automation workflows integrating AI agents for enterprise efficiency.",
    tag: "Automation",
  },
];

export default function Blog() {
  return (
    <section className="relative py-24 sm:py-32 bg-[#0a0a0f]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.03),transparent_50%)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium uppercase tracking-widest text-cyan-400 mb-3 block">
            Blog
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Coming Soon
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-violet-500 mx-auto rounded-full" />
          <p className="text-gray-400 mt-6 max-w-lg mx-auto">
            I&apos;m working on sharing my learnings in cybersecurity, agentic AI, and automation. Stay tuned for insightful articles.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upcomingTopics.map((topic, i) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-cyan-500/30 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span className="text-xs text-cyan-400 font-medium">
                  {topic.tag}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                {topic.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                {topic.description}
              </p>
              <span className="inline-flex items-center gap-1 text-xs text-gray-600">
                <ArrowRight size={12} />
                Coming soon
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
