
import { AnimatedSection } from "@/components/animated-section";
import GalleryLightbox from "@/components/gallery-lightbox";

export default function GallerySection() {
  return (
    <AnimatedSection className="w-full max-w-7xl mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="font-headline text-4xl md:text-6xl text-foreground">Gallery</h2>
        <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">A glimpse into our journey of love and togetherness.</p>
      </div>
      <GalleryLightbox />
    </AnimatedSection>
  );
}
