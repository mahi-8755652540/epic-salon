import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const images = [
  { src: gallery1, alt: "Modern pompadour hairstyle" },
  { src: gallery2, alt: "Clean beard grooming" },
  { src: gallery3, alt: "Luxury facial treatment" },
  { src: gallery4, alt: "Textured crop haircut" },
  { src: gallery5, alt: "Hair spa treatment" },
  { src: gallery6, alt: "Classic slicked back style" },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">Our Work</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Style <span className="gold-gradient-text">Gallery</span>
          </h2>
          <div className="w-20 h-px gold-gradient-bg mx-auto" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 max-w-5xl mx-auto">
          {images.map((img, i) => (
            <div
              key={i}
              className="relative overflow-hidden group aspect-square"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <p className="font-body text-sm uppercase tracking-widest text-primary">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
