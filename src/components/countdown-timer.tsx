"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import AnimatedHeading from "./animated-heading";

const CountdownTimer = () => {
  // Set wedding date to a future date for demonstration
  const weddingDate = new Date("February 20, 2025 10:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const distance = weddingDate - now;

      if (distance < 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, [weddingDate]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.2,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };
  
  const TimeUnit = ({ value, label }: { value: number, label: string }) => (
    <motion.div variants={itemVariants} className="flex flex-col items-center p-2 sm:p-4 rounded-lg bg-background/50 backdrop-blur-sm border border-border w-20 h-20 sm:w-28 sm:h-28 justify-center shadow-lg">
      <span className="font-headline text-3xl sm:text-5xl font-bold text-primary">{String(value).padStart(2, '0')}</span>
      <span className="text-xs sm:text-sm uppercase tracking-wider text-muted-foreground">{label}</span>
    </motion.div>
  );

  if (timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0) {
    return null; // Don't show the timer if the date has passed or not loaded
  }

  return (
    <div className="w-full text-center">
        <AnimatedHeading text="The Final Countdown" className="font-headline text-5xl md:text-6xl text-foreground mb-4" el="h2" />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12"
        >
          Join us as we count down to the big day!
        </motion.p>
      <motion.div
        className="flex justify-center gap-2 sm:gap-4 md:gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <TimeUnit value={timeLeft.days} label="Days" />
        <TimeUnit value={timeLeft.hours} label="Hours" />
        <TimeUnit value={timeLeft.minutes} label="Minutes" />
        <TimeUnit value={timeLeft.seconds} label="Seconds" />
      </motion.div>
    </div>
  );
};

export default CountdownTimer;
