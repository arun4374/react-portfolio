import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import avatarLogo from "@/assets/avatar-logo.jpg";

interface IntroSplashProps {
  onComplete: () => void;
}

type Phase = "hold" | "fly" | "done";

export function IntroSplash({ onComplete }: IntroSplashProps) {
  const [phase, setPhase] = useState<Phase>("hold");
  const [target, setTarget] = useState({ x: 0, y: 0, scale: 0.22 });

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setPhase("done");
      onComplete();
      return;
    }

    const holdTimer = window.setTimeout(() => {
      const slot = document.getElementById("navbar-logo-slot");
      if (slot) {
        const rect = slot.getBoundingClientRect();
        const targetCenterX = rect.left + rect.width / 2;
        const targetCenterY = rect.top + rect.height / 2;
        const viewCenterX = window.innerWidth / 2;
        const viewCenterY = window.innerHeight / 2;
        const initialSize = 176; // w-44 / h-44

        setTarget({
          x: targetCenterX - viewCenterX,
          y: targetCenterY - viewCenterY,
          scale: rect.width / initialSize,
        });
      }
      setPhase("fly");
    }, 1050);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 1800);

    return () => {
      window.clearTimeout(holdTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center"
    >
      {/* Solid background overlay that fades out during the flight */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === "fly" ? 0 : 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="absolute inset-0 bg-background"
      />

      {/* Flying Avatar Badge */}
      <motion.div
        initial={{ scale: 0.55, opacity: 0, rotate: -6 }}
        animate={
          phase === "hold"
            ? {
                scale: 1,
                opacity: 1,
                rotate: [0, -5, 5, -2, 0],
                x: 0,
                y: 0,
              }
            : {
                x: target.x,
                y: target.y,
                scale: target.scale,
                rotate: 0,
                opacity: 1,
              }
        }
        transition={
          phase === "hold"
            ? {
                scale: { type: "spring", stiffness: 260, damping: 20 },
                opacity: { duration: 0.28 },
                rotate: { duration: 0.7, delay: 0.2, ease: "easeInOut" },
              }
            : {
                type: "spring",
                stiffness: 180,
                damping: 24,
                mass: 0.9,
              }
        }
        className="relative z-10 h-44 w-44 rounded-full bg-white p-1.5 shadow-2xl ring-4 ring-primary/40"
      >
        <img
          src={avatarLogo}
          alt=""
          className="h-full w-full rounded-full object-cover object-[42%_22%]"
        />
      </motion.div>

      {/* Greeting text underneath during hold phase */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={
          phase === "hold"
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: -8 }
        }
        transition={{
          duration: phase === "hold" ? 0.35 : 0.2,
          delay: phase === "hold" ? 0.2 : 0,
        }}
        className="absolute top-[calc(50%+6.75rem)] z-10 font-mono text-sm font-medium tracking-wide text-muted-foreground"
      >
        Hey, I'm <span className="font-semibold text-primary">Arunkumar</span>
      </motion.p>
    </div>
  );
}
