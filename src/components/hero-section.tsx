import CountdownTimer from "@/components/countdown-timer";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background -z-10"></div>
      <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 rounded-full bg-accent/20 blur-3xl -z-10 animate-pulse-slow"></div>
      <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 rounded-full bg-primary/20 blur-3xl -z-10 animate-pulse-slow delay-1000"></div>

      <div className="relative z-10">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-body text-lg md:text-xl text-accent-foreground/80 tracking-widest uppercase"
          >
            We're getting married
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-headline text-6xl md:text-9xl font-black tracking-tight mt-4 text-foreground"
          >
            Aarav <span className="text-primary">&</span> Priya
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-6 text-lg md:text-xl max-w-2xl mx-auto text-muted-foreground"
          >
            Join us as we begin our new life together on
            <br/>
            <span className="font-bold text-foreground">December 25, 2024</span>
          </motion.p>
          <CountdownTimer />
      </div>
    </div>
  );
}
