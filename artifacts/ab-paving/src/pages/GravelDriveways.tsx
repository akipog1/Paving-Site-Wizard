import heroDriveway from "@/assets/hero-driveway.jpg";
import serviceDriveway from "@/assets/service-driveway.jpg";
import QuoteForm from "@/components/QuoteForm";
import { CheckCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  "Cost-effective — typically 50–70% less expensive than block paving",
  "Fast installation — most driveways completed in 1–2 days",
  "Fully permeable — excellent natural drainage, meets Scottish planning requirements",
  "Traditional decorative look that suits a wide range of property styles",
  "Easy to maintain — simply rake and top up as needed",
  "Wide range of stone colours and grades available",
  "Self-binding options available for a more stable surface",
  "Naturally slip-resistant in wet Scottish weather",
];

const gravelTypes = [
  {
    name: "Pea Gravel",
    desc: "Small, smooth, rounded stones in natural buff or golden tones. Popular for front gardens and pathways. Comfortable underfoot and attractive year-round.",
  },
  {
    name: "Decorative Stone",
    desc: "Larger angular stones in a variety of colours including slate grey, golden flint, and white. Adds a premium finish with excellent drainage.",
  },
  {
    name: "Crushed Granite",
    desc: "Highly durable angular granite chips in grey and pink tones. Compact well underfoot, resistant to displacement, and long-lasting even under vehicle traffic.",
  },
  {
    name: "Self-Binding Gravel",
    desc: "A blend of gravel and fine stone dust that compacts to form a firm, stable surface. Ideal where a more solid finish is needed without the cost of block paving.",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Site Assessment",
    desc: "We visit your property to assess the area, existing surface, drainage, and access. We'll advise on the best gravel type and depth for your specific driveway.",
  },
  {
    num: "02",
    title: "Excavation & Edging",
    desc: "We excavate to the correct depth (typically 100–150mm) and install containment edging — timber, block, or metal — to prevent gravel from spreading onto paths and roads.",
  },
  {
    num: "03",
    title: "Membrane & Sub-base",
    desc: "A weed-suppressing membrane is laid, followed by a compacted MOT Type 1 sub-base to ensure a stable foundation and long-term performance.",
  },
  {
    num: "04",
    title: "Gravel Laying & Levelling",
    desc: "Your chosen gravel is spread and hand-raked to an even depth of approximately 50mm. We leave the site clean and tidy, ready for use immediately.",
  },
];

