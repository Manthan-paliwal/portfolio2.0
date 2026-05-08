"use client";

import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";

export default function Projects() {
  const { projects } = resumeData;

  return (
    <section id="projects" className="py-[60px]">
      <div className="max-w-[1200px] mx-auto px-5">
        <h2 className="section-title">My Projects</h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-[60px]"
        >
          {projects.map((project) => (
            <div key={project.title} className="project-card">
              {/* Project Image Placeholder */}
              <div className="w-full h-[200px] bg-gradient-to-br from-[var(--bg-1)] to-[var(--card-bg)] flex items-center justify-center">
                <span className="text-[var(--accent)] text-4xl font-bold opacity-30">
                  {project.title.charAt(0)}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-[var(--text)] mb-4 text-xl font-semibold">
                  {project.title}
                </h3>
                <p className="text-[var(--muted-text)] mb-5 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-[rgba(255,56,56,0.1)] text-[var(--accent)] px-3 py-1 rounded-[15px] text-sm border border-[rgba(255,56,56,0.3)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={project.demo}
                    className="text-[var(--accent)] no-underline font-medium transition-all duration-300 px-4 py-2 border border-[var(--accent)] rounded-md hover:bg-[var(--accent)] hover:text-white"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent)] no-underline font-medium transition-all duration-300 px-4 py-2 border border-[var(--accent)] rounded-md hover:bg-[var(--accent)] hover:text-white"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
