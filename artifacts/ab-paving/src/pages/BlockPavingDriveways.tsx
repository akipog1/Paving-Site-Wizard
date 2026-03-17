import serviceDriveway from "@/assets/service-driveway.jpg";
import heroDriveway from "@/assets/hero-driveway.jpg";
import beforeDriveway from "@/assets/before-driveway.jpg";
import afterDriveway from "@/assets/after-driveway.jpg";
import QuoteForm from "@/components/QuoteForm";
import { CheckCircle, Phone } from "lucide-react";

const features = [
  "Herringbone, basketweave, and stretcher bond patterns",
  "Wide range of colours and finishes",
  "Fully permeable options available",
  "Concrete, clay, and natural stone blocks",
  "Decorative border and kerb options",
  "Long-lasting with minimal maintenance",
];

export default function BlockPavingDriveways() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-72 md:h-96">
        <img src={heroDriveway} alt="Block paving driveways Glasgow" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-12">
          <div className="text-primary-foreground">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Services</p>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl">Block Paving Driveways Glasgow</h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="section-title mb-2">Expert Block Paving in Glasgow</h2>
              <span className="orange-accent-line" />
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                A block paving driveway is one of the best investments you can make for your home. Not only does it dramatically improve kerb appeal, it also adds value to your property and provides a durable, low-maintenance surface for decades to come.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                At AB Paving, we've installed hundreds of driveways across Glasgow. Our team is experienced in all laying patterns and block types, from classic charcoal herringbone to modern porcelain finishes. We'll help you choose the right solution for your home and budget.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                All our driveway installations include full ground preparation, proper sub-base installation, and neat block or concrete edging for a professional finish that lasts.
              </p>
              <h3 className="font-display font-bold text-xl text-navy mb-4">What's Included</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {features.map((f) => (
                  <div key={f} className="flex items-start gap-2 font-body text-sm text-foreground">
                    <CheckCircle size={16} className="text-orange flex-shrink-0 mt-0.5" />
                    {f}
                  </div>
                ))}
              </div>
              {/* Before/After */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">Before &amp; After</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative rounded-xl overflow-hidden">
                  <img src={beforeDriveway} alt="Before block paving" className="w-full h-52 object-cover" loading="lazy" />
                  <span className="absolute top-3 left-3 bg-navy/90 text-primary-foreground font-display font-bold text-xs px-3 py-1.5 rounded-lg">BEFORE</span>
                </div>
                <div className="relative rounded-xl overflow-hidden">
                  <img src={afterDriveway} alt="After block paving Glasgow" className="w-full h-52 object-cover" loading="lazy" />
                  <span className="absolute top-3 left-3 bg-orange text-navy font-display font-bold text-xs px-3 py-1.5 rounded-lg">AFTER</span>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-card rounded-2xl p-6 border border-border shadow-lg sticky top-24">
                <h3 className="font-display font-bold text-xl text-navy mb-1">Get a Free Quote</h3>
                <p className="font-body text-sm text-muted-foreground mb-5">Block paving driveway in Glasgow? Get your free estimate today.</p>
                <QuoteForm compact />
                <div className="mt-4 pt-4 border-t border-border text-center">
                  <p className="font-body text-sm text-muted-foreground mb-2">Or call us directly</p>
                  <a href="tel:07432421978" className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold px-6 py-3 rounded-lg w-full justify-center hover:bg-navy-dark transition-colors">
                    <Phone size={16} /> 07432 421 978
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEO content - FAQ */}
      <section className="py-16 bg-muted">
        <div className="container max-w-3xl mx-auto">
          <h2 className="section-title mb-8 text-center">Block Paving Driveways Glasgow FAQ</h2>
          {[
            { q: "How long does a block paving driveway last?", a: "With proper installation and basic maintenance, a block paving driveway can last 20–30 years or more. We use high-quality blocks and a robust sub-base to maximise longevity." },
            { q: "Do I need planning permission for a new driveway in Glasgow?", a: "For most residential driveways, planning permission is not required in Scotland, especially if you use permeable paving. We'll advise you during the consultation stage." },
            { q: "How long does a driveway installation take?", a: "Most standard driveways take 2–4 days to complete, depending on size and complexity. We'll give you a clear timeline in your quote." },
            { q: "Do you offer a guarantee on your work?", a: "Yes — all our installations come with a workmanship guarantee. We stand behind the quality of our work and will return to address any issues." },
          ].map(({ q, a }) => (
            <div key={q} className="mb-6 bg-card rounded-xl p-5 border border-border">
              <h3 className="font-display font-bold text-base text-navy mb-2">{q}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
