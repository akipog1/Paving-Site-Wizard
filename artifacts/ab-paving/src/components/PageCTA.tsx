import QuoteForm from "@/components/QuoteForm";
import { Phone, CheckCircle } from "lucide-react";

interface PageCTAProps {
  heading?: string;
  subtext?: string;
}

export default function PageCTA({
  heading = "Get Your Free Quote Today",
  subtext = "Ready to transform your driveway, patio, or garden? Fill in the form and we'll get back to you within 24 hours with a free, no-obligation quote.",
}: PageCTAProps) {
  return (
    <section className="py-20 bg-background" id="quote">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">
              Get Started
            </p>
            <h2 className="section-title">{heading}</h2>
            <span className="orange-accent-line" />
            <p className="font-body text-muted-foreground leading-relaxed mb-6">{subtext}</p>
            <ul className="space-y-3 mb-6">
              {[
                "Free site visit and assessment",
                "Transparent, itemised quote",
                "No pushy sales tactics",
                "Fully insured and guaranteed work",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 font-body text-sm">
                  <CheckCircle size={18} className="text-orange flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="tel:07432421978"
              data-testid="cta-phone-link"
              className="inline-flex items-center gap-3 bg-navy text-primary-foreground font-display font-bold px-6 py-4 rounded-xl hover:bg-navy-dark transition-all"
            >
              <div className="w-10 h-10 bg-orange rounded-lg flex items-center justify-center">
                <Phone size={20} className="text-navy" />
              </div>
              <div>
                <div className="text-xs opacity-60 font-normal">Call us directly</div>
                07432 421 978
              </div>
            </a>
          </div>
          <div className="bg-card rounded-2xl p-8 border border-border shadow-lg">
            <h3 className="font-display font-bold text-xl text-navy mb-1">
              Request a Free Driveway Quote in Glasgow
            </h3>
            <p className="font-body text-sm text-muted-foreground mb-6">
              We'll respond within 24 hours.
            </p>
            <QuoteForm />
          </div>
        </div>
      </div>
    </section>
  );
}
