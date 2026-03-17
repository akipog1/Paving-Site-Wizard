import servicePatio from "@/assets/service-patio.jpg";
import teamWorking from "@/assets/team-working.jpg";
import { Link } from "react-router-dom";
import QuoteForm from "@/components/QuoteForm";
import { CheckCircle, MapPin, Phone } from "lucide-react";

const steps = [
  { num: "01", title: "Design Consultation", desc: "We met with the homeowner to discuss layout options, materials, and how the patio would connect to the existing garden." },
  { num: "02", title: "Ground Preparation", desc: "The lawn area was excavated to depth, levels were established, and a compacted hardcore sub-base was installed." },
  { num: "03", title: "Sand & Mortar Bed", desc: "A sharp sand and cement bedding layer was prepared at the correct level and fall for drainage." },
  { num: "04", title: "Slab Laying", desc: "Premium porcelain patio slabs were laid in a staggered bond pattern with consistent 10mm joints." },
  { num: "05", title: "Pointing", desc: "Flexible jointing compound was applied to all joints, providing a weatherproof and weed-resistant finish." },
  { num: "06", title: "Edging & Borders", desc: "Sleeper edging was installed around the perimeter, and the surrounding lawn was reinstated neatly." },
];

export default function PatioGiffnock() {
  return (
    <>
      <title>Patio Installation Giffnock Project | AB Paving Glasgow</title>
      <meta name="description" content="See our completed porcelain patio installation project in Giffnock, G46. Premium slabs, expert laying, stunning results. Free quotes for patio projects in Glasgow." />

      {/* Hero */}
      <section className="relative h-72 md:h-96">
        <img src={servicePatio} alt="Completed patio installation Giffnock" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-12">
          <div className="text-primary-foreground">
            <div className="inline-flex items-center gap-2 text-orange font-body font-semibold text-sm mb-2">
              <MapPin size={14} /> Giffnock, G46
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl">Patio Installation — Giffnock</h1>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="section-title mb-2">Project Overview</h2>
              <span className="orange-accent-line" />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Location", value: "Giffnock, G46" },
                  { label: "Service", value: "Patio Installation" },
                  { label: "Material", value: "Porcelain Slabs" },
                  { label: "Duration", value: "2 Days" },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-muted rounded-lg p-3">
                    <p className="font-body text-xs text-muted-foreground">{label}</p>
                    <p className="font-display font-bold text-sm text-navy mt-0.5">{value}</p>
                  </div>
                ))}
              </div>

              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                This Giffnock patio project involved the installation of a large outdoor entertaining area using premium large-format porcelain slabs. The homeowner had a south-facing garden and wanted a modern, low-maintenance patio that would be perfect for family gatherings and summer evenings.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                We laid 900×600mm light grey porcelain slabs on a mortar bed with flexible jointing compound, creating a stunning, level outdoor space. Sleeper edging was used to frame the patio and create a neat transition to the lawn. The result is a beautiful, contemporary patio that the whole family can enjoy year-round.
              </p>

              {/* Project images */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">Project Images</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <img src={servicePatio} alt="Porcelain patio Giffnock" className="w-full h-56 object-cover rounded-xl" loading="lazy" />
                <img src={teamWorking} alt="AB Paving team installing patio Giffnock" className="w-full h-56 object-cover rounded-xl" loading="lazy" />
              </div>

              {/* Materials */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">Materials Used</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  "Large-format porcelain slabs (900×600mm)",
                  "Compacted hardcore sub-base",
                  "Sharp sand and cement mortar bed",
                  "Flexible weatherproof jointing compound",
                  "Hardwood sleeper edging",
                  "Weed membrane underlay",
                ].map((m) => (
                  <div key={m} className="flex items-start gap-2 font-body text-sm">
                    <CheckCircle size={15} className="text-orange mt-0.5 flex-shrink-0" />
                    {m}
                  </div>
                ))}
              </div>

              {/* Steps */}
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
                    { label: "Patios Glasgow", to: "/patios-slabbing" },
                    { label: "Driveways Giffnock", to: "/driveways-giffnock" },
                    { label: "Garden Transformations", to: "/garden-transformations" },
                    { label: "View Gallery", to: "/gallery" },
                    { label: "Get a Quote", to: "/contact" },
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
                <img src={servicePatio} alt="Patio installation" className="w-full h-40 object-cover rounded-xl mb-4" />
                <h3 className="font-display font-bold text-lg text-navy mb-1">Get a Patio Quote</h3>
                <p className="font-body text-sm text-muted-foreground mb-4">Want a beautiful patio like this? Get a free, no-obligation quote.</p>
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
