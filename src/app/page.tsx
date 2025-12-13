"use client";

import { useState, useRef } from "react";
import HeroOverlay from "@/components/hero-overlay";
import HeroSection from "@/components/hero-section";
import StorySection from "@/components/story-section";
import EventsSection from "@/components/events-section";
import GallerySection from "@/components/gallery-section";
import LocationSection from "@/components/location-section";
import Footer from "@/components/footer";
import { AnimatePresence, motion } from "framer-motion";
import CountdownTimer from "@/components/countdown-timer";
import { AnimatedSection } from "@/components/animated-section";
import FloatingHearts from "@/components/floating-hearts";

export default function Home() {
  const [isOverlayVisible, setOverlayVisible] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleOpenInvitation = () => {
    // The most reliable way to play audio is directly within the user's click event.
    if (audioRef.current?.paused) {
      audioRef.current?.play().catch(error => {
        console.error("Audio play failed:", error);
      });
    }
    setOverlayVisible(false);
  };
  
  const weddingDate = "2026-02-20T07:00:00";

  return (
    <>
      {/* The audio element is always present in the DOM */}
      <audio ref={audioRef} src="/new.mp3" loop />

      <HeroOverlay onOpen={handleOpenInvitation} isVisible={isOverlayVisible} />

      <motion.main
        className="flex flex-col items-center justify-center overflow-x-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOverlayVisible ? 0 : 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        style={{ visibility: isOverlayVisible ? 'hidden' : 'visible' }}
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
    </>
  );
}
