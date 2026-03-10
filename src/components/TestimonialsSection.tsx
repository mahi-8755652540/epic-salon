import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "James Mitchell",
    role: "Regular Client",
    text: "The best grooming experience I've ever had. The attention to detail and the luxury atmosphere make every visit feel like a retreat. Absolutely worth every penny.",
    rating: 5,
  },
  {
    name: "David Chen",
    role: "First-time Visitor",
    text: "I was blown away by the quality of service. My barber took the time to understand exactly what I wanted and delivered beyond my expectations. Already booked my next appointment.",
    rating: 5,
  },
  {
    name: "Robert Wilson",
    role: "Premium Member",
    text: "I've been coming here for over two years now. The consistency in quality, the premium products, and the relaxing environment keep me coming back. Highly recommend the Royal package.",
    rating: 5,
  },
  {
    name: "Michael Torres",
    role: "Regular Client",
    text: "From the moment you walk in, you feel the luxury. The hot towel treatment alone is worth the visit. My go-to place for grooming.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            What Our <span className="gold-gradient-text">Clients</span> Say
          </h2>
          <div className="w-20 h-px gold-gradient-bg mx-auto" />
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: t.rating }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-primary text-primary" />
            ))}
          </div>

          <blockquote className="font-body text-lg md:text-xl leading-relaxed text-muted-foreground italic mb-8 min-h-[100px]">
            "{t.text}"
          </blockquote>

          <p className="font-display text-lg font-semibold">{t.name}</p>
          <p className="text-sm text-primary tracking-wider">{t.role}</p>

          <div className="flex justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-12 h-12 border border-border flex items-center justify-center hover:border-primary transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 border border-border flex items-center justify-center hover:border-primary transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-primary w-6" : "bg-muted-foreground/30"}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
