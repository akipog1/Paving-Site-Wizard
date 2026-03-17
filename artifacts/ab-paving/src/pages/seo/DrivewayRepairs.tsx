import heroDriveway from "@/assets/hero-driveway.jpg";
import QuoteForm from "@/components/QuoteForm";
import { CheckCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function DrivewayRepairs() {
  return (
    <>
      <title>Driveway Repairs Glasgow | Block Paving Repair Specialists | AB Paving</title>
      <meta
        name="description"
        content="Expert driveway repairs in Glasgow — sunken blocks, cracked edges, weed problems, and drainage issues fixed. Free quotes from AB Paving. Call 07432 421 978."
      />

      <section className="relative h-72 md:h-96">
        <img src={heroDriveway} alt="Driveway repairs Glasgow" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-12">
          <div className="text-primary-foreground">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Repair Service</p>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl">Driveway Repairs Glasgow</h1>
          </div>
        </div>
      </section>

      <div className="bg-navy py-4">
        <div className="container flex flex-wrap justify-center gap-8">
          {["Block Paving Repairs", "Re-sanding & Re-sealing", "Drainage Fixes", "Free Assessment"].map((t) => (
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
              <h2 className="section-title mb-2">Professional Driveway Repair Services in Glasgow</h2>
              <span className="orange-accent-line" />
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Not every driveway needs to be replaced. Many common driveway problems — sunken blocks, cracked edges, weed growth, joint sand loss, and poor drainage — can be fixed efficiently and cost-effectively without the disruption and expense of a full replacement.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                AB Paving provides professional driveway repair services across Glasgow and the surrounding areas. We'll carry out an honest assessment and tell you whether a repair or replacement is the smarter option for your specific situation.
              </p>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Common Driveway Problems We Fix</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  { title: "Sunken or Rocking Blocks", desc: "Individual blocks or areas that have sunk, shifted, or become unstable are lifted, the sub-base is re-compacted or built up, and the blocks are re-laid and re-jointed." },
                  { title: "Cracked or Damaged Edgings", desc: "Edge restraints that have cracked, broken, or shifted allow the driveway to spread. We remove and replace damaged edging to restore the driveway's integrity." },
                  { title: "Joint Sand Loss", desc: "Block paving joints lose their sand over time through rain and traffic. We clean the surface, re-fill joints with kiln-dried sand, and compact to restore stability." },
                  { title: "Weed Growth", desc: "Weeds in block paving joints are a common nuisance. We treat and remove weeds, re-fill with fresh jointing sand, and can apply a joint stabiliser to prevent regrowth." },
                  { title: "Poor Drainage / Pooling", desc: "Water pooling on the driveway surface indicates a fall or drainage issue. We can re-level affected areas and improve drainage channels to redirect surface water." },
                  { title: "Staining & Discolouration", desc: "Oil stains, algae growth, and general weathering can be addressed with professional cleaning and, where appropriate, a sealant application to protect and refresh the surface." },
                ].map(({ title, desc }) => (
                  <div key={title} className="bg-card border border-border rounded-xl p-5">
                    <p className="font-display font-bold text-sm text-navy mb-2">{title}</p>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Repair vs Replace — How Do You Decide?</h3>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                The decision to repair or replace depends on the extent of the damage, the age of the driveway, and the underlying cause of the problem. As a general guide:
              </p>
              <div className="space-y-3 mb-8">
                {[
                  { t: "Repair is usually the right call when...", d: "The damage is localised (affecting less than 25–30% of the surface), the driveway is less than 15 years old, the sub-base is fundamentally sound, and the repair cost is significantly less than replacement." },
                  { t: "Replacement makes more sense when...", d: "The driveway is old and extensively deteriorated, the sub-base has failed, drainage problems are widespread, or repeated repairs would cost nearly as much as a fresh installation." },
                  { t: "Our honest assessment", d: "We'll tell you honestly which option makes more financial sense for your driveway. We never push for a full replacement when a repair is the smarter choice." },
                ].map(({ t, d }) => (
                  <div key={t} className="flex items-start gap-3 bg-muted rounded-xl p-4">
                    <CheckCircle size={15} className="text-orange flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-display font-bold text-sm text-navy">{t}</p>
                      <p className="font-body text-sm text-muted-foreground">{d}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-orange/10 border border-orange/30 rounded-xl p-5 mb-8">
                <h3 className="font-display font-bold text-base text-navy mb-2">Thinking About a Full Replacement?</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-3">
                  If your driveway is beyond repair, we can replace it with a brand new block paving or gravel installation — fitted to the highest standard with a proper sub-base and 12-month guarantee.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link to="/block-paving-driveways" className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-navy-dark transition-colors">
                    Block Paving Driveways →
                  </Link>
                  <Link to="/gravel-driveways-glasgow" className="inline-flex items-center gap-2 border-2 border-navy text-navy font-display font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-navy hover:text-primary-foreground transition-colors">
                    Gravel Driveways →
                  </Link>
                </div>
              </div>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Frequently Asked Questions</h3>
              <div className="space-y-4">
                {[
                  { q: "How much does a driveway repair cost in Glasgow?", a: "Simple repairs such as re-sanding joints or lifting and re-laying a small area of sunken blocks typically cost £150–£500. More extensive repairs involving sub-base work or large-scale re-laying will cost more. We'll assess and quote for free." },
                  { q: "Can you repair just part of a block paving driveway?", a: "Yes — block paving is uniquely repairable in this way. Individual blocks can be lifted, the cause of the problem addressed, and the blocks re-laid. Where blocks are too worn or damaged to reuse, we can supply matching replacements." },
                  { q: "Do you repair other people's work?", a: "Yes — we regularly repair driveways installed by other contractors. We'll carry out an honest assessment and give you a fair quote regardless of who originally installed the driveway." },
                  { q: "Can driveway repairs be done in winter?", a: "Many repairs can be carried out year-round. We'll advise if weather conditions are unsuitable for a particular repair and reschedule where necessary." },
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
                <h3 className="font-display font-bold text-xl text-navy mb-1">Get a Repair Quote</h3>
                <p className="font-body text-sm text-muted-foreground mb-5">Tell us what's wrong and we'll assess your driveway and quote for free.</p>
                <QuoteForm compact />
                <div className="mt-4 pt-4 border-t border-border text-center">
                  <p className="font-body text-sm text-muted-foreground mb-2">Or call us directly</p>
                  <a href="tel:07432421978" className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold px-6 py-3 rounded-lg w-full justify-center hover:bg-navy-dark transition-colors">
                    <Phone size={16} /> 07432 421 978
                  </a>
                </div>
                <div className="mt-4 pt-4 border-t border-border space-y-2">
                  <p className="font-display font-bold text-xs text-navy uppercase tracking-wider">Related Pages</p>
                  <Link to="/5-signs-driveway-needs-replacing" className="block font-body text-sm text-orange hover:underline">5 Signs Your Driveway Needs Replacing</Link>
                  <Link to="/block-paving-driveways" className="block font-body text-sm text-orange hover:underline">Block Paving Driveways</Link>
                  <Link to="/driveway-cost-glasgow" className="block font-body text-sm text-orange hover:underline">Driveway Cost Glasgow</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