export default function GravelDriveways() {
  return (
    <>
      <title>Gravel Driveways Glasgow | Affordable Stone Driveways G46 & Surrounding Areas | AB Paving</title>
      <meta
        name="description"
        content="Affordable gravel driveways in Glasgow — fast installation, excellent drainage, and a traditional look. Free quotes from AB Paving. Fully insured. Call 07432 421 978."
      />

      {/* Hero */}
      <section className="relative h-72 md:h-96">
        <img
          src={heroDriveway}
          alt="Gravel driveway Glasgow"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-12">
          <div className="text-primary-foreground">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Services</p>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl">Gravel Driveways Glasgow</h1>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <div className="bg-navy py-4">
        <div className="container flex flex-wrap justify-center gap-8">
          {[
            "Cost-Effective",
            "Fast Installation",
            "Excellent Drainage",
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
              <h2 className="section-title mb-2">Gravel Driveways in Glasgow</h2>
              <span className="orange-accent-line" />
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                A gravel driveway is one of the most cost-effective and practical surfacing options available for Glasgow homeowners. With fast installation times, outstanding drainage, and a classic look that suits everything from traditional stone properties to modern new builds, gravel remains a popular choice across the city and surrounding areas.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                At AB Paving, we install gravel driveways to a professional standard — proper excavation, weed membrane, compacted sub-base, and quality stone laid to the correct depth. The result is a driveway that performs well, stays in place, and looks great for years with minimal upkeep.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                Whether you want a simple, affordable front driveway or a more decorative finish using premium stone, our experienced team will advise on the best approach for your property and budget.
              </p>

              {/* Benefits */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">Benefits of Gravel Driveways</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {benefits.map((b) => (
                  <div key={b} className="flex items-start gap-2 font-body text-sm text-foreground">
                    <CheckCircle size={15} className="text-orange flex-shrink-0 mt-0.5" />
                    {b}
                  </div>
                ))}
              </div>

              {/* Gravel types */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">Types of Gravel We Supply & Install</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {gravelTypes.map((g) => (
                  <div key={g.name} className="bg-card border border-border rounded-xl p-5">
                    <p className="font-display font-bold text-sm text-navy mb-2">{g.name}</p>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed">{g.desc}</p>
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

              {/* Pricing */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">Gravel Driveway Pricing Guide</h3>
              <div className="overflow-x-auto mb-8">
                <table className="w-full font-body text-sm border-collapse">
                  <thead>
                    <tr className="bg-navy text-primary-foreground">
                      <th className="text-left p-3 font-display font-bold rounded-tl-lg">Driveway Size</th>
                      <th className="text-left p-3 font-display font-bold">Approx. Area</th>
                      <th className="text-left p-3 font-display font-bold rounded-tr-lg">Typical Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { size: "Small", area: "Up to 20m²", cost: "£600–£1,200" },
                      { size: "Medium", area: "20–50m²", cost: "£1,200–£2,500" },
                      { size: "Large", area: "50m²+", cost: "£2,500+" },
                    ].map((row, i) => (
                      <tr key={row.size} className={i % 2 === 0 ? "bg-muted" : "bg-card"}>
                        <td className="p-3 font-display font-semibold text-navy">{row.size}</td>
                        <td className="p-3 text-muted-foreground">{row.area}</td>
                        <td className="p-3 font-display font-semibold text-navy">{row.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-body text-xs text-muted-foreground mb-8">
                Prices include excavation, membrane, sub-base, edging, and gravel. All quotes are free, no-obligation, and itemised. Final cost depends on site conditions, stone choice, and access.
              </p>

              {/* CTA callout */}
              <div className="bg-orange/10 border border-orange/30 rounded-xl p-5 mb-8">
                <h3 className="font-display font-bold text-base text-navy mb-2">
                  Comparing Gravel with Block Paving?
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-3">
                  Not sure which surface is right for your Glasgow property? We're happy to advise. Block paving offers a longer lifespan and more formal appearance, while gravel is faster to install and more budget-friendly.
                </p>
                <Link
                  to="/block-paving-driveways"
                  className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-navy-dark transition-colors"
                >
                  View Block Paving Driveways →
                </Link>
              </div>

              {/* FAQ */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">Gravel Driveway FAQs</h3>
              <div className="space-y-4">
                {[
                  {
                    q: "Do weeds grow through gravel?",
                    a: "We always install a professional-grade weed-suppressing membrane beneath the gravel, which prevents the vast majority of weed growth. Some surface weeds may appear over time and can be removed easily with a hand fork or weed killer.",
                  },
                  {
                    q: "How long does a gravel driveway last?",
                    a: "With a properly installed sub-base and membrane, a gravel driveway can last 10–20 years or more. The gravel itself may need topping up every few years, which is an inexpensive and straightforward job.",
                  },
                  {
                    q: "Is gravel good for drainage?",
                    a: "Yes — gravel is fully permeable, meaning rainwater drains straight through rather than pooling on the surface. This makes it compliant with Scottish planning requirements for new front garden surfacing.",
                  },
                  {
                    q: "Will the gravel spread onto the road?",
                    a: "We always install containment edging around the perimeter of the driveway to prevent gravel from spreading. Choosing a larger grade stone or self-binding gravel further reduces scatter.",
                  },
                  {
                    q: "Is gravel suitable for a sloped driveway?",
                    a: "Gravel can work on gentle slopes, but steeper gradients require careful consideration of stone grade and edging. We'll advise honestly during our free site visit if we think a different surface would perform better for your specific slope.",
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
                  alt="Gravel driveway Glasgow"
                  className="w-full h-40 object-cover rounded-xl mb-4"
                />
                <h3 className="font-display font-bold text-xl text-navy mb-1">Get a Free Gravel Quote</h3>
                <p className="font-body text-sm text-muted-foreground mb-5">
                  Get your free, no-obligation gravel driveway quote today. We cover Glasgow and all surrounding areas.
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
