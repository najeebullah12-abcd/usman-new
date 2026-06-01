import { motion, useScroll, useTransform } from "framer-motion";

export function LiquidBackground() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <>
      {/* Animated gradient base */}
      <div
        className="fixed inset-0 -z-[100] opacity-80"
        style={{
          background:
            "linear-gradient(120deg, #f7f9fb, #e0eaff, #f7f9fb, #e6f7ff)",
          backgroundSize: "400% 400%",
          animation: "gradientMove 15s ease infinite",
        }}
      />

      {/* Floating blob shapes with parallax */}
      <div className="fixed inset-0 -z-[90] pointer-events-none overflow-hidden">
        <motion.div
          style={{ y: y1 }}
          className="absolute rounded-full blur-[40px] opacity-30"
        >
          <div
            className="w-[30vw] h-[30vw] bg-[rgba(0,224,255,0.15)] rounded-full animate-float"
            style={{ animationDelay: "-0s" }}
          />
        </motion.div>

        <motion.div
          style={{ y: y2 }}
          className="absolute top-1/2 right-[-10%] -z-0"
        >
          <div
            className="w-[40vw] h-[40vw] bg-[rgba(0,53,197,0.1)] rounded-full animate-float blur-[40px] opacity-30"
            style={{ animationDelay: "-5s" }}
          />
        </motion.div>

        <motion.div
          style={{ y: y3 }}
          className="absolute top-[20%] right-[15%]"
        >
          <div
            className="w-[25vw] h-[25vw] bg-[rgba(165,238,255,0.15)] rounded-full animate-float blur-[40px] opacity-30"
            style={{ animationDelay: "-10s" }}
          />
        </motion.div>

        <motion.div
          style={{ y: y4 }}
          className="absolute bottom-[5%] left-[10%]"
        >
          <div
            className="w-[35vw] h-[35vw] bg-[rgba(0,71,255,0.08)] rounded-full animate-float blur-[40px] opacity-30"
            style={{ animationDelay: "-15s" }}
          />
        </motion.div>
      </div>
    </>
  );
}
