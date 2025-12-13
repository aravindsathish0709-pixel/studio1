import Image from "next/image";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/animated-section";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { MapPin } from "lucide-react";

export default function LocationSection() {
  const mapImage = PlaceHolderImages.find(p => p.id === 'map');

  return (
    <AnimatedSection className="w-full bg-primary/10">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="font-headline text-5xl md:text-6xl text-foreground">Venue & Directions</h2>
        <p className="mt-4 text-xl text-muted-foreground">Grand Palace Hall, Chennai</p>
        
        <div className="mt-8 rounded-lg overflow-hidden shadow-2xl border-4 border-card w-full max-w-4xl mx-auto">
          {mapImage && (
            <Image
              src={mapImage.imageUrl}
              alt={mapImage.description}
              width={1200}
              height={600}
              className="w-full object-cover"
              data-ai-hint={mapImage.imageHint}
            />
          )}
        </div>

        <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8 py-6 text-lg font-bold shadow-lg transition-transform duration-300 hover:scale-105">
          <a href="https://maps.google.com/maps?q=Grand+Palace+Hall,Chennai" target="_blank" rel="noopener noreferrer">
            <MapPin className="mr-2 h-6 w-6" />
            Get Directions
          </a>
        </Button>
      </div>
    </AnimatedSection>
  );
}
