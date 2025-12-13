"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useMemo } from "react";

const FloatingHearts = () => {
  const hearts = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => {
      const size = Math.random() * 20 + 10;
      const delay = Math.random() * 10;
      const duration = Math.random() * 5 + 5;
      const xStart = Math.random() * 100;
      const xEnd = Math.random() * 100;

      return {
        id: i,
        size,
        delay,
        duration,
        xStart,
        xEnd,
      };
    });
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{
            x: `${heart.xStart}%`,
            y: "110vh",
            opacity: 1,
          }}
          animate={{
            x: `${heart.xEnd}%`,
            y: "-20vh",
            opacity: [0.8, 1, 1, 0],
          }}
          transition={{
            delay: heart.delay,
            duration: heart.duration,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
          }}
          style={{
            position: "absolute",
            width: heart.size,
            height: heart.size,
          }}
        >
          <Heart
            className="w-full h-full text-primary"
            fill="hsl(var(--primary) / 0.5)"
          />
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;
