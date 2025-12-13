"use client";

import { useState, useRef } from "react";
import HeroOverlay from "@/components/hero-overlay";
import HeroSection from "@/components/hero-section";
import StorySection from "@/components/story-section";
import EventsSection from "@/components/events-section";
import GallerySection from "@/components/gallery-section";
import LocationSection from "@/components/location-section";
import Footer from "@/components/footer";
import { motion } from "framer-motion";
import CountdownTimer from "@/components/countdown-timer";
import { AnimatedSection } from "@/components/animated-section";
import FloatingHearts from "@/components/floating-hearts";

export default function Home() {
  const [isOverlayVisible, setOverlayVisible] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleOpenInvitation = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(error => {
        console.error("Audio play failed:", error);
      });
    }
    setOverlayVisible(false);
  };
  
  const weddingDate = "2026-02-20T07:00:00";

  return (
    <>
      {/* The audio element is now part of the page from the start. */}
      <audio ref={audioRef} src="/new.mp3" loop preload="auto" />

      <HeroOverlay onOpen={handleOpenInvitation} isVisible={isOverlayVisible} />

      {!isOverlayVisible && (
        <motion.main
          className="flex flex-col items-center justify-center overflow-x-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <FloatingHearts />
          <HeroSection />
          <StorySection />
          <EventsSection />
          <AnimatedSection className="w-full bg-background text-center">
            <h2 className="font-headline text-5xl md:text-6xl text-foreground">
              To go for our big day
            </h2>
            <CountdownTimer targetDate={weddingDate} />
          </AnimatedSection>
          <GallerySection />
          <LocationSection />
          <Footer />
        </motion.main>
      )}
    </>
  );
}