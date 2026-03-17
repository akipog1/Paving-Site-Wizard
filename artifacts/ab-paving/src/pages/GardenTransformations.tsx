import serviceGarden from "@/assets/service-garden.jpg";
import QuoteForm from "@/components/QuoteForm";
import { CheckCircle, Phone } from "lucide-react";

const features = [
  "Full garden design and planning",
  "Complete clearance and preparation",
  "Block paving paths and patios",
  "New lawn and planting",
  "Feature walls and steps",
  "Lighting and drainage",
];

export default function GardenTransformations() {
  return (
    <>
      <section className="relative h-72 md:h-96">
        <img src={serviceGarden} alt="Garden transformations Glasgow" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-12">
          <div className="text-primary-foreground">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Services</p>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl">Garden Transformations Glasgow</h1>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="section-title mb-2">Complete Garden Transformations in Glasgow</h2>
              <span className="orange-accent-line" />
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Is your garden neglected, overgrown, or just not working for you anymore? AB Paving specialises in complete garden transformations — we take gardens from a blank canvas to a stunning, usable outdoor space.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Our garden transformation service is truly end-to-end. We handle the design, clearance, groundwork, surfacing, planting, and finishing touches. You don't need to organise multiple contractors — we do it all.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                Every transformation is unique. We'll visit your garden, listen to your ideas and lifestyle needs, and design a space that's perfect for you and your family.
              </p>
              <h3 className="font-display font-bold text-xl text-navy mb-4">What We Include</h3>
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
                <p className="font-body text-sm text-muted-foreground mb-5">Garden transformation in Glasgow? Let's talk.</p>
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
    </>
  );
}
