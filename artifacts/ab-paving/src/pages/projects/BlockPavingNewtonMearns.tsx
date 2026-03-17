import beforeDriveway from "@/assets/before-driveway.jpg";
import afterDriveway from "@/assets/after-driveway.jpg";
import serviceDriveway from "@/assets/service-driveway.jpg";
import { Link } from "react-router-dom";
import QuoteForm from "@/components/QuoteForm";
import { CheckCircle, MapPin, Phone } from "lucide-react";

const steps = [
  { num: "01", title: "Site Survey", desc: "We visited the property in Newton Mearns and assessed the existing surface, drainage, and access requirements." },
  { num: "02", title: "Excavation", desc: "The old cracked concrete was broken up and removed, and the ground was excavated to the correct depth." },
  { num: "03", title: "Sub-base", desc: "A 150mm compacted MOT Type 1 sub-base was installed to ensure a solid, stable foundation." },
  { num: "04", title: "Edge Restraints", desc: "Concrete kerb edgings were laid to contain the block pavers and give the driveway a clean, defined border." },
  { num: "05", title: "Block Laying", desc: "Premium charcoal blocks were laid in a herringbone pattern, cut precisely to fit at the edges." },
  { num: "06", title: "Jointing & Finishing", desc: "Kiln-dried sand was swept into the joints, the surface was compacted and cleaned, ready for use." },
];

export default function BlockPavingNewtonMearns() {
  return (
    <>
      <title>Block Paving Driveway Newton Mearns Project | AB Paving Glasgow</title>
      <meta name="description" content="See our completed block paving driveway project in Newton Mearns. Charcoal herringbone block pavers, full sub-base, professional edging. Free quotes for your driveway." />

      {/* Hero */}
      <section className="relative h-72 md:h-96">
        <img src={afterDriveway} alt="Completed block paving driveway Newton Mearns" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-12">
          <div className="text-primary-foreground">
            <div className="inline-flex items-center gap-2 text-orange font-body font-semibold text-sm mb-2">
              <MapPin size={14} /> Newton Mearns, Glasgow
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl">Block Paving Driveway — Newton Mearns</h1>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              {/* Project overview */}
              <h2 className="section-title mb-2">Project Overview</h2>
              <span className="orange-accent-line" />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Location", value: "Newton Mearns, G77" },
                  { label: "Service", value: "Block Paving Driveway" },
                  { label: "Material", value: "Charcoal Concrete Blocks" },
                  { label: "Duration", value: "3 Days" },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-muted rounded-lg p-3">
                    <p className="font-body text-xs text-muted-foreground">{label}</p>
                    <p className="font-display font-bold text-sm text-navy mt-0.5">{value}</p>
                  </div>
                ))}
              </div>

              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                This Newton Mearns driveway project involved replacing an old, deteriorating concrete driveway with a beautiful herringbone block paving installation. The homeowner wanted a classic charcoal finish that would complement their traditional detached property on the south side of Glasgow.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                The project required full excavation of the existing surface, installation of a robust sub-base, concrete edge restraints, and the laying of premium charcoal block pavers in a 45-degree herringbone bond pattern. The result is a durable, low-maintenance driveway that dramatically improves the property's kerb appeal.
              </p>

              {/* Before / After */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">Before &amp; After</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="relative rounded-xl overflow-hidden">
                  <img src={beforeDriveway} alt="Driveway before installation Newton Mearns" className="w-full h-56 object-cover" loading="lazy" />
                  <span className="absolute top-3 left-3 bg-navy/90 text-primary-foreground font-display font-bold text-xs px-3 py-1.5 rounded-lg">BEFORE</span>
                </div>
                <div className="relative rounded-xl overflow-hidden">
                  <img src={afterDriveway} alt="Completed block paving driveway Newton Mearns" className="w-full h-56 object-cover" loading="lazy" />
                  <span className="absolute top-3 left-3 bg-orange text-navy font-display font-bold text-xs px-3 py-1.5 rounded-lg">AFTER</span>
                </div>
              </div>

              {/* Materials */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">Materials Used</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  "Charcoal concrete block pavers (200×100mm)",
                  "MOT Type 1 sub-base (150mm compacted)",
                  "Sharp sand bedding layer (40mm)",
                  "Concrete kerb edging blocks",
                  "Kiln-dried jointing sand",
                  "Block paving sealer (optional finish)",
                ].map((m) => (
                  <div key={m} className="flex items-start gap-2 font-body text-sm">
                    <CheckCircle size={15} className="text-orange mt-0.5 flex-shrink-0" />
                    {m}
                  </div>
                ))}
              </div>

              {/* Installation steps */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">Installation Process</h3>
              <div className="space-y-4 mb-8">
                {steps.map((s) => (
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

              {/* Internal links */}
              <div className="bg-muted rounded-xl p-5">
                <p className="font-display font-bold text-sm text-navy mb-3">Related Pages</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Block Paving Driveways Glasgow", to: "/block-paving-driveways" },
                    { label: "Driveways Newton Mearns", to: "/driveways-newton-mearns" },
                    { label: "Driveway Cost Guide", to: "/driveway-cost-glasgow" },
                    { label: "View Gallery", to: "/gallery" },
                    { label: "Block Paving vs Resin", to: "/block-paving-vs-resin-driveways" },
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
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-card rounded-2xl p-6 border border-border shadow-lg sticky top-24">
                <img src={serviceDriveway} alt="Block paving driveway" className="w-full h-40 object-cover rounded-xl mb-4" />
                <h3 className="font-display font-bold text-lg text-navy mb-1">Get a Similar Quote</h3>
                <p className="font-body text-sm text-muted-foreground mb-4">Want a block paving driveway like this? Get a free quote today.</p>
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
