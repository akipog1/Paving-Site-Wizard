import { Link } from "react-router-dom";
import serviceDriveway from "@/assets/service-driveway.jpg";
import heroDriveway from "@/assets/hero-driveway.jpg";
import QuoteForm from "@/components/QuoteForm";
import { Phone } from "lucide-react";

export default function BlockPavingVsResin() {
  return (
    <>
      <title>Block Paving vs Resin Driveways Glasgow | Which is Better? | AB Paving</title>
      <meta name="description" content="Block paving vs resin driveways in Glasgow — an honest comparison of costs, durability, maintenance, and appearance. Expert advice from AB Paving." />

      {/* Hero */}
      <section className="relative h-64 md:h-80">
        <img src={heroDriveway} alt="Block paving vs resin driveway Glasgow" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-10">
          <div className="text-primary-foreground">
            <p className="font-body text-orange font-semibold text-sm mb-2 uppercase tracking-widest">Guide</p>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl">Block Paving vs Resin Driveways — Which is Better?</h1>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <article className="lg:col-span-2">
              <h2 className="section-title mb-2">Block Paving or Resin? The Complete Comparison</h2>
              <span className="orange-accent-line" />

              <p className="font-body text-muted-foreground leading-relaxed mb-6">
                If you're planning a new driveway in Glasgow, two of the most popular options are block paving and resin bound gravel. Both offer significant improvements over plain concrete or tarmac, but they have very different characteristics. In this guide, we compare them across the key areas that matter most to Glasgow homeowners.
              </p>

              {/* Comparison cards */}
              {[
                {
                  heading: "Appearance",
                  blockPaving: "Block paving offers a traditional, structured look with defined patterns such as herringbone, basketweave, and stretcher bond. Available in a wide range of colours — charcoal, brindle, buff — it suits both period and modern properties. The clean lines and defined edges give a very professional finish.",
                  resin: "Resin bound driveways have a smooth, contemporary appearance with a textured aggregate surface. The pebble or gravel finish is available in many colours and blends, and the seamless surface looks very clean and modern. Ideal for contemporary homes.",
                  verdict: "Draw — it depends on your property style and personal preference.",
                },
                {
                  heading: "Cost",
                  blockPaving: "Block paving typically costs £60–£100 per m² installed, depending on the block type and design complexity. The upfront investment is higher than some alternatives, but the longevity and repairability mean lower lifetime costs.",
                  resin: "Resin bound surfaces typically cost £50–£85 per m² installed. The material cost is lower, but resin requires a solid existing base or a new tarmac/concrete sub-base, which can add to the total project cost.",
                  verdict: "Resin can be slightly cheaper initially, but costs are comparable once base preparation is included.",
                },
                {
                  heading: "Durability",
                  blockPaving: "A well-installed block paving driveway can last 25–40 years with proper maintenance. Individual blocks can be replaced if damaged, cracked, or stained — making it very cost-effective over the long term.",
                  resin: "Resin surfaces typically last 15–25 years. While the surface is very hard-wearing, if significant damage occurs, repairs can be more visible than with block paving. UV-stable resins are essential in the Scottish climate.",
                  verdict: "Block paving has a slight edge in longevity and ease of repair.",
                },
                {
                  heading: "Maintenance",
                  blockPaving: "Block paving requires occasional re-sanding of joints and may need periodic weed treatment. Sealing every few years helps maintain colour and prevents moss growth — particularly important in Glasgow's wet climate.",
                  resin: "Resin bound driveways are virtually weed-free and require minimal maintenance. A periodic wash with a garden hose or pressure washer is usually sufficient. They don't need joint sanding or sealing.",
                  verdict: "Resin wins on ease of maintenance.",
                },
                {
                  heading: "Drainage",
                  blockPaving: "Traditional block paving is not inherently permeable, but permeable block paving options are available and often recommended in Scotland to comply with planning guidance on surface water drainage.",
                  resin: "Resin bound surfaces are fully permeable — water drains straight through the surface into the sub-base and ground below. This is a significant advantage in terms of planning compliance and surface water management.",
                  verdict: "Resin wins on natural drainage.",
                },
              ].map(({ heading, blockPaving, resin, verdict }) => (
                <div key={heading} className="mb-8">
                  <h3 className="font-display font-bold text-xl text-navy mb-4">{heading}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3">
                    <div className="bg-navy/5 border border-navy/20 rounded-xl p-4">
                      <p className="font-display font-bold text-sm text-navy mb-2">Block Paving</p>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">{blockPaving}</p>
                    </div>
                    <div className="bg-orange/5 border border-orange/20 rounded-xl p-4">
                      <p className="font-display font-bold text-sm text-orange mb-2">Resin Bound</p>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">{resin}</p>
                    </div>
                  </div>
                  <div className="bg-muted rounded-lg p-3">
                    <p className="font-body text-sm"><strong className="font-display font-bold text-navy">Verdict:</strong> {verdict}</p>
                  </div>
                </div>
              ))}

              <h3 className="font-display font-bold text-xl text-navy mt-8 mb-3">Which Should You Choose?</h3>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                For most Glasgow homeowners, <strong>block paving remains our top recommendation</strong> — particularly for traditional or semi-detached properties where the structured appearance fits the streetscape. The long lifespan, repairability, and wide range of design options make it the best overall value for money.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                However, if you have a modern property, want minimal maintenance, and appreciate the seamless contemporary look, resin bound could be the perfect choice. We install both types across Glasgow and can advise you on which is best for your specific property.
              </p>

              {/* Internal links */}
              <div className="bg-muted rounded-xl p-5">
                <p className="font-display font-bold text-sm text-navy mb-3">Related Pages</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Block Paving Driveways Glasgow", to: "/block-paving-driveways" },
                    { label: "Driveway Cost Glasgow", to: "/driveway-cost-glasgow" },
                    { label: "How Long Do Driveways Last?", to: "/how-long-do-block-paving-driveways-last" },
                    { label: "Get a Free Quote", to: "/contact" },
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
                <img src={serviceDriveway} alt="Block paving driveway" className="w-full h-36 object-cover rounded-xl mb-4" />
                <h3 className="font-display font-bold text-lg text-navy mb-1">Not Sure Which to Choose?</h3>
                <p className="font-body text-sm text-muted-foreground mb-4">We'll visit your property and advise on the best option for your home. Free, no-obligation.</p>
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
