import { Link } from "react-router-dom";
import serviceDriveway from "@/assets/service-driveway.jpg";
import beforeDriveway from "@/assets/before-driveway.jpg";
import QuoteForm from "@/components/QuoteForm";
import { Phone, AlertTriangle } from "lucide-react";

const signs = [
  {
    num: "01",
    title: "Cracks and Crumbling Edges",
    content:
      "Surface cracks are one of the most obvious signs of driveway deterioration. Small hairline cracks can appear naturally over time, but when you start to see large spreading cracks or the edges of your driveway begin to crumble and break away, it's a strong indicator that the sub-base has failed or shifted. Once the foundation is compromised, individual repairs become temporary fixes at best — the underlying problem will keep causing new cracks to form. If your driveway looks like a jigsaw puzzle, it's time to consider a full replacement.",
  },
  {
    num: "02",
    title: "Weeds Growing Through the Surface",
    content:
      "The occasional weed in a block paving joint is normal and easily managed with weed killer or re-sanding. However, if weeds are growing persistently and abundantly through your driveway surface — especially pushing up through cracks or dislodging blocks — it's a sign that the jointing sand has washed out, the surface is deteriorating, or both. Heavy weed growth accelerates surface damage as root systems disturb the sub-base and bedding layer. At this stage, a full reinstatement or replacement is often more cost-effective than ongoing maintenance.",
  },
  {
    num: "03",
    title: "Pooling Water or Poor Drainage",
    content:
      "A well-installed driveway is laid with a carefully calculated fall (slope) to direct rainwater away from your property towards a drain or a permeable area. If you're seeing puddles forming on your driveway after rain — particularly in the same spots every time — it indicates that the surface has settled unevenly, the falls have been lost, or the drainage has failed. Standing water on a driveway causes surface erosion, accelerates freeze-thaw damage during Scottish winters, and creates a slipping hazard. Poor drainage is often a symptom of sub-base failure and usually cannot be fixed without lifting and relaying the surface.",
  },
  {
    num: "04",
    title: "Sunken or Uneven Surface",
    content:
      "If areas of your driveway have visibly sunk or the surface is wavy and uneven, the sub-base underneath has either settled or been compromised by poor drainage, tree roots, or inadequate compaction during the original installation. A sunken driveway isn't just unsightly — it's a safety hazard, causing trip risks and vehicle damage. Minor settlement in isolated areas can sometimes be repaired by lifting and relaying individual blocks with a fresh sand bed. However, widespread sinking usually indicates that the entire sub-base needs to be rebuilt from scratch.",
  },
  {
    num: "05",
    title: "It's Over 20 Years Old",
    content:
      "Even a well-maintained driveway has a natural lifespan. Block paving driveways, when properly installed, typically last 25–40 years — but the surface and sub-base do degrade over time. If your driveway is over 20 years old and showing any of the signs above, it's worth getting a professional assessment. An older driveway may also have been installed to outdated standards — without permeable paving or modern sub-base specifications — which can cause planning compliance issues if you're extending or modifying it. A new driveway also significantly boosts kerb appeal and property value.",
  },
];

