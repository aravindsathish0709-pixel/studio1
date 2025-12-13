"use client";

import { useState, useRef } from "react";
import HeroOverlay from "@/components/hero-overlay";
import HeroSection from "@/components/hero-section";
import StorySection from "@/components/story-section";
import EventsSection from "@/components/events-section";
import GallerySection from "@/components/gallery-section";
import LocationSection from "@/components/location-section";
import Footer from "@/components/footer";
import { AnimatePresence } from "framer-motion";
import CountdownTimer from "@/components/countdown-timer";
import { AnimatedSection } from "@/components/animated-section";
import FloatingHearts from "@/components/floating-hearts";

export default function Home() {
  const [isOverlayVisible, setOverlayVisible] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleOpenInvitation = () => {
    setOverlayVisible(false);
    // The audio element is now in the JSX, get a reference and play it.
    if (audioRef.current?.paused) {
      audioRef.current?.play().catch(error => {
        console.error("Audio play failed. Please ensure the user has interacted with the page.", error);
      });
    }
  };
  
  const weddingDate = "2026-02-20T07:00:00";

  return (
    <>
      {/* Add the audio element directly to the page */}
      <audio ref={audioRef} src="/new.mp3" loop />

      <AnimatePresence>
        {isOverlayVisible && <HeroOverlay onOpen={handleOpenInvitation} />}
      </AnimatePresence>

      <AnimatePresence>
        {!isOverlayVisible && (
          <main className="flex flex-col items-center justify-center overflow-x-hidden">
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
          </main>
        )}
      </AnimatePresence>
    </>
  );
}
