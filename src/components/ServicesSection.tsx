import { Scissors, Sparkles, Wind, Droplets, Flame } from "lucide-react";
import haircutImg from "@/assets/service-haircut.png";
import beardTrimImg from "@/assets/service-beard-trim.png";
import hairStylingImg from "@/assets/service-hair-styling.png";
import facialImg from "@/assets/service-facial-treatment.png";
import hairSpaImg from "@/assets/service-hair-spa.png";

const services = [
  { 
    icon: Scissors, 
    title: "Haircut", 
    description: "Precision cuts tailored to your style and face shape by master barbers.", 
    price: "From ₹500",
    image: haircutImg
  },
  { 
    icon: Flame, 
    title: "Beard Trim", 
    description: "Expert beard shaping and hot towel treatment for the perfect look.", 
    price: "From ₹300",
    image: beardTrimImg
  },
  { 
    icon: Wind, 
    title: "Hair Styling", 
    description: "Professional styling for any occasion using premium products.", 
    price: "From ₹400",
    image: hairStylingImg
  },
  { 
    icon: Sparkles, 
    title: "Facial Treatment", 
    description: "Luxury facial treatments to rejuvenate and refresh your skin.", 
    price: "From ₹800",
    image: facialImg
  },
  { 
    icon: Droplets, 
    title: "Hair Spa", 
    description: "Deep conditioning and scalp treatments for healthier hair.", 
    price: "From ₹1,000",
    image: hairSpaImg
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">What We Offer</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Our <span className="gold-gradient-text">Services</span>
          </h2>
          <div className="w-20 h-px gold-gradient-bg mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service) => (
            <div
              key={service.title}
              className="group overflow-hidden bg-card border border-border transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute top-4 right-4 w-12 h-12 border border-primary/30 bg-background/80 backdrop-blur-sm flex items-center justify-center group-hover:gold-gradient-bg transition-all duration-500">
                  <service.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-500" />
                </div>
              </div>
              <div className="p-8 text-center flex-1 flex flex-col">
                <h3 className="font-display text-xl font-semibold mb-3">{service.title}</h3>
                <p className="font-body text-muted-foreground text-sm leading-relaxed mb-6 flex-1">{service.description}</p>
                <div className="mt-auto">
                  <p className="font-body text-primary text-sm font-semibold tracking-wider">{service.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
