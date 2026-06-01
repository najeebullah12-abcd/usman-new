import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export function NotFound() {
  return (
    <main className="relative z-10 min-h-[80vh] flex items-center justify-center px-4 md:px-12">
      <div className="text-center max-w-2xl mx-auto py-20">
        {/* Animated Orbital 404 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-12 inline-block"
        >
          <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto">
            {/* Outer orbit */}
            <div className="absolute inset-0 rounded-full border border-outline-variant/30 border-dashed orbit-1" />
            {/* Middle orbit */}
            <div
              className="absolute inset-4 rounded-full border border-outline-variant/40 orbit-2"
              style={{ borderTopColor: "rgba(0, 53, 197, 0.5)" }}
            />
            {/* Inner orbit */}
            <div
              className="absolute inset-8 rounded-full border-2 border-outline-variant/50 orbit-3"
              style={{ borderBottomColor: "rgba(0, 224, 255, 0.6)" }}
            />

            {/* Center 404 */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="font-display text-5xl md:text-7xl font-bold text-gradient tracking-tighter">
                  404
                </div>
              </div>
            </div>

            {/* Floating particles */}
            <motion.div
              className="absolute top-4 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary animate-particle-1"
              style={{ boxShadow: "0 0 8px rgba(0, 53, 197, 0.8)" }}
            />
            <motion.div
              className="absolute bottom-8 right-4 w-2 h-2 rounded-full bg-secondary-container animate-particle-2"
              style={{ boxShadow: "0 0 8px rgba(0, 224, 255, 0.8)" }}
            />
            <motion.div
              className="absolute top-12 right-6 w-2.5 h-2.5 rounded-full bg-secondary-fixed animate-particle-3"
              style={{ boxShadow: "0 0 8px rgba(165, 238, 255, 0.8)" }}
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-display text-3xl md:text-4xl text-on-surface mb-4"
        >
          Page Not Found
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-sans text-lg text-on-surface-variant mb-8 max-w-md mx-auto"
        >
          The page you're looking for seems to have drifted into the medical archives. Let's guide you
          back to health.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4"
        >
          <Link
            to="/"
            className="flex items-center gap-2 bg-primary text-on-primary px-8 py-4 rounded-full font-sans text-lg font-medium hover:bg-on-primary-fixed-variant transition-colors shadow-lg shadow-primary/20 hover:shadow-xl"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="flex items-center gap-2 glass-panel text-on-surface px-8 py-4 rounded-full font-sans text-lg font-medium hover:bg-surface-container transition-all"
          >
            Contact Support
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
