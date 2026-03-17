import { Link } from "react-router-dom";
import afterDriveway from "@/assets/after-driveway.jpg";
import serviceDriveway from "@/assets/service-driveway.jpg";
import QuoteForm from "@/components/QuoteForm";
import { Phone } from "lucide-react";

export default function HowLongDoBlockPavingDriveways() {
  return (
    <>
      <title>How Long Do Block Paving Driveways Last? | AB Paving Glasgow</title>
      <meta name="description" content="How long does a block paving driveway last in Glasgow? Expert guide covering lifespan, maintenance, common problems, and how to extend your driveway's life." />

      {/* Hero */}
      <section className="relative h-64 md:h-80">
        <img src={afterDriveway} alt="Long lasting block paving driveway Glasgow" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-10">
          <div className="text-primary-foreground">
            <p className="font-body text-orange font-semibold text-sm mb-2 uppercase tracking-widest">Guide</p>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl">How Long Do Block Paving Driveways Last?</h1>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <article className="lg:col-span-2">
              <h2 className="section-title mb-2">Block Paving Lifespan — What to Expect</h2>
              <span className="orange-accent-line" />

              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                One of the most attractive features of block paving driveways is their exceptional longevity. When properly installed and maintained, a block paving driveway in Glasgow can last anywhere from <strong>25 to 40 years</strong> — and in some cases even longer. This makes it one of the longest-lasting driveway surfaces available.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-6">
                In this guide, we'll explain the key factors that determine how long your block paving driveway will last, what maintenance you should carry out, and the signs that your driveway may need attention.
              </p>

              <h3 className="font-display font-bold text-xl text-navy mt-8 mb-3">What Determines How Long a Block Paving Driveway Lasts?</h3>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: "Quality of the Sub-base",
                    desc: "The sub-base is the foundation of your driveway and the most important factor in its longevity. A proper MOT Type 1 sub-base of 100–150mm, properly compacted, will prevent settlement, cracking, and heaving. Skimping on sub-base is the most common cause of driveway failure — always use an installer who includes proper groundworks in their quote.",
                  },
                  {
                    title: "Quality of Materials",
                    desc: "Not all block pavers are equal. High-density concrete blocks from reputable manufacturers resist frost damage, staining, and wear far better than cheap imports. At AB Paving, we only use blocks from trusted UK suppliers that meet or exceed BS EN 1338 standards.",
                  },
                  {
                    title: "Quality of Installation",
                    desc: "Even the best materials won't perform well if poorly installed. Correct bedding depth (40mm sharp sand), accurate falls for drainage, well-compacted joints, and solid concrete edge restraints are all essential for a driveway that stands the test of time.",
                  },
                  {
                    title: "Regular Maintenance",
                    desc: "Like any outdoor surface, block paving benefits from regular attention. Weed growth in joints, moss accumulation, and oil staining can all be managed with simple maintenance routines. Re-sanding joints every few years and occasional sealing significantly extend the driveway's lifespan.",
                  },
                  {
                    title: "Usage and Load",
                    desc: "Driveways subjected to heavy vehicles — vans, HGVs, or frequent heavy loads — will wear more quickly than those used only by passenger cars. If you need a driveway to handle heavier traffic, specify a thicker sub-base (150mm+) and consider block type carefully.",
                  },
                ].map(({ title, desc }) => (
                  <div key={title} className="bg-card border border-border rounded-xl p-5">
                    <h4 className="font-display font-bold text-base text-navy mb-2">{title}</h4>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>

              <h3 className="font-display font-bold text-xl text-navy mt-8 mb-3">Block Paving Maintenance Tips for Glasgow Homeowners</h3>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Glasgow's wet climate means moss and algae growth on driveways is a common issue. Here's how to keep your driveway in top condition:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  { title: "Annual cleaning", desc: "Pressure wash the surface once a year to remove dirt, moss, and algae. Use a patio cleaner or specialist block paving treatment for stubborn staining." },
                  { title: "Weed control", desc: "Treat emerging weeds with a path weedkiller before they get established. Block paving sealers with weed-inhibiting properties can help prevent re-growth." },
                  { title: "Re-sanding joints", desc: "If joints lose their sand filling (common after a few years), sweep kiln-dried sand into the joints and compact. This prevents weed growth and block movement." },
                  { title: "Sealing", desc: "Apply a quality block paving sealer every 3–5 years. This enhances colour, prevents staining, and significantly reduces weed and moss growth." },
                  { title: "Spot repairs", desc: "One of the great advantages of block paving — if an individual block is cracked or damaged, it can be lifted and replaced without affecting the rest of the driveway." },
                  { title: "Edge care", desc: "Check edge restraints periodically and ensure they remain stable. Loose edges can cause blocks to spread at the perimeter." },
                ].map(({ title, desc }) => (
                  <div key={title} className="bg-muted rounded-xl p-4">
                    <p className="font-display font-bold text-sm text-navy mb-1">{title}</p>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>

              <h3 className="font-display font-bold text-xl text-navy mt-8 mb-3">Signs Your Driveway May Need Attention</h3>
              <ul className="space-y-2 mb-8">
                {[
                  "Sunken or uneven blocks — usually indicates sub-base failure or drainage issues",
                  "Cracked or broken blocks — can result from vehicle impact or ground movement",
                  "Persistent weed growth — suggests joint sand has been depleted",
                  "Surface staining that won't wash off — may require specialist cleaning or re-sealing",
                  "Blocks moving or spreading at edges — often indicates edge restraint failure",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 font-body text-sm text-muted-foreground">
                    <span className="text-orange mt-1 flex-shrink-0">→</span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="bg-orange/10 border border-orange/30 rounded-xl p-5 mb-8">
                <p className="font-body text-sm leading-relaxed">
                  <strong className="font-display font-bold text-navy">AB Paving tip:</strong> The biggest mistake homeowners make is choosing the cheapest quote without checking what sub-base and materials are included. A proper driveway installation with quality materials and groundworks will outlast a cheap job by 15–20 years. Ask every contractor to specify exactly what sub-base depth and material they're using.
                </p>
              </div>

              {/* Internal links */}
              <div className="bg-muted rounded-xl p-5">
                <p className="font-display font-bold text-sm text-navy mb-3">Related Pages</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Block Paving Driveways Glasgow", to: "/block-paving-driveways" },
                    { label: "Driveway Cost Glasgow", to: "/driveway-cost-glasgow" },
                    { label: "Block Paving vs Resin", to: "/block-paving-vs-resin-driveways" },
                    { label: "Driveways Newton Mearns", to: "/driveways-newton-mearns" },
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
                <img src={serviceDriveway} alt="Long lasting block paving" className="w-full h-36 object-cover rounded-xl mb-4" />
                <h3 className="font-display font-bold text-lg text-navy mb-1">Get a Long-Lasting Driveway</h3>
                <p className="font-body text-sm text-muted-foreground mb-4">AB Paving installs driveways built to last. Free site visit and quote included.</p>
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
