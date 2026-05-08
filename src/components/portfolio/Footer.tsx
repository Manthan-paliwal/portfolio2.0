"use client";

import { resumeData } from "@/data/resume";
import { GitBranch, Mail, Heart } from "lucide-react";

export default function Footer() {
  const { name, email, github, linkedin } = resumeData;
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#06060a] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              {name}
            </h3>
            <p className="text-sm text-gray-500">
              Cybersecurity & AI Automation Engineer
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-2">
            <span className="text-sm text-gray-400 font-medium mb-1">
              Quick Links
            </span>
            {["About", "Skills", "Projects", "Experience", "Contact"].map(
              (link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm text-gray-500 hover:text-white transition-colors"
                >
                  {link}
                </a>
              )
            )}
          </div>

          {/* Socials */}
          <div className="flex flex-col gap-2">
            <span className="text-sm text-gray-400 font-medium mb-1">
              Connect
            </span>
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"
            >
              <GitBranch size={16} />
              GitHub
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              LinkedIn
            </a>
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"
            >
              <Mail size={16} />
              Email
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            &copy; {year} {name}. All rights reserved.
          </p>
          <p className="text-xs text-gray-700 flex items-center gap-1">
            Built with <Heart size={12} className="text-violet-500" /> using
            Next.js & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
