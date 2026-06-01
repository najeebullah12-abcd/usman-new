import { motion } from "framer-motion";

export function Orbital({ size = 280 }: { size?: number }) {
  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {/* Background subtle glow */}
      <div className="absolute inset-0 bg-white rounded-full blur-[60px] opacity-60" />

      {/* Orbit 3 (Outer) */}
      <div
        className="absolute rounded-full border border-[rgba(0,53,197,0.2)] border-dashed orbit-3"
        style={{ width: size * 0.85, height: size * 0.85 }}
      />
      {/* Orbit 2 (Middle) */}
      <div
        className="absolute rounded-full border border-[rgba(0,224,255,0.3)] orbit-2"
        style={{ width: size * 0.65, height: size * 0.65, borderTopColor: "rgba(0,53,197,0.5)" }}
      />
      {/* Orbit 1 (Inner) */}
      <div
        className="absolute rounded-full border-2 border-[rgba(0,53,197,0.2)] orbit-1"
        style={{
          width: size * 0.45,
          height: size * 0.45,
          borderBottomColor: "rgba(0,224,255,0.6)",
        }}
      />

      {/* Central Core */}
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-[size*0.15] rounded-full bg-gradient-to-br from-primary to-secondary-container core-glow flex items-center justify-center z-10 backdrop-blur-md border border-white/40"
        style={{ width: size * 0.18, height: size * 0.18 }}
      >
        <div
          className="w-1/2 h-1/2 rounded-full bg-white/80"
          style={{
            boxShadow: "0 0 15px rgba(0, 224, 255, 0.6)",
          }}
        />
      </motion.div>

      {/* Particles */}
      <div
        className="absolute rounded-full bg-secondary-container blur-[1px] animate-particle-1"
        style={{
          width: 12,
          height: 12,
          top: `${size * 0.25}px`,
          left: `${size * 0.25}px`,
          boxShadow: "0 0 8px rgba(0, 224, 255, 0.8)",
        }}
      />
      <div
        className="absolute rounded-full bg-primary blur-[1px] animate-particle-2"
        style={{
          width: 8,
          height: 8,
          bottom: `${size * 0.33}px`,
          right: `${size * 0.25}px`,
          boxShadow: "0 0 8px rgba(0, 53, 197, 0.8)",
        }}
      />
      <div
        className="absolute rounded-full bg-secondary-fixed blur-[1px] animate-particle-3"
        style={{
          width: 10,
          height: 10,
          top: `${size * 0.5}px`,
          right: `${size * 0.25}px`,
          boxShadow: "0 0 8px rgba(165, 238, 255, 0.8)",
        }}
      />
    </div>
  );
}
