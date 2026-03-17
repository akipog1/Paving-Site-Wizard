import { Link } from "react-router-dom";
import serviceDriveway from "@/assets/service-driveway.jpg";
import QuoteForm from "@/components/QuoteForm";
import { Phone } from "lucide-react";

export default function DrivewayCostGlasgow() {
  return (
    <>
      <title>Driveway Cost Glasgow 2025 | How Much Does a New Driveway Cost? | AB Paving</title>
      <meta name="description" content="How much does a new driveway cost in Glasgow? Full price guide for block paving, resin, and concrete driveways. Get a free quote from AB Paving." />

      {/* Hero */}
      <section className="relative h-64 md:h-80">
        <img src={serviceDriveway} alt="Block paving driveway cost Glasgow" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-10">
          <div className="text-primary-foreground">
            <p className="font-body text-orange font-semibold text-sm mb-2 uppercase tracking-widest">Guide</p>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl">Driveway Cost Glasgow — 2025 Price Guide</h1>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <article className="lg:col-span-2 prose-none">
              <h2 className="section-title mb-2">How Much Does a New Driveway Cost in Glasgow?</h2>
              <span className="orange-accent-line" />

              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                One of the most common questions we receive at AB Paving is: "How much will my new driveway cost?" The honest answer is that it depends on several factors — but in this guide, we'll break down typical costs for different driveway types in Glasgow so you can plan your budget with confidence.
              </p>

              <h3 className="font-display font-bold text-xl text-navy mt-8 mb-3">Average Driveway Costs in Glasgow (2025)</h3>
              <div className="overflow-x-auto mb-6">
                <table className="w-full font-body text-sm border-collapse">
                  <thead>
                    <tr className="bg-navy text-primary-foreground">
                      <th className="text-left p-3 font-display font-bold rounded-tl-lg">Driveway Type</th>
                      <th className="text-left p-3 font-display font-bold">Small (up to 30m²)</th>
                      <th className="text-left p-3 font-display font-bold">Medium (30–60m²)</th>
                      <th className="text-left p-3 font-display font-bold rounded-tr-lg">Large (60m²+)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { type: "Block Paving", small: "£2,500–£4,000", med: "£4,000–£7,500", large: "£7,500+" },
                      { type: "Resin Bound", small: "£2,000–£3,500", med: "£3,500–£6,500", large: "£6,500+" },
                      { type: "Concrete", small: "£1,500–£2,500", med: "£2,500–£4,500", large: "£4,500+" },
                      { type: "Tarmac", small: "£1,200–£2,000", med: "£2,000–£3,500", large: "£3,500+" },
                    ].map((row, i) => (
                      <tr key={row.type} className={i % 2 === 0 ? "bg-card" : "bg-muted"}>
                        <td className="p-3 font-display font-bold text-navy">{row.type}</td>
                        <td className="p-3">{row.small}</td>
                        <td className="p-3">{row.med}</td>
                        <td className="p-3">{row.large}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-body text-xs text-muted-foreground mb-6 italic">*Prices are indicative and include materials, labour, and basic ground preparation. Actual costs vary based on site conditions and specification.</p>

              <h3 className="font-display font-bold text-xl text-navy mt-8 mb-3">What Affects the Cost of a Driveway in Glasgow?</h3>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">Several key factors influence how much your driveway will cost:</p>
              <div className="space-y-4 mb-6">
                {[
                  { title: "Size of the Driveway", desc: "The most significant factor. A small single-car driveway will cost considerably less than a large double or triple-car driveway. Most paving contractors price per square metre." },
                  { title: "Type of Material", desc: "Block paving and natural stone are premium options that cost more than concrete or tarmac, but offer greater durability, aesthetics, and long-term value." },
                  { title: "Groundwork Required", desc: "If your ground requires significant excavation, drainage work, or a new sub-base, costs will be higher. Sites with difficult access or steep gradients also add to the price." },
                  { title: "Existing Surface Removal", desc: "Removing an old concrete or tarmac driveway adds to the cost, typically £300–£800 depending on size and thickness." },
                  { title: "Design Complexity", desc: "Intricate patterns, multiple colours, decorative borders, and curved edges require more skill and time — this is reflected in the price." },
                  { title: "Location", desc: "Glasgow driveway prices are broadly in line with the Scottish average. Premium suburbs such as Newton Mearns, Giffnock, and Bearsden tend to have similar material costs but slightly higher labour rates." },
                ].map(({ title, desc }) => (
                  <div key={title} className="bg-card border border-border rounded-xl p-4">
                    <h4 className="font-display font-bold text-sm text-navy mb-1">{title}</h4>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>

              <h3 className="font-display font-bold text-xl text-navy mt-8 mb-3">Block Paving Driveways in Glasgow — Is It Worth the Cost?</h3>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Block paving is our most popular driveway type for good reason. While the upfront cost is higher than tarmac or concrete, block paving offers significant advantages that make it a worthwhile investment for Glasgow homeowners:
              </p>
              <ul className="space-y-2 mb-6">
                {[
                  "Lifespan of 25–40 years with basic maintenance",
                  "Individual blocks can be replaced if damaged — no need to redo the entire driveway",
                  "Huge range of patterns, colours, and styles to match your home",
                  "Adds real value to your property — often cited as a key factor by estate agents",
                  "Permeable options available to comply with Scottish planning requirements",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 font-body text-sm">
                    <span className="text-orange mt-1">✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <h3 className="font-display font-bold text-xl text-navy mt-8 mb-3">How to Get an Accurate Driveway Quote in Glasgow</h3>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                The only way to get an accurate price for your specific driveway is to have a contractor visit your property. Be wary of any company that gives you a firm quote without seeing the site — every driveway project is different, and hidden ground conditions, drainage issues, or access problems can significantly affect the final cost.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                At AB Paving, we offer free, no-obligation site visits across Glasgow and surrounding areas including Giffnock, Newton Mearns, Clarkston, Thornliebank, and Barrhead. We'll assess your site thoroughly and provide a detailed written quote with no hidden extras.
              </p>

              {/* Internal links */}
              <div className="bg-muted rounded-xl p-5 mb-6">
                <p className="font-display font-bold text-sm text-navy mb-3">Related Guides & Pages</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Block Paving vs Resin Driveways", to: "/block-paving-vs-resin-driveways" },
                    { label: "How Long Do Block Paving Driveways Last?", to: "/how-long-do-block-paving-driveways-last" },
                    { label: "Block Paving Driveways Glasgow", to: "/block-paving-driveways" },
                    { label: "Driveways Newton Mearns", to: "/driveways-newton-mearns" },
                    { label: "Driveways Giffnock", to: "/driveways-giffnock" },
                  ].map((l) => (
                    <Link key={l.to} to={l.to} className="font-body text-xs bg-card border border-border px-3 py-1.5 rounded-full text-navy hover:bg-orange hover:text-navy hover:border-orange transition-all">
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <div>
              <div className="bg-card rounded-2xl p-6 border border-border shadow-lg sticky top-24">
                <h3 className="font-display font-bold text-lg text-navy mb-1">Get a Free Quote</h3>
                <p className="font-body text-sm text-muted-foreground mb-4">Find out exactly how much your driveway will cost — free site visit included.</p>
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
