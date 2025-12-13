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
          <a href="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.9594239262397!2d78.14802507481012!3d11.116399989053777!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babcd2f2d0dc821%3A0xd8a09558ce82ce4c!2sSathyavathy%20Muthusamy%20Marriage%20Hall!5e0!3m2!1sen!2sin!4v1765608652384!5m2!1sen!2sin" width="600" height="450" style={{border:0}} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade" target="_blank" rel="noopener noreferrer">
            <MapPin className="mr-2 h-6 w-6" />
            Get Directions
          </a>
        </Button>
      </div>
    </AnimatedSection>
  );
}
