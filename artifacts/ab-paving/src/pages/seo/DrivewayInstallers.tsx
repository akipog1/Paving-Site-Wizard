import heroDriveway from "@/assets/hero-driveway.jpg";
import teamWorking from "@/assets/team-working.jpg";
import QuoteForm from "@/components/QuoteForm";
import { CheckCircle, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const areas = [
  { name: "Giffnock", to: "/driveways-giffnock" },
  { name: "Newton Mearns", to: "/driveways-newton-mearns" },
  { name: "Clarkston", to: "/driveways-clarkston" },
  { name: "Bearsden", to: "/driveways-bearsden" },
  { name: "Shawlands", to: "/driveways-shawlands" },
  { name: "East Kilbride", to: "/driveways-east-kilbride" },
  { name: "Rutherglen", to: "/driveways-rutherglen" },
  { name: "Cambuslang", to: "/driveways-cambuslang" },
];

export default function DrivewayInstallers() {
  return (
    <>
      <title>Driveway Installers Glasgow | Professional Driveway Contractors | AB Paving</title>
      <meta
        name="description"
        content="Looking for professional driveway installers in Glasgow? AB Paving are fully insured, experienced local contractors. Free quotes. Call 07432 421 978."
      />

      <section className="relative h-72 md:h-96">
        <img src={heroDriveway} alt="Driveway installers Glasgow" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container h-full flex items-end pb-12">
          <div className="text-primary-foreground">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Professional Contractors</p>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl">Driveway Installers Glasgow</h1>
          </div>
        </div>
      </section>

      <div className="bg-navy py-4">
        <div className="container flex flex-wrap justify-center gap-8">
          {["Fully Insured", "10+ Years Experience", "5★ Rated", "Free Quotes"].map((t) => (
            <div key={t} className="flex items-center gap-2 text-primary-foreground font-body text-sm">
              <CheckCircle size={14} className="text-orange" /> {t}
            </div>
          ))}
        </div>
      </div>

      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="section-title mb-2">AB Paving — Glasgow's Trusted Driveway Installers</h2>
              <span className="orange-accent-line" />
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Finding a reliable, skilled driveway installer in Glasgow can feel overwhelming — there are dozens of companies competing for your business, and it's not always easy to separate the professionals from the less reputable. At AB Paving, we've been installing driveways across Glasgow and the surrounding areas for over 10 years, building our reputation entirely on quality work and honest pricing.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                We install all types of driveway surface including block paving, gravel, pattern imprinted concrete, and natural stone. Whether you need a small front driveway or a large double-width installation, our experienced team will complete the work to a consistently high standard.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <img src={teamWorking} alt="AB Paving team working on driveway Glasgow" className="rounded-xl w-full h-48 object-cover" />
                <div className="space-y-3">
                  {[
                    "Fully insured with public liability cover",
                    "10+ years installing driveways across Glasgow",
                    "5-star rated on Google by 50+ customers",
                    "Free, no-obligation site visits and quotes",
                    "Transparent, itemised pricing — no hidden costs",
                    "12-month workmanship guarantee on all installations",
                    "Full sub-base and groundworks carried out in-house",
                    "Tidy, professional team — site left clean daily",
                  ].map((p) => (
                    <div key={p} className="flex items-start gap-2 font-body text-sm text-foreground">
                      <CheckCircle size={14} className="text-orange flex-shrink-0 mt-0.5" />
                      {p}
                    </div>
                  ))}
                </div>
              </div>

              <h3 className="font-display font-bold text-xl text-navy mb-4">What to Look for in a Driveway Installer</h3>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                With many cowboy contractors operating in the Glasgow area, it pays to know what to look for before committing to any installer. Here are the key questions to ask any driveway company before agreeing to work:
              </p>
              <div className="space-y-3 mb-8">
                {[
                  { t: "Are they fully insured?", d: "Public liability insurance is non-negotiable. Any reputable driveway installer should be happy to confirm their insurance cover before work begins." },
                  { t: "Do they provide a written quote?", d: "A professional installer will always provide a written, itemised quote. Verbal quotes or vague estimates are a red flag." },
                  { t: "What does the quote include?", d: "Check whether the quote includes excavation, sub-base, edging, and all materials. Some cheaper quotes strip these out, leading to a higher final bill." },
                  { t: "Can they provide references or photos?", d: "Established contractors will have a portfolio of completed work and be happy to share photos or customer references from the local area." },
                  { t: "Is there a workmanship guarantee?", d: "A quality installer will stand behind their work. AB Paving provides a 12-month workmanship guarantee on every project." },
                ].map(({ t, d }) => (
                  <div key={t} className="flex items-start gap-3 bg-muted rounded-xl p-4">
                    <CheckCircle size={15} className="text-orange flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-display font-bold text-sm text-navy">{t}</p>
                      <p className="font-body text-sm text-muted-foreground">{d}</p>
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Driveway Services We Offer</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  { label: "Block Paving Driveways", to: "/block-paving-driveways" },
                  { label: "Gravel Driveways", to: "/gravel-driveways-glasgow" },
                  { label: "Patio & Slabbing", to: "/patios-slabbing" },
                  { label: "Driveway Repairs", to: "/driveway-repairs-glasgow" },
                ].map(({ label, to }) => (
                  <Link key={to} to={to} className="group flex items-center gap-3 bg-card border border-border rounded-xl p-4 hover:border-orange transition-colors">
                    <CheckCircle size={16} className="text-orange" />
                    <p className="font-display font-bold text-sm text-navy group-hover:text-orange transition-colors">{label}</p>
                  </Link>
                ))}
              </div>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Areas We Cover in Glasgow</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {areas.map((a) => (
                  <Link key={a.to} to={a.to} className="flex items-center gap-2 font-body text-sm text-orange hover:underline">
                    <MapPin size={13} /> {a.name}
                  </Link>
                ))}
              </div>

              <h3 className="font-display font-bold text-xl text-navy mb-4">Frequently Asked Questions</h3>
              <div className="space-y-4">
                {[
                  { q: "How do I get a quote for a new driveway?", a: "Simply call us on 07432 421 978 or fill in our quote form. We'll arrange a free site visit at a time to suit you, assess your driveway, and provide a detailed written quote — usually within 24–48 hours." },
                  { q: "How long does driveway installation take?", a: "Most residential driveways take 2–4 days to complete, depending on size and surface type. Gravel driveways are typically completed in 1–2 days. We'll give you a clear timeline before work begins." },
                  { q: "Do you offer a guarantee?", a: "Yes — all our installations come with a 12-month workmanship guarantee. If anything related to our workmanship needs attention within that period, we'll return and rectify it at no extra cost." },
                  { q: "Are you based in Glasgow?", a: "Yes — AB Paving is a Glasgow-based family business. We live and work in the city, and we're proud of our local reputation. All our projects are within Glasgow and the surrounding areas." },
                ].map(({ q, a }) => (
                  <div key={q} className="bg-muted rounded-xl p-5">
                    <h4 className="font-display font-bold text-base text-navy mb-2">{q}</h4>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{a}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="bg-card rounded-2xl p-6 border border-border shadow-lg sticky top-24">
                <h3 className="font-display font-bold text-xl text-navy mb-1">Get a Free Quote</h3>
                <p className="font-body text-sm text-muted-foreground mb-5">Contact Glasgow's trusted driveway installers for a free site visit and quote.</p>
                <QuoteForm compact />
                <div className="mt-4 pt-4 border-t border-border text-center">
                  <p className="font-body text-sm text-muted-foreground mb-2">Or call us</p>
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