export default function DrivewaySigns() {
  return (
    <>
      <title>5 Signs Your Driveway Needs Replacing | AB Paving Glasgow</title>
      <meta
        name="description"
        content="Is your driveway looking tired, cracked, or waterlogged? Here are 5 warning signs it's time to replace it — and what your options are in Glasgow."
      />

      {/* Hero */}
      <section className="relative h-64 md:h-80">
        <img
          src={serviceDriveway}
          alt="Driveway needing replacement Glasgow"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-10">
          <div className="text-primary-foreground">
            <p className="font-body text-orange font-semibold text-sm mb-2 uppercase tracking-widest">Guide</p>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl">
              5 Signs Your Driveway Needs Replacing
            </h1>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <article className="lg:col-span-2">
              <h2 className="section-title mb-2">Is It Time for a New Driveway?</h2>
              <span className="orange-accent-line" />

              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Most driveways don't fail overnight — they deteriorate gradually, and it can be hard to know when maintenance has stopped being enough and replacement has become necessary. Here are the five key warning signs Glasgow homeowners should look out for, and what they mean for your driveway's future.
              </p>

              <div className="relative rounded-xl overflow-hidden mb-8">
                <img
                  src={beforeDriveway}
                  alt="Old deteriorating driveway needing replacement"
                  className="w-full h-56 object-cover"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2 bg-red-600 text-white font-display font-bold text-xs px-3 py-1.5 rounded-lg">
                  <AlertTriangle size={12} />
                  Needs Replacing
                </div>
              </div>

              {/* 5 Signs */}
              <div className="space-y-8 mb-10">
                {signs.map((sign) => (
                  <div key={sign.num} className="flex gap-5">
                    <div className="w-12 h-12 bg-navy rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="font-display font-extrabold text-base text-orange">{sign.num}</span>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-navy mb-2">{sign.title}</h3>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">
                        {sign.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA callout */}
              <div className="bg-navy rounded-2xl p-6 mb-8 text-primary-foreground">
                <h3 className="font-display font-bold text-xl mb-2">
                  Thinking About a New Driveway in Glasgow?
                </h3>
                <p className="font-body text-sm text-primary-foreground/80 leading-relaxed mb-4">
                  If your driveway is showing any of the signs above, get in touch with AB Paving Glasgow for a free, no-obligation site assessment. We'll advise you honestly on whether repair or replacement is the right option — and provide a detailed quote with no hidden costs.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-orange text-navy font-display font-bold px-5 py-2.5 rounded-lg hover:bg-orange-dark transition-all text-sm"
                  >
                    Get a Free Quote
                  </Link>
                  <a
                    href="tel:07432421978"
                    className="inline-flex items-center gap-2 border border-white/30 text-primary-foreground font-display font-bold px-5 py-2.5 rounded-lg hover:border-white/60 transition-all text-sm"
                  >
                    <Phone size={14} />
                    07432 421 978
                  </a>
                </div>
              </div>

              {/* What are your options */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">
                What Are Your Options?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {[
                  {
                    title: "Block Paving",
                    desc: "The most popular choice for Glasgow homes. Long-lasting, repairable, and available in dozens of styles and colours.",
                    to: "/block-paving-driveways",
                  },
                  {
                    title: "Gravel Driveways",
                    desc: "An affordable, fast-install option with excellent drainage and a traditional look. Great for any budget.",
                    to: "/gravel-driveways-glasgow",
                  },
                  {
                    title: "Not Sure?",
                    desc: "Read our comparison guide to help you decide which driveway type is best for your home and budget.",
                    to: "/block-paving-vs-resin-driveways",
                  },
                ].map((option) => (
                  <Link
                    key={option.to}
                    to={option.to}
                    className="group bg-card border border-border rounded-xl p-4 hover:border-orange transition-colors"
                  >
                    <p className="font-display font-bold text-sm text-navy mb-1 group-hover:text-orange transition-colors">
                      {option.title}
                    </p>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed">{option.desc}</p>
                  </Link>
                ))}
              </div>

              {/* Internal links */}
              <div className="bg-muted rounded-xl p-5">
                <p className="font-display font-bold text-sm text-navy mb-3">Related Pages</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Block Paving Driveways Glasgow", to: "/block-paving-driveways" },
                    { label: "Driveway Cost Glasgow", to: "/driveway-cost-glasgow" },
                    { label: "Block Paving vs Resin", to: "/block-paving-vs-resin-driveways" },
                    { label: "How Long Do Driveways Last?", to: "/how-long-do-block-paving-driveways-last" },
                    { label: "Get a Free Quote", to: "/contact" },
                  ].map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      className="font-body text-xs bg-card border border-border px-3 py-1.5 rounded-full text-navy hover:bg-orange hover:text-navy hover:border-orange transition-all"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <div>
              <div className="bg-card rounded-2xl p-6 border border-border shadow-lg sticky top-24">
                <h3 className="font-display font-bold text-lg text-navy mb-1">Get a Free Assessment</h3>
                <p className="font-body text-sm text-muted-foreground mb-4">
                  Not sure if your driveway needs replacing? We'll visit and advise — completely free.
                </p>
                <QuoteForm compact />
                <div className="mt-4 pt-4 border-t border-border text-center">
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
