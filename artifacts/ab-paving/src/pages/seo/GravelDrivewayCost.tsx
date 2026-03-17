import heroDriveway from "@/assets/hero-driveway.jpg";
import QuoteForm from "@/components/QuoteForm";
import { CheckCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function GravelDrivewayCost() {
  return (
    <>
      <title>Gravel Driveway Cost Glasgow 2025 | Price Guide | AB Paving</title>
      <meta
        name="description"
        content="How much does a gravel driveway cost in Glasgow? Full 2025 price guide covering small, medium, and large driveways. Free quotes from AB Paving."
      />

      <section className="relative h-72 md:h-96">
        <img src={heroDriveway} alt="Gravel driveway cost Glasgow" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-12">
          <div className="text-primary-foreground">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Price Guide</p>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl">Gravel Driveway Cost Glasgow</h1>
          </div>
        </div>
      </section>

      <div className="bg-navy py-4">
        <div className="container flex flex-wrap justify-center gap-8">
          {["Updated 2025", "All Sizes Covered", "Includes Labour", "Free Quotes"].map((t) => (
            <div key={t} className="flex items-center gap-2 text-primary-foreground font-body text-sm">
              <CheckCircle size={14} className="text-orange" /> {t}
            </div>
          ))}
        </div>
      </div>

      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="section-title mb-2">How Much Does a Gravel Driveway Cost in Glasgow?</h2>
              <span className="orange-accent-line" />
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Gravel driveways are consistently one of the most affordable surfacing options available to Glasgow homeowners. Compared to block paving or tarmac, gravel offers a significant cost saving — particularly for larger driveways — without compromising on appearance or functionality.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                Below is an up-to-date guide to gravel driveway costs in Glasgow and the surrounding areas, based on typical projects completed by our team in 2024–2025.
              </p>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Gravel Driveway Price Table — Glasgow 2025</h3>
              <div className="overflow-x-auto mb-8">
                <table className="w-full font-body text-sm border-collapse">
                  <thead>
                    <tr className="bg-navy text-primary-foreground">
                      <th className="text-left p-3 font-display font-bold rounded-tl-lg">Size</th>
                      <th className="text-left p-3 font-display font-bold">Approx. Area</th>
                      <th className="text-left p-3 font-display font-bold">Supply & Install</th>
                      <th className="text-left p-3 font-display font-bold rounded-tr-lg">Incl. Sub-base</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { size: "Small", area: "Up to 20m²", basic: "£500–£900", full: "£800–£1,400" },
                      { size: "Medium", area: "20–40m²", basic: "£900–£1,800", full: "£1,500–£2,800" },
                      { size: "Large", area: "40–70m²", basic: "£1,800–£3,000", full: "£2,800–£4,500" },
                      { size: "Extra Large", area: "70m²+", basic: "POA", full: "POA" },
                    ].map((r, i) => (
                      <tr key={r.size} className={i % 2 === 0 ? "bg-muted" : "bg-card"}>
                        <td className="p-3 font-display font-semibold text-navy">{r.size}</td>
                        <td className="p-3 text-muted-foreground">{r.area}</td>
                        <td className="p-3 text-muted-foreground">{r.basic}</td>
                        <td className="p-3 font-display font-semibold text-navy">{r.full}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-body text-xs text-muted-foreground mb-8">
                Prices include excavation, weed membrane, edging, and gravel. Sub-base prices include 100mm compacted MOT Type 1. All prices are guidelines — contact us for a free, itemised quote for your specific project.
              </p>

              <h3 className="font-display font-bold text-xl text-navy mb-4">What Affects the Cost of a Gravel Driveway?</h3>
              <div className="space-y-3 mb-8">
                {[
                  { title: "Driveway size", desc: "The single biggest factor. Larger areas require more excavation, membrane, sub-base material, and gravel." },
                  { title: "Depth of excavation", desc: "If your existing surface is intact and level, excavation costs are minimal. Deep or problem ground increases cost." },
                  { title: "Sub-base requirement", desc: "Soft or waterlogged ground requires a deeper MOT Type 1 sub-base for stability. This adds cost but is essential for longevity." },
                  { title: "Type of gravel", desc: "Pea gravel and standard crushed stone are the most affordable. Premium decorative stone, slate chips, and self-binding gravel cost more." },
                  { title: "Edging choice", desc: "Timber edging is the most cost-effective. Block edging or metal edging adds a small premium but looks more refined." },
                  { title: "Access and preparation", desc: "Difficult access, steep slopes, or the need to remove large amounts of existing material can increase the overall cost." },
                ].map(({ title, desc }) => (
                  <div key={title} className="flex items-start gap-3 bg-muted rounded-xl p-4">
                    <CheckCircle size={16} className="text-orange flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-display font-bold text-sm text-navy">{title}</p>
                      <p className="font-body text-sm text-muted-foreground">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Gravel vs Block Paving — Cost Comparison</h3>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                For a typical medium-sized driveway (around 30m²), gravel is usually 40–60% cheaper than block paving when comparing full installation costs. Block paving for a 30m² driveway typically runs £3,000–£5,000 in Glasgow, whereas a comparable gravel installation would be £1,200–£2,200.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-6">
                However, block paving has a longer lifespan, higher property value impact, and lower ongoing maintenance than loose gravel. Our detailed comparison guide covers all the factors to help you decide.
              </p>
              <div className="flex gap-4 flex-wrap mb-8">
                <Link to="/gravel-vs-block-paving-glasgow" className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-navy-dark transition-colors">
                  Gravel vs Block Paving Guide →
                </Link>
                <Link to="/gravel-driveways-glasgow" className="inline-flex items-center gap-2 border-2 border-navy text-navy font-display font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-navy hover:text-primary-foreground transition-colors">
                  Gravel Driveways Service →
                </Link>
              </div>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Frequently Asked Questions</h3>
              <div className="space-y-4">
                {[
                  { q: "Is a gravel driveway the cheapest option?", a: "In most cases, yes. Gravel is typically the most affordable surfaced driveway option in Glasgow. Tarmac is comparable for very large areas, but for most residential driveways, gravel is the most cost-effective choice." },
                  { q: "Are there any hidden costs?", a: "When we quote, we include excavation, membrane, sub-base, edging, and gravel. The only potential addition is if ground conditions require unexpected extra excavation depth, which we'll flag during our free site visit." },
                  { q: "Can I save money by doing it myself?", a: "DIY gravel driveways are possible for small areas, but without the correct sub-base and edging, gravel tends to shift, sink, and spread quickly. A properly installed gravel driveway by professionals will last far longer and look much better." },
                  { q: "Does the price include gravel top-ups in future?", a: "No — the installation price covers the initial full depth of gravel. Gravel driveways may need a light top-up every few years, which is an inexpensive job. We're happy to supply additional gravel at competitive rates." },
                ].map(({ q, a }) => (
                  <div key={q} className="bg-muted rounded-xl p-5">
                    <h4 className="font-display font-bold text-base text-navy mb-2">{q}</h4>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{a}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="bg-card rounded-2xl p-6 border border-border shadow-lg sticky top-24">
                <h3 className="font-display font-bold text-xl text-navy mb-1">Get a Free Price</h3>
                <p className="font-body text-sm text-muted-foreground mb-5">Tell us about your driveway and we'll give you an accurate, no-obligation quote.</p>
                <QuoteForm compact />
                <div className="mt-4 pt-4 border-t border-border text-center">
                  <p className="font-body text-sm text-muted-foreground mb-2">Prefer to call?</p>
                  <a href="tel:07432421978" className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold px-6 py-3 rounded-lg w-full justify-center hover:bg-navy-dark transition-colors">
                    <Phone size={16} /> 07432 421 978
                  </a>
                </div>
                <div className="mt-4 pt-4 border-t border-border space-y-2">
                  <p className="font-display font-bold text-xs text-navy uppercase tracking-wider">Related Pages</p>
                  <Link to="/gravel-driveways-glasgow" className="block font-body text-sm text-orange hover:underline">Gravel Driveways Glasgow</Link>
                  <Link to="/cheap-driveways-glasgow" className="block font-body text-sm text-orange hover:underline">Cheap Driveways Glasgow</Link>
                  <Link to="/driveway-cost-glasgow" className="block font-body text-sm text-orange hover:underline">Full Driveway Cost Guide</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
