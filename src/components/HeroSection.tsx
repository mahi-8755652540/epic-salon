import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Luxury barbershop interior" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="animate-fade-up">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-6">
            ★ Established 2018 ★
          </p>
        </div>
        <h1 className="animate-fade-up-delay-1 font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
          Premium <span className="gold-gradient-text">Epic Salon</span>{" "}
          Experience
        </h1>
        <p className="animate-fade-up-delay-1 font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Where luxury meets perfection. Experience the art of premium grooming at its finest.
        </p>
        <div className="animate-fade-up-delay-2 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#booking"
            className="gold-gradient-bg text-primary-foreground px-10 py-4 text-sm uppercase tracking-widest font-semibold hover:opacity-90 transition-opacity"
          >
            Book Appointment
          </a>
          <a
            href="#services"
            className="border border-primary/30 text-primary px-10 py-4 text-sm uppercase tracking-widest font-semibold hover:bg-primary/10 transition-colors"
          >
            Our Services
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-primary/50" />
      </div>
    </section>
  );
};

export default HeroSection;
