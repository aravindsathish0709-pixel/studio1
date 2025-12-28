"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const timelineEvents = [
  { year: "13-09-2025", title: "First Meet", description: "Our paths crossed for the first time, and  we didn't know, it was the beginning of forever." },
  { year: "13-09-2025", title: "The Proposal", description: "Under a sky full of stars, a question was asked, and a 'Yes' changed our lives forever." },
  { year: "23-11-2025", title: "Engagement", description: "With rings and promises, we made it official. Our families celebrated our union and the journey ahead." },
];

export default function Timeline() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.5,
      },
    },
  };

  const item = (isLeft: boolean) => ({
    hidden: { opacity: 0, x: isLeft ? -100 : 100 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  });

  return (
    <div className="relative max-w-2xl mx-auto px-6 flex flex-col space-y-8">
      <div className="absolute z-0 w-1 h-full bg-primary/20 shadow-md inset-0 left-1/2 -translate-x-1/2"></div>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {timelineEvents.map((event, index) => {
          const isLeft = index % 2 === 0;
          return (
            <div key={index} className="relative flex items-center w-full">
              <motion.div
                variants={item(isLeft)}
                className={`w-1/2 ${isLeft ? 'pr-8' : 'pl-8 order-2'}`}
              >
                <div className={`bg-card p-4 rounded-lg shadow-lg border border-border ${isLeft ? 'text-right' : 'text-left'}`}>
                  <p className="text-primary font-bold">{event.year}</p>
                  <h3 className="font-headline text-2xl mb-2 text-foreground">{event.title}</h3>
                  <p className="text-muted-foreground">{event.description}</p>
                </div>
              </motion.div>
              
              <div className="w-1/2"></div>

              <div className="absolute z-10 w-10 h-10 bg-accent rounded-full flex items-center justify-center left-1/2 -translate-x-1/2 border-4 border-background">
                <Heart className="w-4 h-4 text-accent-foreground" />
              </div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
