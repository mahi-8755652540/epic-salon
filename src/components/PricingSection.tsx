import { Check } from "lucide-react";

const packages = [
  {
    name: "Essential",
    price: "₹500",
    description: "Perfect for a quick refresh",
    features: ["Precision Haircut", "Hair Wash & Style", "Neck Trim", "Hot Towel Finish"],
    popular: false,
  },
  {
    name: "Premium",
    price: "₹1,200",
    description: "Our most popular package",
    features: ["Precision Haircut", "Beard Trim & Shape", "Hair Wash & Style", "Facial Treatment", "Hot Towel Finish", "Complimentary Beverage"],
    popular: true,
  },
  {
    name: "Royal",
    price: "₹2,500",
    description: "The ultimate grooming experience",
    features: ["Precision Haircut", "Full Beard Service", "Hair Spa Treatment", "Luxury Facial", "Scalp Massage", "Hot Towel Finish", "Premium Products"],
    popular: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="section-padding bg-secondary">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">Packages</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Our <span className="gold-gradient-text">Pricing</span>
          </h2>
          <div className="w-20 h-px gold-gradient-bg mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative p-8 border transition-all duration-500 hover:-translate-y-1 ${
                pkg.popular
                  ? "border-primary bg-card"
                  : "border-border bg-card/50"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 gold-gradient-bg text-primary-foreground px-4 py-1 text-xs uppercase tracking-widest font-semibold">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="font-display text-xl font-semibold mb-2">{pkg.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{pkg.description}</p>
                <p className="font-display text-5xl font-bold text-primary">{pkg.price}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#booking"
                className={`block text-center py-3 text-sm uppercase tracking-widest font-semibold transition-all ${
                  pkg.popular
                    ? "gold-gradient-bg text-primary-foreground hover:opacity-90"
                    : "border border-primary/30 text-primary hover:bg-primary/10"
                }`}
              >
                Choose Plan
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
