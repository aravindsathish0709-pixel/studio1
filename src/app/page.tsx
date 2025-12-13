"use client";

import { useState, useRef, useEffect } from "react";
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
// import FloatingHearts from "@/components/floating-hearts";

export default function Home() {
  const [isOverlayVisible, setOverlayVisible] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // This useEffect is necessary to correctly initialize the audioRef on the client
  // and prevent hydration errors. The user must add `theri_love_bgm.mp3` to the /public folder.
  useEffect(() => {
    if (typeof window !== "undefined") {
      audioRef.current = new Audio("/new.mp3");
      audioRef.current.loop = true;
    }
  }, []);

  const handleOpenInvitation = () => {
    setOverlayVisible(false);
    if (audioRef.current?.paused) {
      audioRef.current?.play().catch(error => console.error("Audio play failed:", error));
    }
  };
  
  const weddingDate = "2026-02-20T07:00:00";

  return (
    <>
      <AnimatePresence>
        {isOverlayVisible && <HeroOverlay onOpen={handleOpenInvitation} />}
      </AnimatePresence>

      <AnimatePresence>
        {!isOverlayVisible && (
          <main className="flex flex-col items-center justify-center overflow-x-hidden">
            {/* <FloatingHearts /> */}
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
