"use client";

import { useState, useRef, useEffect } from "react";
import HeroOverlay from "@/components/hero-overlay";
import HeroSection from "@/components/hero-section";
import StorySection from "@/components/story-section";
import EventsSection from "@/components/events-section";
import GallerySection from "@/components/gallery-section";
import LocationSection from "@/components/location-section";
import Footer from "@/components/footer";
import { motion, AnimatePresence } from "framer-motion";
import CountdownTimer from "@/components/countdown-timer";
import { AnimatedSection } from "@/components/animated-section";
import FloatingHearts from "@/components/floating-hearts";

export default function Home() {
  const [isOverlayVisible, setOverlayVisible] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);
  const hasPlayed = useRef(false);

  const handleOpenInvitation = () => {
    setOverlayVisible(false);
  };
  
  useEffect(() => {
    const playAudio = async () => {
      if (audioRef.current && audioRef.current.paused && !hasPlayed.current) {
        try {
          await audioRef.current.play();
          hasPlayed.current = true; 
        } catch (error) {
          console.error("Audio play failed:", error);
        }
      }
    };
    
    // Add event listeners for the first user interaction
    const initAudio = () => {
      playAudio();
      window.removeEventListener("click", initAudio);
      window.removeEventListener("touchstart", initAudio);
    }

    window.addEventListener("click", initAudio);
    window.addEventListener("touchstart", initAudio);
    
    return () => {
      // Cleanup on component unmount
      window.removeEventListener("click", initAudio);
      window.removeEventListener("touchstart", initAudio);
    };
  }, []);

  const weddingDate = "2026-02-20T07:00:00";

  return (
    <>
      <audio ref={audioRef} src="/new.mp3" loop preload="auto" />

      <AnimatePresence>
        {isOverlayVisible && (
          <motion.div
            key="hero-overlay"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="fixed inset-0 z-50"
          >
            <HeroOverlay onOpen={handleOpenInvitation} />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.main
        className="flex flex-col items-center justify-center overflow-x-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOverlayVisible ? 0 : 1 }}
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
    </>
  );
}
