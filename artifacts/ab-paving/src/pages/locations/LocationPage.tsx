import { Link } from "react-router-dom";
import QuoteForm from "@/components/QuoteForm";
import { CheckCircle, Phone, MapPin, Star } from "lucide-react";
import heroDriveway from "@/assets/hero-driveway.jpg";
import serviceDriveway from "@/assets/service-driveway.jpg";
import servicePatio from "@/assets/service-patio.jpg";
import serviceLandscaping from "@/assets/service-landscaping.jpg";
import serviceGarden from "@/assets/service-garden.jpg";

interface LocationPageProps {
  area: string;
  postcode?: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  intro: string;
  body: string;
  trustNote: string;
}

const serviceLinks = [
  { label: "Block Paving Driveways", to: "/block-paving-driveways", img: serviceDriveway },
  { label: "Gravel Driveways", to: "/gravel-driveways-glasgow", img: serviceDriveway },
  { label: "Patios & Slabbing", to: "/patios-slabbing", img: servicePatio },
  { label: "Landscaping", to: "/landscaping", img: serviceLandscaping },
  { label: "Garden Transformations", to: "/garden-transformations", img: serviceGarden },
];

export default function LocationPage({
  area,
  metaTitle,
  metaDescription,
  heroHeadline,
  intro,
  body,
  trustNote,
}: LocationPageProps) {
  return (
    <>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />

      {/* Hero */}
      <section className="relative h-72 md:h-96">
        <img
          src={heroDriveway}
          alt={`Block paving driveways ${area}`}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-12">
          <div className="text-primary-foreground">
            <div className="inline-flex items-center gap-2 text-orange font-body font-semibold text-sm mb-2">
              <MapPin size={14} /> {area}, Glasgow Area
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl">{heroHeadline}</h1>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <div className="bg-navy py-3">
        <div className="container flex flex-wrap justify-center gap-6">
          {[
            { icon: CheckCircle, text: "Free Quotes" },
            { icon: Star, text: "5★ Google Reviews" },
            { icon: Phone, text: "07432 421 978" },
            { icon: MapPin, text: `Serving ${area}` },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-primary-foreground font-body text-sm">
              <Icon size={14} className="text-orange" />
              {text}
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="section-title mb-2">Block Paving &amp; Driveways in {area}</h2>
              <span className="orange-accent-line" />
              <p className="font-body text-muted-foreground leading-relaxed mb-4">{intro}</p>
              <p className="font-body text-muted-foreground leading-relaxed mb-6">{body}</p>

              {/* Trust note */}
              <div className="bg-orange/10 border border-orange/30 rounded-xl p-5 mb-8">
                <p className="font-body text-sm text-foreground leading-relaxed">
                  <strong className="font-display font-bold text-navy">{area} local knowledge:</strong>{" "}
                  {trustNote}
                </p>
              </div>

              {/* Services grid */}
              <h3 className="font-display font-bold text-xl text-navy mb-4">
                Our Services in {area}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {serviceLinks.map((s) => (
                  <Link
                    key={s.to}
                    to={s.to}
                    className="group flex items-center gap-4 bg-card border border-border rounded-xl p-4 hover:border-orange transition-colors"
                    data-testid={`link-service-${s.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <img
                      src={s.img}
                      alt={s.label}
                      className="w-14 h-14 object-cover rounded-lg flex-shrink-0"
                    />
                    <div>
                      <p className="font-display font-bold text-sm text-navy group-hover:text-orange transition-colors">
                        {s.label}
                      </p>
                      <p className="font-body text-xs text-muted-foreground">in {area}</p>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Internal links */}
              <div className="bg-muted rounded-xl p-5">
                <p className="font-display font-bold text-sm text-navy mb-3">Explore More</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Block Paving Driveways Glasgow", to: "/block-paving-driveways" },
                    { label: "Patios Glasgow", to: "/patios-slabbing" },
                    { label: "Landscaping Glasgow", to: "/landscaping" },
                    { label: "Gallery", to: "/gallery" },
                    { label: "Customer Reviews", to: "/reviews" },
                    { label: "Driveway Cost Guide", to: "/driveway-cost-glasgow" },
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

            {/* Sidebar quote form */}
            <div>
              <div className="bg-card rounded-2xl p-6 border border-border shadow-lg sticky top-24">
                <h3 className="font-display font-bold text-xl text-navy mb-1">
                  Free Quote in {area}
                </h3>
                <p className="font-body text-sm text-muted-foreground mb-5">
                  Get a free, no-obligation driveway quote for your {area} property.
                </p>
                <QuoteForm compact />
                <div className="mt-4 pt-4 border-t border-border text-center">
                  <p className="font-body text-sm text-muted-foreground mb-2">Or call us directly</p>
                  <a
                    href="tel:07432421978"
                    data-testid="sidebar-phone-link"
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

      {/* FAQ */}
      <section className="py-16 bg-muted">
        <div className="container max-w-3xl mx-auto">
          <h2 className="section-title mb-8 text-center">
            Driveways &amp; Paving in {area} — FAQs
          </h2>
          {[
            {
              q: `Do you cover ${area}?`,
              a: `Yes — we regularly work in ${area} and throughout East Renfrewshire and South Glasgow. Contact us to arrange a free site visit.`,
            },
            {
              q: "How much does a block paving driveway cost?",
              a: "Most driveway installations in Glasgow range from £3,000 to £8,000+ depending on size and materials. We provide a free, detailed quote with no hidden costs.",
            },
            {
              q: "How long will the work take?",
              a: "A standard residential driveway typically takes 2–4 days to complete. We'll give you a clear schedule in your quote.",
            },
            {
              q: "Are you fully insured?",
              a: "Yes — AB Paving is fully insured for public liability and all works are covered. Ask for documentation at the consultation.",
            },
          ].map(({ q, a }) => (
            <div key={q} className="mb-5 bg-card rounded-xl p-5 border border-border">
              <h3 className="font-display font-bold text-base text-navy mb-2">{q}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
