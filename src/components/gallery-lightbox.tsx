"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X } from "lucide-react";
import { Button } from "./ui/button";

export default function GalleryLightbox() {
  const galleryImages = PlaceHolderImages.filter(p => p.id.startsWith('gallery-'));
  const [selectedImage, setSelectedImage] = useState<ImagePlaceholder | null>(null);

  return (
    <>
      <div className="columns-2 sm:columns-2 lg:columns-4 gap-4 space-y-4 p-4">
        {galleryImages.map((image) => (
          <motion.div
            key={image.id}
            className="overflow-hidden rounded-lg shadow-lg break-inside-avoid cursor-pointer block relative group"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            onClick={() => setSelectedImage(image)}
            layoutId={`card-${image.id}`}
          >
            <Image
              src={image.imageUrl}
              alt={image.description}
              width={500}
              height={700}
              className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-110"
              data-ai-hint={image.imageHint}
            />
             <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedImage && (
          <Dialog open={!!selectedImage} onOpenChange={(isOpen) => !isOpen && setSelectedImage(null)}>
            <DialogContent className="p-2 border-0 max-w-5xl w-full bg-transparent shadow-none" >
               <motion.div layoutId={`card-${selectedImage.id}`} className="relative">
                <Image
                  src={selectedImage.imageUrl}
                  alt={selectedImage.description}
                  width={1200}
                  height={800}
                  className="w-full max-h-[90vh] h-auto rounded-lg object-contain"
                   data-ai-hint={selectedImage.imageHint}
                />
              </motion.div>
               <Button variant="ghost" size="icon" className="absolute top-4 right-4 bg-background/50 hover:bg-background/80 rounded-full h-10 w-10" onClick={() => setSelectedImage(null)}>
                <X className="h-6 w-6" />
               </Button>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </>
  );
}
