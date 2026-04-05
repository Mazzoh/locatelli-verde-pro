import { useState } from "react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const images = [
  { src: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&q=80", alt: "Giardino curato", cat: "giardini" },
  { src: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", alt: "Prato verde", cat: "giardini" },
  { src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80", alt: "Siepe potata", cat: "potature" },
  { src: "https://images.unsplash.com/photo-1598902108854-d1446a05c433?w=600&q=80", alt: "Area condominiale", cat: "condomini" },
  { src: "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=600&q=80", alt: "Aiuola fiorita", cat: "giardini" },
  { src: "https://images.unsplash.com/photo-1564429238961-bf8b96dbd28c?w=600&q=80", alt: "Potatura alberi", cat: "potature" },
];

const filters = ["tutti", "giardini", "potature", "condomini"];

const GalleriaSection = () => {
  const [filter, setFilter] = useState("tutti");
  const ref = useScrollAnimation();


  const filtered = filter === "tutti" ? images : images.filter((img) => img.cat === filter);

  return (
    <section id="galleria" className="py-20 bg-card scroll-fade-up" ref={ref}>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">Galleria Lavori</h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full" />
        <p className="text-center text-muted-foreground mb-8 max-w-xl mx-auto">
          Alcuni esempi dei nostri interventi di manutenzione del verde.
        </p>

        <div className="flex justify-center gap-2 mb-10 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors capitalize ${
                filter === f
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {filtered.map((img, i) => (
            <div
              key={i}
              className="relative group overflow-hidden rounded-xl aspect-[4/3] bg-muted"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-colors flex items-end">
                <span className="text-primary-foreground font-medium text-sm p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleriaSection;
