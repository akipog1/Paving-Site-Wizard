import serviceLandscaping from "@/assets/service-landscaping.jpg";
import QuoteForm from "@/components/QuoteForm";
import { CheckCircle, Phone } from "lucide-react";

const features = [
  "Lawn laying and turf installation",
  "Planting design and border creation",
  "Stone edging and kerbing",
  "Retaining walls and raised beds",
  "Fencing and boundary work",
  "Drainage solutions",
];

export default function LandscapingPage() {
  return (
    <>
      <section className="relative h-72 md:h-96">
        <img src={serviceLandscaping} alt="Landscaping Glasgow" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-12">
          <div className="text-primary-foreground">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Services</p>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl">Landscaping Glasgow</h1>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="section-title mb-2">Professional Landscaping in Glasgow</h2>
              <span className="orange-accent-line" />
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Whether you want to create a low-maintenance garden or a lush, planted landscape, our experienced team will bring your outdoor vision to life. We handle everything from initial design to final planting.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                We work with Glasgow homeowners across all budgets and garden sizes — from small city gardens to large suburban plots. Our knowledge of Scottish plants and conditions means your garden will thrive for years to come.
              </p>
              <h3 className="font-display font-bold text-xl text-navy mb-4">Our Landscaping Services</h3>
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
                <p className="font-body text-sm text-muted-foreground mb-5">Glasgow landscaping quote — free and no obligation.</p>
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
