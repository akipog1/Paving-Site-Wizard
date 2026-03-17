import QuoteForm from "@/components/QuoteForm";
import { CheckCircle, MapPin, Phone, Calendar, Clock, Layers } from "lucide-react";
import { Link } from "react-router-dom";

interface ProjectPageTemplateProps {
  title: string;
  location: string;
  postcode: string;
  serviceType: string;
  description: string;
  heroImage: string;
  beforeImage: string;
  afterImage: string;
  materials: string;
  duration: string;
  cost: string;
  steps: { num: string; title: string; desc: string }[];
  results: string[];
  relatedServiceLink: string;
  relatedServiceLabel: string;
  locationLink: string;
  metaTitle: string;
  metaDescription: string;
}

export default function ProjectPageTemplate({
  title,
  location,
  postcode,
  serviceType,
  description,
  heroImage,
  beforeImage,
  afterImage,
  materials,
  duration,
  cost,
  steps,
  results,
  relatedServiceLink,
  relatedServiceLabel,
  locationLink,
  metaTitle,
  metaDescription,
}: ProjectPageTemplateProps) {
  return (
    <>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />

      {/* Hero */}
      <section className="relative h-72 md:h-96">
        <img src={heroImage} alt={title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-12">
          <div className="text-primary-foreground">
            <div className="inline-flex items-center gap-2 text-orange font-body font-semibold text-sm mb-2">
              <MapPin size={14} /> {location}, Glasgow
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl">{title}</h1>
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
                  { icon: MapPin, label: "Location", value: `${location}, ${postcode}` },
                  { icon: Layers, label: "Service", value: serviceType },
                  { icon: Clock, label: "Duration", value: duration },
                  { icon: Calendar, label: "Materials", value: materials },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="bg-muted rounded-xl p-4 text-center">
                    <Icon size={18} className="text-orange mx-auto mb-1" />
                    <p className="font-body text-xs text-muted-foreground">{label}</p>
                    <p className="font-display font-bold text-sm text-navy">{value}</p>
                  </div>
                ))}
              </div>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">{description}</p>

              {/* Before / After */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">Before &amp; After</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="relative rounded-xl overflow-hidden">
                  <img src={beforeImage} alt={`Before — ${title}`} className="w-full h-56 object-cover" />
                  <div className="absolute top-3 left-3 bg-navy/90 text-primary-foreground font-display font-extrabold text-xs px-3 py-1.5 rounded-lg">BEFORE</div>
                </div>
                <div className="relative rounded-xl overflow-hidden">
                  <img src={afterImage} alt={`After — ${title}`} className="w-full h-56 object-cover" />
                  <div className="absolute top-3 left-3 bg-orange text-navy font-display font-extrabold text-xs px-3 py-1.5 rounded-lg">AFTER</div>
                </div>
              </div>

              {/* Work carried out */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">Work Carried Out</h3>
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

              {/* Results */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">Results</h3>
              <div className="space-y-2 mb-8">
                {results.map((r) => (
                  <div key={r} className="flex items-start gap-2 font-body text-sm text-foreground">
                    <CheckCircle size={15} className="text-orange flex-shrink-0 mt-0.5" /> {r}
                  </div>
                ))}
              </div>

              {/* Approximate cost */}
              <div className="bg-navy rounded-xl p-5 mb-8">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <p className="font-body text-xs text-primary-foreground/70 mb-0.5">Approximate Project Cost</p>
                    <p className="font-display font-extrabold text-2xl text-orange">{cost}</p>
                    <p className="font-body text-xs text-primary-foreground/60">Every project is different — contact us for a free, accurate quote.</p>
                  </div>
                  <a href="tel:07432421978" className="inline-flex items-center gap-2 bg-orange text-navy font-display font-bold px-5 py-3 rounded-lg hover:bg-orange-dark transition-colors">
                    <Phone size={16} /> Get Your Free Quote
                  </a>
                </div>
              </div>

              {/* Internal links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link to={relatedServiceLink} className="group bg-card border border-border rounded-xl p-5 hover:border-orange transition-colors">
                  <p className="font-display font-bold text-sm text-navy mb-1 group-hover:text-orange transition-colors">{relatedServiceLabel}</p>
                  <p className="font-body text-xs text-muted-foreground">View our full service page →</p>
                </Link>
                <Link to={locationLink} className="group bg-card border border-border rounded-xl p-5 hover:border-orange transition-colors">
                  <p className="font-display font-bold text-sm text-navy mb-1 group-hover:text-orange transition-colors">Driveways in {location}</p>
                  <p className="font-body text-xs text-muted-foreground">View our coverage in {location} →</p>
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-card rounded-2xl p-6 border border-border shadow-lg sticky top-24">
                <h3 className="font-display font-bold text-xl text-navy mb-1">Get a Similar Quote</h3>
                <p className="font-body text-sm text-muted-foreground mb-5">
                  Inspired by this project? We'd love to do the same for your property. Get a free, no-obligation quote.
                </p>
                <QuoteForm compact />
                <div className="mt-4 pt-4 border-t border-border text-center">
                  <p className="font-body text-sm text-muted-foreground mb-2">Or call us directly</p>
                  <a href="tel:07432421978" className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold px-6 py-3 rounded-lg w-full justify-center hover:bg-navy-dark transition-colors">
                    <Phone size={16} /> 07432 421 978
                  </a>
                </div>
                <div className="mt-4 pt-4 border-t border-border space-y-2">
                  <p className="font-display font-bold text-xs text-navy uppercase tracking-wider">More Projects</p>
                  <Link to="/projects/block-paving-giffnock" className="block font-body text-sm text-orange hover:underline">Block Paving — Giffnock</Link>
                  <Link to="/projects/gravel-driveway-east-kilbride" className="block font-body text-sm text-orange hover:underline">Gravel Driveway — East Kilbride</Link>
                  <Link to="/projects/gravel-driveway-newton-mearns" className="block font-body text-sm text-orange hover:underline">Gravel Driveway — Newton Mearns</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
