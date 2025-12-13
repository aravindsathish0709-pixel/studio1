import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-background py-16">
      <div className="container mx-auto text-center text-muted-foreground">
        <div className="flex justify-center items-center gap-4 mb-4">
            <div className="w-16 h-px bg-accent/50"></div>
            <Heart className="w-8 h-8 text-primary" fill="hsl(var(--primary))" />
            <div className="w-16 h-px bg-accent/50"></div>
        </div>
        <p className="font-headline text-4xl md:text-5xl text-foreground">Ever After</p>
        <p className="mt-4 text-lg">
          Join us on our big day.
        </p>
        <p className="mt-2">
          With love and blessings, The Families.
        </p>
      </div>
    </footer>
  );
}
