
"use client";

import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Calendar, Clock, MapPin } from "lucide-react";

type EventCardProps = {
  title: string;
  date: string;
  time: string;
  location: string;
};

export default function EventCard({ title, date, time, location }: EventCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8, boxShadow: "0 25px 50px -12px hsl(var(--primary) / 0.25)" }}
      transition={{ type: "spring", stiffness: 300 }}
      className="h-full"
    >
      <Card className="h-full bg-background/70 backdrop-blur-sm border-accent/20 hover:border-primary transition-colors duration-300 overflow-hidden shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl md:text-3xl text-primary">{title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-base md:text-lg text-foreground/80">
          <div className="flex items-center gap-4">
            <Calendar className="w-6 h-6 text-accent flex-shrink-0" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-4">
            <Clock className="w-6 h-6 text-accent flex-shrink-0" />
            <span>{time}</span>
          </div>
          <div className="flex items-center gap-4">
            <MapPin className="w-6 h-6 text-accent flex-shrink-0" />
            <span>{location}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
