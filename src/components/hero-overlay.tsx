"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Heart } from "lucide-react";

type HeroOverlayProps = {
  onOpen: () => void;
  isVisible: boolean;
};

export default function HeroOverlay({ onOpen, isVisible }: HeroOverlayProps) {
  const overlayImage = PlaceHolderImages.find(p => p.id === 'hero-overlay');

  return (
    <motion.div
      key="hero-overlay"
      initial={{ opacity: 1 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
      style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
    >
      {overlayImage && (
        <Image
          src={overlayImage.imageUrl}
          alt={overlayImage.description}
          fill
          className="object-cover opacity-20"
          priority
          data-ai-hint={overlayImage.imageHint}
        />
      )}
      <div className="relative z-10 text-center text-foreground p-4">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-script text-6xl md:text-9xl text-primary drop-shadow-lg"
        >
          Kavin & Pavithra
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-4 text-xl md:text-2xl drop-shadow-md font-headline italic"
        >
          are getting married
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          <Button
            onClick={onOpen}
            className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-6 text-lg font-bold shadow-lg transition-transform duration-300 hover:scale-105"
            size="lg"
            aria-label="Open Invitation and play music"
          >
            <Heart className="mr-2 h-6 w-6 animate-pulse" /> Open Invitation
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
