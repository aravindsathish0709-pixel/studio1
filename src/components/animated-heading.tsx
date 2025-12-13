"use client";

import { motion } from "framer-motion";

type AnimatedHeadingProps = {
  text: string;
  className?: string;
  el?: keyof JSX.IntrinsicElements;
  stagger?: number;
  duration?: number;
  delay?: number;
};

export default function AnimatedHeading({
  text,
  className,
  el: Wrapper = "h1",
  stagger = 0.02,
  duration = 0.5,
  delay = 0,
}: AnimatedHeadingProps) {
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: stagger, delayChildren: i * delay },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
        duration: duration,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <Wrapper className={className}>
      <motion.span
        style={{ display: 'inline-block', whiteSpace: 'pre' }} // use 'pre' to preserve spaces
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {text.split("").map((char, index) => (
          <motion.span
            key={index}
            variants={child}
            style={{ display: "inline-block" }}
          >
            {char}
          </motion.span>
        ))}
      </motion.span>
    </Wrapper>
  );
}
