import heroDriveway from "@/assets/hero-driveway.jpg";
import QuoteForm from "@/components/QuoteForm";
import { CheckCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function GravelVsBlockPaving() {
  return (
    <>
      <title>Gravel vs Block Paving Glasgow | Which Driveway is Best? | AB Paving</title>
      <meta
        name="description"
        content="Gravel vs block paving — an honest comparison for Glasgow homeowners. Cost, durability, maintenance, and drainage. Expert advice from AB Paving."
      />

      <section className="relative h-72 md:h-96">
        <img src={heroDriveway} alt="Gravel vs block paving driveway Glasgow" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-12">
          <div className="text-primary-foreground">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Comparison Guide</p>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl">Gravel vs Block Paving Glasgow</h1>
          </div>
        </div>
      </section>

      <div className="bg-navy py-4">
        <div className="container flex flex-wrap justify-center gap-8">
          {["Cost Comparison", "Durability", "Maintenance", "Drainage"].map((t) => (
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
              <h2 className="section-title mb-2">Gravel vs Block Paving — Which Is Right for Your Glasgow Home?</h2>
              <span className="orange-accent-line" />
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Gravel and block paving are two of the most popular driveway options for Glasgow homeowners, and choosing between them comes down to a combination of budget, aesthetics, and how you plan to use your driveway. This guide covers every key factor to help you make the right decision.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                At AB Paving, we install both surfaces to a professional standard — so our advice here is genuinely impartial. We'll always recommend the surface that best suits your property, budget, and long-term needs.
              </p>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Side-by-Side Comparison</h3>
              <div className="overflow-x-auto mb-8">
                <table className="w-full font-body text-sm border-collapse">
                  <thead>
                    <tr className="bg-navy text-primary-foreground">
                      <th className="text-left p-3 font-display font-bold rounded-tl-lg">Factor</th>
                      <th className="text-left p-3 font-display font-bold">Gravel</th>
                      <th className="text-left p-3 font-display font-bold rounded-tr-lg">Block Paving</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { factor: "Installation Cost (30m²)", gravel: "£1,200–£2,200", block: "£3,500–£5,500" },
                      { factor: "Installation Time", gravel: "1–2 days", block: "3–5 days" },
                      { factor: "Lifespan", gravel: "10–20 years", block: "25–40 years" },
                      { factor: "Drainage", gravel: "Excellent (permeable)", block: "Good (permeable options available)" },
                      { factor: "Maintenance", gravel: "Low (raking, topping up)", block: "Very low (occasional re-sanding)" },
                      { factor: "Kerb Appeal", gravel: "Traditional / natural", block: "Premium / formal" },
                      { factor: "Property Value Impact", gravel: "Moderate", block: "Higher" },
                      { factor: "Repairability", gravel: "Very easy (top up)", block: "Excellent (individual blocks)" },
                      { factor: "Planning Compliance (Scotland)", gravel: "Yes (permeable)", block: "Yes (permeable options)" },
                    ].map((r, i) => (
                      <tr key={r.factor} className={i % 2 === 0 ? "bg-muted" : "bg-card"}>
                        <td className="p-3 font-display font-semibold text-navy">{r.factor}</td>
                        <td className="p-3 text-muted-foreground">{r.gravel}</td>
                        <td className="p-3 text-muted-foreground">{r.block}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Cost — Gravel Wins Clearly</h3>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Gravel is significantly cheaper to install than block paving for most driveway sizes. For a typical Glasgow front driveway of around 25–35m², gravel can be professionally installed with sub-base, weed membrane, and edging for £1,200–£2,500. A comparable block paving installation would typically cost £3,500–£6,000.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                However, block paving's longer lifespan means the cost-per-year comparison is closer than the upfront numbers suggest. A gravel driveway lasting 15 years at £2,000 works out at roughly £133/year. A block paving driveway lasting 35 years at £5,000 works out at £143/year. Very comparable over the long run.
              </p>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Durability — Block Paving Lasts Longer</h3>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                A properly installed block paving driveway with a sound sub-base will last 25–40 years with minimal maintenance. Gravel driveways typically need a light top-up every 3–5 years as stone disperses or compacts down. The core installation (sub-base, edging, membrane) can last 15–20+ years, but the gravel surface itself requires more active management.
              </p>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Drainage — Both Perform Well in Glasgow's Climate</h3>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                Both gravel and block paving can meet Scottish planning requirements for permeable front garden surfacing. Gravel is naturally 100% permeable. Block paving can be installed on a permeable sub-base (using gapped joints and open-textured bedding sand) to achieve the same compliance. Both surfaces cope well with Glasgow's frequent rain — avoiding the surface water pooling that plagues impermeable concrete and tarmac.
              </p>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Which Should You Choose?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="bg-card border-2 border-orange/30 rounded-xl p-5">
                  <p className="font-display font-extrabold text-sm text-navy mb-2">Choose Gravel if you...</p>
                  {["Have a tighter budget", "Want fast installation", "Prefer a natural, traditional look", "Have a flat or gently sloping driveway", "Are happy with occasional top-ups"].map((p) => (
                    <div key={p} className="flex items-start gap-2 font-body text-xs text-muted-foreground mt-1.5">
                      <CheckCircle size={12} className="text-orange flex-shrink-0 mt-0.5" /> {p}
                    </div>
                  ))}
                </div>
                <div className="bg-card border-2 border-navy/20 rounded-xl p-5">
                  <p className="font-display font-extrabold text-sm text-navy mb-2">Choose Block Paving if you...</p>
                  {["Want a premium, long-lasting finish", "Plan to sell the property", "Want truly minimal maintenance", "Have a steep or curved driveway", "Want maximum kerb appeal"].map((p) => (
                    <div key={p} className="flex items-start gap-2 font-body text-xs text-muted-foreground mt-1.5">
                      <CheckCircle size={12} className="text-navy flex-shrink-0 mt-0.5" /> {p}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 flex-wrap mb-8">
                <Link to="/gravel-driveways-glasgow" className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-navy-dark transition-colors">
                  View Gravel Driveways →
                </Link>
                <Link to="/block-paving-driveways" className="inline-flex items-center gap-2 border-2 border-navy text-navy font-display font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-navy hover:text-primary-foreground transition-colors">
                  View Block Paving →
                </Link>
              </div>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Frequently Asked Questions</h3>
              <div className="space-y-4">
                {[
                  { q: "Is gravel or block paving better for adding value?", a: "Block paving generally adds more value to a property — particularly premium natural stone block paving. A high-quality block paving driveway can add 5–10% to property value. Gravel adds some value but less than block paving." },
                  { q: "Which is better for a steep driveway?", a: "Block paving is generally preferable for steep driveways. Gravel on steep slopes tends to slide and scatter, requiring more frequent maintenance. On steeper gradients, we'd typically recommend block paving or self-binding gravel as alternatives." },
                  { q: "Is gravel noisy underfoot and under tyres?", a: "Gravel produces a characteristic crunching sound which some homeowners actually prefer as a security feature (it makes approaching vehicles and pedestrians audible). If noise is a concern, self-binding gravel or block paving are quieter alternatives." },
                  { q: "Can I switch from gravel to block paving later?", a: "Yes — gravel driveways can be converted to block paving at a later date. The existing sub-base may be suitable depending on its depth and condition. We'll assess this during a free site visit." },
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
                <h3 className="font-display font-bold text-xl text-navy mb-1">Not Sure Which to Choose?</h3>
                <p className="font-body text-sm text-muted-foreground mb-5">Let us visit your property and give you honest advice — completely free and with no obligation.</p>
                <QuoteForm compact />
                <div className="mt-4 pt-4 border-t border-border text-center">
                  <p className="font-body text-sm text-muted-foreground mb-2">Or call us</p>
                  <a href="tel:07432421978" className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold px-6 py-3 rounded-lg w-full justify-center hover:bg-navy-dark transition-colors">
                    <Phone size={16} /> 07432 421 978
                  </a>
                </div>
                <div className="mt-4 pt-4 border-t border-border space-y-2">
                  <p className="font-display font-bold text-xs text-navy uppercase tracking-wider">Compare & Explore</p>
                  <Link to="/gravel-driveways-glasgow" className="block font-body text-sm text-orange hover:underline">Gravel Driveways Glasgow</Link>
                  <Link to="/block-paving-driveways" className="block font-body text-sm text-orange hover:underline">Block Paving Driveways</Link>
                  <Link to="/gravel-driveways-cost-glasgow" className="block font-body text-sm text-orange hover:underline">Gravel Cost Guide</Link>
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
