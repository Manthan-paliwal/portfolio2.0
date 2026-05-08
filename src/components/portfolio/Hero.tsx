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

  // Orbit configuration for each tech icon
  // Each icon orbits at a different radius, speed, and starting angle
  const orbits = [
    { icon: resumeData.orbitIcons[0], radius: 70, duration: 8,  startAngle: 0,   size: 40, label: "Python" },
    { icon: resumeData.orbitIcons[1], radius: 100, duration: 12, startAngle: 72,  size: 36, label: "C" },
    { icon: resumeData.orbitIcons[2], radius: 130, duration: 16, startAngle: 144, size: 38, label: "C++" },
    { icon: resumeData.orbitIcons[3], radius: 100, duration: 10, startAngle: 216, size: 36, label: "Java" },
    { icon: resumeData.orbitIcons[4], radius: 130, duration: 18, startAngle: 288, size: 34, label: "Linux" },
    { icon: resumeData.orbitIcons[5], radius: 70, duration: 14, startAngle: 180, size: 34, label: "Git" },
  ];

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

          {/* Solar System — Orbiting Icons around glowing MP sun */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex justify-center"
          >
            <div className="relative w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] lg:w-[500px] lg:h-[500px] flex items-center justify-center">
              {/* Orbit Ring Visuals */}
              {[70, 100, 130].map((r, i) => (
                <div
                  key={`ring-${i}`}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    width: r * 2,
                    height: r * 2,
                    border: `1px solid rgba(255, 56, 56, ${0.06 + i * 0.03})`,
                    boxShadow: `0 0 ${4 + i * 2}px rgba(255, 56, 56, ${0.02 + i * 0.01})`,
                  }}
                />
              ))}

              {/* Sun Core with "MP" — pulsing glow */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                animate={{
                  boxShadow: [
                    "0 0 30px rgba(255,215,0,0.5), 0 0 60px rgba(255,215,0,0.25), 0 0 90px rgba(255,215,0,0.1), inset 0 0 20px rgba(255,215,0,0.3)",
                    "0 0 50px rgba(255,215,0,0.8), 0 0 100px rgba(255,215,0,0.4), 0 0 150px rgba(255,215,0,0.15), inset 0 0 30px rgba(255,215,0,0.5)",
                    "0 0 30px rgba(255,215,0,0.5), 0 0 60px rgba(255,215,0,0.25), 0 0 90px rgba(255,215,0,0.1), inset 0 0 20px rgba(255,215,0,0.3)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="w-[90px] h-[90px] sm:w-[120px] sm:h-[120px] lg:w-[140px] lg:h-[140px] rounded-full border-[3px] border-[#FFD700] cursor-pointer overflow-hidden transition-transform duration-300 hover:scale-110">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-[#FFD700] via-[var(--accent)] to-[#FF5C5C] flex items-center justify-center">
                    <span className="text-white font-bold text-xl sm:text-2xl lg:text-3xl drop-shadow-lg select-none">
                      MP
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Orbiting Tech Icons */}
              {orbits.map((orbit, index) => (
                <motion.div
                  key={orbit.icon.name}
                  className="absolute top-1/2 left-1/2 z-20"
                  style={{
                    width: orbit.size,
                    height: orbit.size,
                    marginLeft: -orbit.size / 2,
                    marginTop: -orbit.size / 2,
                  }}
                  animate={{
                    rotate: [orbit.startAngle, orbit.startAngle + 360],
                  }}
                  transition={{
                    duration: orbit.duration,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  {/* Counter-rotate to keep icon upright */}
                  <motion.div
                    className="w-full h-full"
                    animate={{
                      rotate: [0, -360],
                    }}
                    transition={{
                      duration: orbit.duration,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    {/* Translate outward to orbit radius */}
                    <motion.div
                      className="w-full h-full rounded-full bg-black/70 border-2 border-[rgba(255,56,56,0.4)] flex items-center justify-center cursor-pointer backdrop-blur-sm"
                      style={{
                        transform: `translateX(${orbit.radius}px)`,
                      }}
                      whileHover={{
                        scale: 1.3,
                        borderColor: "rgba(255, 56, 56, 0.9)",
                        boxShadow: "0 0 20px rgba(255, 56, 56, 0.6), 0 0 40px rgba(255, 56, 56, 0.3)",
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      <img
                        src={orbit.icon.src}
                        alt={orbit.icon.alt}
                        className="w-[55%] h-[55%] object-contain pointer-events-none select-none"
                        loading="lazy"
                      />
                    </motion.div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
