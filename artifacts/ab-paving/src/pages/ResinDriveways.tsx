// ─────────────────────────────────────────────────────────────────────────────
// FUTURE SERVICE — NOT CURRENTLY ACTIVE
// Resin driveways are not offered as a primary service at this time.
// This page is kept for future reactivation. It is NOT linked from navigation,
// footer, or any public-facing page (except the blog comparison article).
// Route: /resin-driveways-glasgow  — preserved for SEO continuity only.
// ─────────────────────────────────────────────────────────────────────────────

import heroDriveway from "@/assets/hero-driveway.jpg";
import serviceDriveway from "@/assets/service-driveway.jpg";
import QuoteForm from "@/components/QuoteForm";
import { CheckCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  "Fully permeable — meets Scottish planning requirements for surface water drainage",
  "Smooth, seamless surface with no joints or loose aggregate",
  "Available in a wide range of aggregate colours and blends",
  "UV stable resin — won't fade or yellow in sunlight",
  "Extremely low maintenance — no weeds, no re-sanding",
  "Durable surface lifespan of 15–25 years when properly installed",
  "Slip-resistant texture — safer in wet Glasgow weather",
  "Can be installed over existing tarmac or concrete in some cases",
];

const processSteps = [
  { num: "01", title: "Site Survey", desc: "We assess your existing surface, drainage, and access to determine the best sub-base approach for your resin driveway." },
  { num: "02", title: "Base Preparation", desc: "Where required, we excavate and install a compacted sub-base, or assess the suitability of an existing concrete or tarmac base." },
  { num: "03", title: "Edging", desc: "Aluminium or concrete edge restraints are installed to contain the resin surface and give a clean, professional border." },
  { num: "04", title: "Resin Mixing", desc: "The two-part polyurethane resin is mixed with your chosen aggregate in precise ratios to ensure a consistent, high-quality finish." },
  { num: "05", title: "Application", desc: "The resin-bound mix is applied by hand and screeded to a consistent 18mm depth, ensuring a smooth, level, permeable surface." },
  { num: "06", title: "Curing", desc: "The surface cures within 24 hours in normal conditions. We advise avoiding use for 24 hours and vehicle traffic for 48 hours." },
];

export default function ResinDriveways() {
  return (
    <>
      <title>Resin Driveways Glasgow | Resin Bound Driveways | AB Paving</title>
      <meta
        name="description"
        content="Resin bound driveways in Glasgow — smooth, permeable, and low maintenance. Free quotes from AB Paving. Fully insured. Call 07432 421 978."
      />

      {/* Hero */}
      <section className="relative h-72 md:h-96">
        <img
          src={heroDriveway}
          alt="Resin bound driveway Glasgow"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-12">
          <div className="text-primary-foreground">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Services</p>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl">Resin Driveways Glasgow</h1>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <div className="bg-navy py-4">
        <div className="container flex flex-wrap justify-center gap-8">
          {[
            "Fully Permeable",
            "Low Maintenance",
            "15–25 Year Lifespan",
            "Free Quotes",
          ].map((t) => (
            <div key={t} className="flex items-center gap-2 text-primary-foreground font-body text-sm">
              <CheckCircle size={14} className="text-orange" />
              {t}
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="section-title mb-2">Resin Bound Driveways in Glasgow</h2>
              <span className="orange-accent-line" />
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Resin bound driveways have become increasingly popular across Glasgow as homeowners seek a modern, low-maintenance alternative to traditional block paving. The smooth, seamless surface looks fantastic, requires minimal upkeep, and — crucially — is fully permeable, making it compliant with Scottish planning regulations for front garden surfacing.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                At AB Paving, we install resin bound driveways using premium UV-stable polyurethane resin mixed with carefully graded natural aggregate. The result is a beautiful, durable surface that won't fade, won't produce loose stones, and won't require joint sanding or sealing.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                Resin driveways can often be installed over a sound existing tarmac or concrete base, which can reduce the overall cost and installation time. Where a new sub-base is required, we install it to the same high standards as all our block paving projects.
              </p>

              {/* Benefits */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">Benefits of Resin Driveways</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {benefits.map((b) => (
                  <div key={b} className="flex items-start gap-2 font-body text-sm text-foreground">
                    <CheckCircle size={15} className="text-orange flex-shrink-0 mt-0.5" />
                    {b}
                  </div>
                ))}
              </div>

              {/* Process */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">Installation Process</h3>
              <div className="space-y-4 mb-8">
                {processSteps.map((s) => (
                  <div key={s.num} className="flex gap-4 bg-card border border-border rounded-xl p-4">
                    <div className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="font-display font-extrabold text-sm text-orange">{s.num}</span>
                    </div>
                    <div>
                      <p className="font-display font-bold text-sm text-navy mb-1">{s.title}</p>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Comparison */}
              <div className="bg-orange/10 border border-orange/30 rounded-xl p-5 mb-8">
                <h3 className="font-display font-bold text-base text-navy mb-2">
                  Resin vs Block Paving — Which is Right for You?
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-3">
                  Not sure whether resin or block paving is the better choice for your Glasgow property? We've put together a detailed comparison covering cost, durability, maintenance, and drainage.
                </p>
                <Link
                  to="/block-paving-vs-resin-driveways"
                  className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-navy-dark transition-colors"
                >
                  Read the Full Comparison →
                </Link>
              </div>

              {/* FAQ */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">Resin Driveway FAQs</h3>
              <div className="space-y-4">
                {[
                  {
                    q: "Can resin be laid over my existing tarmac?",
                    a: "In many cases, yes — provided the existing tarmac is structurally sound, free from significant cracking, and properly graded. We assess this during our free site visit and will advise whether overlaying or a full excavation is recommended.",
                  },
                  {
                    q: "How much does a resin driveway cost in Glasgow?",
                    a: "Resin bound driveways typically cost £50–£85 per m² installed, depending on the size, aggregate choice, and whether a new sub-base is required. Contact us for a free, detailed quote.",
                  },
                  {
                    q: "How long does installation take?",
                    a: "Most resin driveway installations take 1–2 days. The surface cures within 24 hours and can withstand vehicle traffic within 48 hours.",
                  },
                  {
                    q: "Will the colour fade over time?",
                    a: "We use UV-stable polyurethane resin which is specifically designed to resist fading and yellowing from sunlight exposure. The aggregate colour remains vibrant for years.",
                  },
                  {
                    q: "Is a resin driveway slippery when wet?",
                    a: "No — the exposed aggregate surface provides natural grip and is considered safer than smooth concrete or tarmac in wet conditions. Particularly important in Glasgow's rainy climate.",
                  },
                ].map(({ q, a }) => (
                  <div key={q} className="bg-muted rounded-xl p-5">
                    <h4 className="font-display font-bold text-base text-navy mb-2">{q}</h4>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-card rounded-2xl p-6 border border-border shadow-lg sticky top-24">
                <img
                  src={serviceDriveway}
                  alt="Resin driveway Glasgow"
                  className="w-full h-40 object-cover rounded-xl mb-4"
                />
                <h3 className="font-display font-bold text-xl text-navy mb-1">Get a Free Resin Quote</h3>
                <p className="font-body text-sm text-muted-foreground mb-5">
                  Interested in a resin bound driveway? Get your free, no-obligation quote today.
                </p>
                <QuoteForm compact />
                <div className="mt-4 pt-4 border-t border-border text-center">
                  <p className="font-body text-sm text-muted-foreground mb-2">Or call us directly</p>
                  <a
                    href="tel:07432421978"
                    className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold px-6 py-3 rounded-lg w-full justify-center hover:bg-navy-dark transition-colors"
                  >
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
