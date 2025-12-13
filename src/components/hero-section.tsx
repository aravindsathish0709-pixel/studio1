
"use client";

import { motion } from "framer-motion";
import AnimatedHeading from "./animated-heading";
import { Heart } from "lucide-react";
import InteractiveHearts from "./interactive-hearts";

export default function HeroSection() {
  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      <InteractiveHearts />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background/80 -z-10"></div>
      <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 rounded-full bg-accent/10 blur-3xl -z-10 animate-pulse-slow"></div>
      <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 rounded-full bg-primary/10 blur-3xl -z-10 animate-pulse-slow delay-1000"></div>

      <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-body text-base md:text-xl text-accent-foreground/80 tracking-widest uppercase"
          >
            We're getting married
          </motion.p>
          
          <div className="font-script text-6xl md:text-9xl font-black tracking-tight mt-4 text-primary flex items-center justify-center gap-2 md:gap-8">
            <AnimatedHeading text="Kavin" el="div" delay={0.4}/>
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{type: 'spring', stiffness: 200, damping: 10, delay: 1 }}
            >
              <Heart className="w-12 h-12 md:w-24 md:h-24" fill="currentColor"/>
            </motion.div>
            <AnimatedHeading text="Pavithra" el="div" delay={0.4}/>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.8 }}
            className="mt-6 text-base md:text-xl max-w-2xl mx-auto text-muted-foreground"
          >
            Join us as we begin our new life together on
            <br/>
            <span className="font-bold text-foreground">FEBRUARY 20, 2026</span>
          </motion.p>
      </div>
    </div>
  );
}
