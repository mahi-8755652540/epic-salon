import { MapPin, Phone, Clock, Mail } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">Find Us</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="gold-gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-px gold-gradient-bg mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Info */}
          <div className="space-y-8">
            {[
              { icon: MapPin, title: "Address", lines: ["AlphaCorp, GurgaonOne, Shopping Complex", "Sector 84, Gurugram, Haryana 122012"] },
              { icon: Phone, title: "Phone", lines: ["+91 99533 53345"] },
              { icon: Mail, title: "Email", lines: ["contact@epicsalon.com"] },
              { icon: Clock, title: "Working Hours", lines: ["Mon - Fri: 9:00 AM - 8:00 PM", "Sat: 9:00 AM - 6:00 PM", "Sun: 10:00 AM - 4:00 PM"] },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="w-12 h-12 shrink-0 border border-primary/30 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wider mb-1">{item.title}</h4>
                  {item.lines.map((line) => (
                    <p key={line} className="text-sm text-muted-foreground">{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Map */}
          <div className="aspect-square md:aspect-auto">
            <iframe
              title="Salon Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.32420454359!2d76.9632360762463!3d28.409511175787625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d17d5904d9943%3A0x81d054d5d36e2f1e!2sAlpha%20Corp%20GurgaonOne%20Sector%2084!5e0!3m2!1sen!2sin!4v1741581420123!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "350px", filter: "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
