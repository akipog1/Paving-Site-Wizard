import heroDriveway from "@/assets/hero-driveway.jpg";
import QuoteForm from "@/components/QuoteForm";
import { CheckCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function CheapDriveways() {
  return (
    <>
      <title>Cheap Driveways Glasgow | Affordable Driveway Options 2025 | AB Paving</title>
      <meta
        name="description"
        content="Looking for a cheap driveway in Glasgow? Explore affordable options including gravel and budget block paving. Free, honest quotes from AB Paving."
      />

      <section className="relative h-72 md:h-96">
        <img src={heroDriveway} alt="Affordable driveway Glasgow" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-12">
          <div className="text-primary-foreground">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Budget Options</p>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl">Cheap Driveways Glasgow</h1>
          </div>
        </div>
      </section>

      <div className="bg-navy py-4">
        <div className="container flex flex-wrap justify-center gap-8">
          {["Honest Pricing", "No Hidden Costs", "Free Quotes", "All Budgets"].map((t) => (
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
              <h2 className="section-title mb-2">Affordable Driveways in Glasgow — Your Options</h2>
              <span className="orange-accent-line" />
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                We understand that a new driveway is a significant investment for most homeowners. At AB Paving, we believe that quality paving doesn't have to break the bank — and we're honest about which options suit which budgets. This guide covers the most affordable driveway solutions available in Glasgow in 2025.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                The key to getting a driveway that feels affordable long-term is choosing the right surface for your needs — not just the cheapest option on the day. A cheap installation that fails within two years costs more than a well-priced job done properly from the start.
              </p>

              <h3 className="font-display font-bold text-xl text-navy mb-4">The Most Affordable Driveway Options in Glasgow</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  { name: "Gravel Driveways", price: "From £600", desc: "The most cost-effective surfaced driveway option. Fast to install, excellent drainage, and easy to maintain. Ideal for those looking for a clean, attractive driveway on a budget.", link: "/gravel-driveways-glasgow" },
                  { name: "Budget Block Paving", price: "From £2,200", desc: "Standard concrete block paving in classic grey or buff tones. Less expensive than premium block paving but still highly durable and professional-looking.", link: "/block-paving-driveways" },
                  { name: "Pattern Imprinted Concrete", price: "From £1,800", desc: "An affordable alternative to block paving that mimics the look of natural stone or block at a lower cost. Popular choice for budget-conscious homeowners.", link: "/contact" },
                  { name: "Tarmac", price: "From £1,200", desc: "A practical, hardwearing surface that's quicker to lay than block paving. Costs less upfront but lacks the premium appearance of block paving or gravel.", link: "/contact" },
                ].map((o) => (
                  <Link key={o.name} to={o.link} className="group bg-card border border-border rounded-xl p-5 hover:border-orange transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-display font-bold text-sm text-navy group-hover:text-orange transition-colors">{o.name}</p>
                      <span className="font-display font-bold text-xs text-orange bg-orange/10 px-2 py-0.5 rounded">{o.price}</span>
                    </div>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed">{o.desc}</p>
                  </Link>
                ))}
              </div>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Why Gravel is Our Top Budget Recommendation</h3>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                For homeowners with a tight budget, gravel remains our most recommended affordable option — and here's why it genuinely stacks up well against alternatives. A typical 30m² gravel driveway in Glasgow costs £1,200–£2,000 fully installed with sub-base, membrane, and edging. A comparable block paving installation would run £3,500–£5,000.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Gravel looks attractive, drains superbly (making it planning-compliant in Scotland), and can be topped up easily as needed. It's not ideal for every property — very steep slopes can cause stone scatter — but for the majority of Glasgow front driveways it's a smart, cost-effective choice.
              </p>
              <div className="bg-orange/10 border border-orange/30 rounded-xl p-5 mb-8">
                <h3 className="font-display font-bold text-base text-navy mb-2">See Our Full Gravel Driveway Pricing</h3>
                <p className="font-body text-sm text-muted-foreground mb-3">Our detailed gravel driveway cost guide breaks down prices by size and specification, so you can budget accurately before you contact us.</p>
                <Link to="/gravel-driveways-cost-glasgow" className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-navy-dark transition-colors">
                  View Gravel Cost Guide →
                </Link>
              </div>

              <h3 className="font-display font-bold text-xl text-navy mb-4">How to Get the Best Value for Money</h3>
              <div className="space-y-3 mb-8">
                {[
                  { t: "Get multiple quotes", d: "Always compare at least 2–3 quotes. Be wary of quotes significantly below market rate — these often exclude sub-base, edging, or proper excavation." },
                  { t: "Choose the right surface for your property", d: "Don't overspend on premium block paving if a well-installed gravel driveway will serve you equally well. Match the surface to your needs and budget." },
                  { t: "Don't skip the sub-base", d: "A proper MOT Type 1 sub-base adds cost upfront but dramatically extends the life of any surface. Skimping here is the single biggest cause of premature driveway failure." },
                  { t: "Ask for an itemised quote", d: "A professional contractor will always be willing to break down their quote. This helps you understand exactly what you're paying for and compare quotes fairly." },
                  { t: "Plan for the long term", d: "A slightly higher initial investment in block paving, for example, will pay off over 25+ years compared to gravel that needs topping up every 3–5 years." },
                ].map(({ t, d }) => (
                  <div key={t} className="flex items-start gap-3 p-4 bg-muted rounded-xl">
                    <CheckCircle size={16} className="text-orange flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-display font-bold text-sm text-navy">{t}</p>
                      <p className="font-body text-sm text-muted-foreground">{d}</p>
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Frequently Asked Questions</h3>
              <div className="space-y-4">
                {[
                  { q: "What is the cheapest driveway in Glasgow?", a: "Gravel is consistently the cheapest fully surfaced driveway option. For a small driveway (up to 20m²), we can install a quality gravel driveway with sub-base and edging for as little as £800–£1,200." },
                  { q: "Can I get a driveway for under £1,000?", a: "For a small driveway (around 15–20m²), yes — a basic gravel installation can fall within this budget. It depends on access, ground conditions, and the gravel type chosen. Contact us for a free quote." },
                  { q: "Is cheap block paving worth it?", a: "Entry-level block paving using standard concrete pavers is still a quality product that will last 20+ years when properly installed. The main difference between budget and premium block paving is the paver style and finish, not the durability." },
                  { q: "Do you offer payment options?", a: "We typically require a deposit on confirmation with the balance on completion. For larger projects, we can discuss staged payments. Contact us to discuss your specific situation." },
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
                <h3 className="font-display font-bold text-xl text-navy mb-1">Get a Free Quote</h3>
                <p className="font-body text-sm text-muted-foreground mb-5">Tell us about your driveway and we'll give you the most competitive honest price.</p>
                <QuoteForm compact />
                <div className="mt-4 pt-4 border-t border-border text-center">
                  <p className="font-body text-sm text-muted-foreground mb-2">Or call us directly</p>
                  <a href="tel:07432421978" className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold px-6 py-3 rounded-lg w-full justify-center hover:bg-navy-dark transition-colors">
                    <Phone size={16} /> 07432 421 978
                  </a>
                </div>
                <div className="mt-4 pt-4 border-t border-border space-y-2">
                  <p className="font-display font-bold text-xs text-navy uppercase tracking-wider">Related Pages</p>
                  <Link to="/gravel-driveways-glasgow" className="block font-body text-sm text-orange hover:underline">Gravel Driveways Glasgow</Link>
                  <Link to="/gravel-driveways-cost-glasgow" className="block font-body text-sm text-orange hover:underline">Gravel Cost Guide</Link>
                  <Link to="/block-paving-driveways" className="block font-body text-sm text-orange hover:underline">Block Paving Driveways</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
