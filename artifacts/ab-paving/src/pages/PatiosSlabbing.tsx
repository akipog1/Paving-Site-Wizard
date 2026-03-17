import servicePatio from "@/assets/service-patio.jpg";
import QuoteForm from "@/components/QuoteForm";
import { CheckCircle, Phone } from "lucide-react";

const features = [
  "Natural sandstone and limestone slabs",
  "Porcelain and ceramic paving options",
  "Indian sandstone in various colours",
  "Sawn and riven finishes available",
  "Steps, raised beds, and retaining walls",
  "Full site preparation and sub-base",
];

export default function PatiosSlabbing() {
  return (
    <>
      <section className="relative h-72 md:h-96">
        <img src={servicePatio} alt="Patios and slabbing Glasgow" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-12">
          <div className="text-primary-foreground">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Services</p>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl">Patios &amp; Slabbing Glasgow</h1>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="section-title mb-2">Beautiful Patio Installations in Glasgow</h2>
              <span className="orange-accent-line" />
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                A well-designed patio transforms your garden into a true outdoor living space. Whether you want a small seating area or a large entertainment space, AB Paving can design and install the perfect patio for your Glasgow home.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                We work with a wide range of materials including natural sandstone, limestone, slate, porcelain, and concrete slabs. Each material has its own unique character and we'll help you choose the right one for your style, budget, and usage.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                All our patio installations include proper excavation, compacted sub-base, sharp sand or mortar bed, and neatly pointed joints for a flawless, long-lasting finish.
              </p>
              <h3 className="font-display font-bold text-xl text-navy mb-4">Patio Options &amp; Materials</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {features.map((f) => (
                  <div key={f} className="flex items-start gap-2 font-body text-sm text-foreground">
                    <CheckCircle size={16} className="text-orange flex-shrink-0 mt-0.5" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="bg-card rounded-2xl p-6 border border-border shadow-lg sticky top-24">
                <h3 className="font-display font-bold text-xl text-navy mb-1">Get a Free Quote</h3>
                <p className="font-body text-sm text-muted-foreground mb-5">Patio or slabbing in Glasgow? Request your free estimate.</p>
                <QuoteForm compact />
                <div className="mt-4 pt-4 border-t border-border text-center">
                  <a href="tel:07432421978" className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold px-6 py-3 rounded-lg w-full justify-center hover:bg-navy-dark transition-colors">
                    <Phone size={16} /> 07432 421 978
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-orange">
        <div className="container text-center">
          <h2 className="font-display font-extrabold text-2xl md:text-3xl text-navy mb-3">Ready to create your perfect patio?</h2>
          <p className="font-body text-navy/75 mb-6">Get your free, no-obligation quote from Glasgow's patio specialists.</p>
          <a href="/contact" className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold px-8 py-4 rounded-lg hover:bg-navy-dark transition-all">
            Get a Free Quote
          </a>
        </div>
      </section>
    </>
  );
}
