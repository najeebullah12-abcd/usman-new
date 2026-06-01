import { useScroll, useTransform } from "framer-motion";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function DNAHelix() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const translateY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 0.98]);

  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
        const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
        setMouseX(x);
        setMouseY(y);
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full flex items-center justify-center">
      <div className="absolute w-[80%] h-[80%] bg-white rounded-full blur-[80px] opacity-60" />

      <motion.div
        style={{ rotateY, scale }}
        className="relative w-full max-w-[520px] aspect-square glow-cyan rounded-full overflow-hidden border border-white/50 shadow-2xl"
      >
        {/* Animated inner glow */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0, 224, 255, 0.15) 0%, rgba(0, 53, 197, 0.1) 40%, transparent 70%)",
          }}
        />

        {/* SVG DNA Helix Illustration */}
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full opacity-90"
          style={{ transform: `perspective(1000px) rotateX(${mouseY * 15}deg) rotateY(${mouseX * 15}deg)` }}
        >
          <defs>
            <linearGradient id="dnaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0035c5" />
              <stop offset="50%" stopColor="#00e0ff" />
              <stop offset="100%" stopColor="#0035c5" />
            </linearGradient>
            <radialGradient id="coreGlow">
              <stop offset="0%" stopColor="#a5eeff" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#a5eeff" stopOpacity="0" />
            </radialGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background data points */}
          {[...Array(40)].map((_, i) => {
            const angle = (i / 40) * Math.PI * 2;
            const radius = 120 + (i % 5) * 10;
            const cx = 200 + Math.cos(angle) * radius;
            const cy = 200 + Math.sin(angle) * radius;
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={1 + (i % 3)}
                fill="#00e0ff"
                opacity={0.3}
                className="animate-particle-1"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            );
          })}

          {/* Helix strands */}
          <g filter="url(#glow)">
            {/* Left helix strand */}
            <path
              d="M 200 40 C 260 80, 140 140, 200 200 C 260 260, 140 320, 200 360"
              stroke="url(#dnaGrad)"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            {/* Right helix strand */}
            <path
              d="M 200 40 C 140 80, 260 140, 200 200 C 140 260, 260 320, 200 360"
              stroke="url(#dnaGrad)"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </g>

          {/* Cross links (rungs) */}
          <g filter="url(#glow)">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const y = 60 + i * 40;
              const phase = i % 2;
              const xOffset = phase === 0 ? 40 : -40;
              const opacity = 0.5 + (i % 3) * 0.15;
              return (
                <line
                  key={i}
                  x1={200 - xOffset - 20}
                  y1={y}
                  x2={200 - xOffset + 20}
                  y2={y}
                  stroke="#00e0ff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity={opacity}
                />
              );
            })}
          </g>

          {/* Node circles */}
          <g filter="url(#glow)">
            {[
              [200, 40],
              [260, 80],
              [140, 140],
              [200, 200],
              [260, 260],
              [140, 320],
              [200, 360],
            ].map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="6"
                fill="#ffffff"
                stroke="url(#dnaGrad)"
                strokeWidth="2"
              />
            ))}
          </g>

          {/* Core glow */}
          <circle cx="200" cy="200" r="80" fill="url(#coreGlow)" />
        </svg>

        {/* Pulsing overlay */}
        <div className="absolute inset-0 rounded-full opacity-30 animate-pulse-core pointer-events-none" />
      </motion.div>

      {/* Floating Data Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="absolute top-[15%] right-[5%] glass-panel rounded-xl p-4 flex items-center gap-3 shadow-lg hover:scale-105 transition-transform cursor-pointer"
        style={{ transform: translateY }}
      >
        <div className="w-10 h-10 rounded-full bg-[rgba(0,224,255,0.15)] flex items-center justify-center">
          <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C7 2 3 6 3 11c0 5 9 11 9 11s9-6 9-11c0-5-4-9-9-9zm0 4a5 5 0 015 5 5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5zm0 2a3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3z" />
          </svg>
        </div>
        <div>
          <div className="font-label-sm text-xs text-on-surface-variant uppercase tracking-widest">
            Real-time Data
          </div>
          <div className="font-headline-md text-base font-bold text-on-surface">Precision Metrics</div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="absolute bottom-[15%] left-[5%] glass-panel rounded-xl p-4 flex items-center gap-3 shadow-lg hover:scale-105 transition-transform cursor-pointer"
      >
        <div className="w-10 h-10 rounded-full bg-[rgba(0,71,255,0.1)] flex items-center justify-center">
          <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
          </svg>
        </div>
        <div>
          <div className="font-label-sm text-xs text-on-surface-variant uppercase tracking-widest">
            Privacy First
          </div>
          <div className="font-headline-md text-base font-bold text-on-surface">HIPAA Compliant</div>
        </div>
      </motion.div>
    </div>
  );
}
