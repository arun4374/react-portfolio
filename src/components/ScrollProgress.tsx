import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="gradient-bg fixed left-0 right-0 top-0 z-[60] h-[2.5px] origin-left"
      style={{ scaleX }}
    />
  );
}
