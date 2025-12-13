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
  stagger = 0.08,
  duration = 0.8,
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
      y: -20,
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
        style={{ display: 'inline-block', whiteSpace: 'pre-wrap' }}
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {text.split(" ").map((word, index) => (
          <motion.span
            key={index}
            variants={child}
            style={{ display: "inline-block", marginRight: "0.25em" }}
          >
            {word}
          </motion.span>
        ))}
      </motion.span>
    </Wrapper>
  );
}
