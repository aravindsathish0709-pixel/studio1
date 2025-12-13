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
  
  // This effect will run only once to set up the audio playback on the first user interaction.
  useEffect(() => {
    const playAudioOnFirstInteraction = async () => {
      // If there's an audio element and it hasn't started playing yet
      if (audioRef.current && audioRef.current.paused) {
        try {
          await audioRef.current.play();
        } catch (error) {
          console.error("Audio play failed on user interaction:", error);
        }
      }
      // Remove the event listeners after the first interaction so it doesn't try to play again.
      window.removeEventListener("click", playAudioOnFirstInteraction);
      window.removeEventListener("touchstart", playAudioOnFirstInteraction);
    };

    // Add listeners for the first click or touch anywhere on the page
    window.addEventListener("click", playAudioOnFirstInteraction);
    window.addEventListener("touchstart", playAudioOnFirstInteraction);
    
    // Cleanup function to remove listeners if the component unmounts
    return () => {
      window.removeEventListener("click", playAudioOnFirstInteraction);
      window.removeEventListener("touchstart", playAudioOnFirstInteraction);
    };
  }, []); // The empty dependency array ensures this effect runs only once.


  const handleOpenInvitation = () => {
    setOverlayVisible(false);
  };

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
