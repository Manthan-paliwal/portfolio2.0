"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";

export default function Hero() {
  const { heroGreeting, typingPhrases, heroQuote, resumeUrl, github, linkedin } = resumeData;
  const [displayText, setDisplayText] = useState("");
  const phraseIndexRef = useRef(0);
  const charIndexRef = useRef(0);
  const isDeletingRef = useRef(false);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    function tick() {
      const currentPhrase = typingPhrases[phraseIndexRef.current];
      const ci = charIndexRef.current;
      const del = isDeletingRef.current;
      let speed = 100;

      if (del) {
        charIndexRef.current = ci - 1;
        setDisplayText(currentPhrase.substring(0, ci - 1));
        speed = 50;
      } else {
        charIndexRef.current = ci + 1;
        setDisplayText(currentPhrase.substring(0, ci + 1));
        speed = 100;
      }

      if (!del && ci === currentPhrase.length) {
        isDeletingRef.current = true;
        speed = 2000;
      } else if (del && ci === 0) {
        isDeletingRef.current = false;
        phraseIndexRef.current = (phraseIndexRef.current + 1) % typingPhrases.length;
        speed = 500;
      }

      timeoutId = setTimeout(tick, speed);
    }

    tick();
    return () => clearTimeout(timeoutId);
  }, [typingPhrases]);

  return (
    <section id="home" className="min-h-screen flex items-center py-20 pt-[80px]">
      <div className="max-w-[1200px] mx-auto px-5 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <p className="text-[var(--muted-text)] text-lg mb-4">{heroGreeting}</p>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold mb-5 leading-tight">
              <span>{displayText}</span>
              <span className="text-[var(--accent)] animate-[blink_1s_infinite]">|</span>
            </h1>
            <p className="text-[var(--muted-text)] text-lg mb-9">{heroQuote}</p>
            <div className="flex gap-5 mb-10">
              <a
                href={resumeUrl}
                download
                className="glow-genz-button inline-block"
              >
                Download CV
              </a>
            </div>
            <div className="flex gap-[15px]">
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-circle"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-circle"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Solar System Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex justify-center"
          >
            <div className="relative w-[350px] h-[350px] sm:w-[500px] sm:h-[500px] flex items-center justify-center">
              {/* Sun Core */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] sm:w-[168px] sm:h-[168px] rounded-full border-4 border-[#FFD700] cursor-pointer overflow-hidden transition-transform duration-300 hover:scale-110"
                style={{ animation: "sunGlow 3s ease-in-out infinite alternate" }}
              >
                <div className="w-full h-full rounded-full bg-gradient-to-br from-[var(--accent)] to-[#FFD700] flex items-center justify-center">
                  <span className="text-white font-bold text-2xl sm:text-3xl">MP</span>
                </div>
              </div>

              {/* Orbit Icons */}
              {resumeData.orbitIcons.map((icon, index) => {
                const startAngle = (index * 360) / resumeData.orbitIcons.length;
                const radius = 120 + index * 40;
                const duration = 15 + index * 3;
                const direction = index % 2 === 0 ? "normal" : "reverse";

                return (
                  <div
                    key={icon.name}
                    className="absolute top-1/2 left-1/2 w-[40px] h-[40px] sm:w-[48px] sm:h-[48px] rounded-full cursor-pointer transition-all duration-300 hover:scale-125 hover:shadow-[0_0_10px_rgba(255,56,56,0.5)]"
                    style={{
                      animation: `orbit${index} ${duration}s linear infinite ${direction}`,
                    }}
                  >
                    <img
                      src={icon.src}
                      alt={icon.alt}
                      className="w-full h-full rounded-full object-contain"
                      loading="lazy"
                    />
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Inject orbit keyframes */}
      <style jsx>{`
        ${resumeData.orbitIcons
          .map(
            (icon, index) => {
              const startAngle = (index * 360) / resumeData.orbitIcons.length;
              const radius = 120 + index * 40;
              return `
            @keyframes orbit${index} {
              from {
                transform: rotate(${startAngle}deg) translateX(${radius}px) rotate(-${startAngle}deg);
              }
              to {
                transform: rotate(${startAngle + 360}deg) translateX(${radius}px) rotate(-${startAngle + 360}deg);
              }
            }
          `;
            }
          )
          .join("")}
      `}</style>
    </section>
  );
}
