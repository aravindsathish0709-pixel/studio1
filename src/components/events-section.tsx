import { AnimatedSection } from "@/components/animated-section";
import CountdownTimer from "@/components/countdown-timer";
import EventCard from "@/components/event-card";

export default function EventsSection() {
  const events = [
    {
      title: "The Muhurtham",
      date: "February 20, 2025",
      time: "10:00 AM - 11:00 AM",
      location: "Grand Palace Hall, Chennai",
    },
    {
      title: "The Wedding Reception",
      date: "February 20, 2025",
      time: "7:00 PM onwards",
      location: "Grand Palace Hall, Chennai",
    },
  ];

  return (
    <AnimatedSection className="w-full bg-primary/10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-5xl md:text-6xl text-foreground">Wedding Events</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">Two souls, one heart. We invite you to be a part of our two special ceremonies.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {events.map((event, index) => (
            <EventCard key={index} {...event} />
          ))}
        </div>

        <div className="mt-24">
          <CountdownTimer />
        </div>
      </div>
    </AnimatedSection>
  );
}
