"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CountdownTimer = ({ targetDate }) => {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  // Helper to add leading zero (e.g., "9" becomes "09")
  const formatNumber = (num) => (num < 10 ? `0${num}` : num);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="flex flex-wrap gap-4 md:gap-8 justify-center items-center mt-8">
      {timeUnits.map((item, index) => (
        <motion.div 
          key={index}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: index * 0.15, type: 'spring', stiffness: 200, damping: 20 }}
          className="flex flex-col items-center justify-center bg-background/50 border-2 border-primary/50 rounded-full p-4 w-28 h-28 shadow-lg backdrop-blur-sm"
        >
          <span className="font-headline text-4xl font-bold text-primary tabular-nums">
            {formatNumber(item.value || 0)}
          </span>
          <span className="text-xs text-primary/80 font-body tracking-wider mt-1 uppercase">
            {item.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

export default CountdownTimer;
