import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { AnimatedSection } from "@/components/animated-section";
import Timeline from "@/components/timeline";
import { Heart } from "lucide-react";

export default function StorySection() {
  const groomImage = PlaceHolderImages.find(p => p.id === 'groom');
  const brideImage = PlaceHolderImages.find(p => p.id === 'bride');

  return (
    <AnimatedSection className="w-full max-w-full mx-auto px-4 bg-muted">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-script text-6xl md:text-7xl text-primary">Our Story</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto font-headline italic">From the day we met to the day we say 'I do', a journey of a thousand miles begins with a single step.</p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 mb-24">
          {groomImage && (
            <div className="flex flex-col items-center gap-4">
              <div className="relative w-48 h-48 md:w-64 md:h-64">
                <Image
                  src={groomImage.imageUrl}
                  alt={groomImage.description}
                  width={256}
                  height={256}
                  className="rounded-full object-cover border-4 border-primary shadow-lg"
                  data-ai-hint={groomImage.imageHint}
                />
              </div>
              <h3 className="font-headline text-4xl text-foreground">Kavin</h3>
            </div>
          )}
          <div className="text-4xl text-accent font-headline animate-pulse">
              <Heart className="w-12 h-12" fill="hsl(var(--accent))"/>
          </div>
          {brideImage && (
            <div className="flex flex-col items-center gap-4">
               <div className="relative w-48 h-48 md:w-64 md:h-64">
                <Image
                  src={brideImage.imageUrl}
                  alt={brideImage.description}
                  width={256}
                  height={256}
                  className="rounded-full object-cover border-4 border-primary shadow-lg"
                  data-ai-hint={brideImage.imageHint}
                />
              </div>
              <h3 className="font-headline text-4xl text-foreground">Pavithra</h3>
            </div>
          )}
        </div>
        
        <Timeline />
      </div>
    </AnimatedSection>
  );
}
