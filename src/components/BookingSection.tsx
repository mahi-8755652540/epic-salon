import { Phone, MessageCircle, Calendar } from "lucide-react";

const BookingSection = () => {
  return (
    <section id="booking" className="section-padding bg-secondary">
      <div className="container mx-auto text-center max-w-3xl">
        <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">Ready?</p>
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
          Book Your <span className="gold-gradient-text">Appointment</span>
        </h2>
        <div className="w-20 h-px gold-gradient-bg mx-auto mb-8" />
        <p className="font-body text-muted-foreground leading-relaxed mb-12">
          Reserve your spot and experience premium grooming. Walk-ins welcome, but appointments are recommended to guarantee your preferred time.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+919953353345"
            className="inline-flex items-center justify-center gap-3 gold-gradient-bg text-primary-foreground px-8 py-4 text-sm uppercase tracking-widest font-semibold hover:opacity-90 transition-opacity"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
          <a
            href="https://wa.me/919953353345"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 border border-primary/30 text-primary px-8 py-4 text-sm uppercase tracking-widest font-semibold hover:bg-primary/10 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-3 border border-border text-foreground px-8 py-4 text-sm uppercase tracking-widest font-semibold hover:border-primary/30 transition-colors"
          >
            <Calendar className="w-4 h-4" />
            Schedule
          </a>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
