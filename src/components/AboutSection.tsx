import aboutImg from "@/assets/about-salon.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-secondary">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
          {/* Image */}
          <div className="relative">
            <img
              src={aboutImg}
              alt="Professional barber at work"
              className="w-full aspect-[4/5] object-cover"
            />
            <div className="absolute inset-0 border border-primary/20 translate-x-4 translate-y-4 -z-10" />
          </div>

          {/* Text */}
          <div>
            <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">Our Story</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Crafting <span className="gold-gradient-text">Confidence</span> Since 2018
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              At Epic Salon, we believe grooming is more than a routine — it's a ritual. Our master barbers combine time-honored techniques with modern styling to deliver an experience that's truly exceptional.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Every detail of our salon has been curated for your comfort — from our hand-selected grooming products to our leather chairs and ambient atmosphere. Step in, unwind, and leave looking your absolute best.
            </p>

            <div className="grid grid-cols-3 gap-6">
              {[
                { value: "7+", label: "Years" },
                { value: "15K+", label: "Clients" },
                { value: "12", label: "Barbers" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-display text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="font-body text-xs uppercase tracking-widest text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
