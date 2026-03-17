import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Star } from "lucide-react";
import logoImg from "@/assets/logo.png";

export default function SiteFooter() {
  return (
    <footer className="bg-navy-dark text-primary-foreground">
      {/* Quote CTA Banner */}
      <div className="bg-orange py-10">
        <div className="container text-center">
          <h2 className="font-display text-2xl md:text-3xl font-extrabold text-navy mb-2">
            Ready to Transform Your Driveway or Garden?
          </h2>
          <p className="font-body text-navy opacity-80 mb-6 text-lg">
            Get in touch today for a free, no-obligation quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/contact"
              data-testid="footer-quote-btn"
              className="inline-flex items-center justify-center gap-2 bg-navy text-primary-foreground font-display font-bold px-8 py-3 rounded-lg hover:bg-navy-dark transition-all hover:-translate-y-0.5 shadow-lg"
            >
              Get a Free Driveway Quote in Glasgow
            </Link>
            <a
              href="tel:07432421978"
              data-testid="footer-phone-btn"
              className="inline-flex items-center justify-center gap-2 border-2 border-navy text-navy font-display font-bold px-8 py-3 rounded-lg hover:bg-navy/10 transition-all"
            >
              <Phone size={16} />
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <img
                src={logoImg}
                alt="AB Paving & Landscaping Glasgow"
                className="h-14 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="font-body text-sm opacity-75 leading-relaxed mb-4">
              Professional block paving, gravel driveways, patios, and landscaping services across Glasgow and surrounding areas. Quality craftsmanship guaranteed.
            </p>
            <div className="flex gap-3 mb-4">
              <a
                href="https://www.facebook.com/abpavingglasgow"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-orange hover:text-navy transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://www.instagram.com/abpavingglasgow"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-orange hover:text-navy transition-colors"
              >
                <Instagram size={16} />
              </a>
            </div>
            <div className="p-3 bg-white/5 rounded-lg inline-block">
              <div className="flex gap-1 mb-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={13} className="fill-orange text-orange" />
                ))}
              </div>
              <p className="font-display font-bold text-sm">5.0 Stars on Google</p>
              <p className="font-body text-xs opacity-60">50+ verified reviews</p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-bold text-base mb-4 text-orange">Our Services</h3>
            <ul className="space-y-2.5">
              {[
                { label: "Block Paving Driveways", to: "/block-paving-driveways" },
                { label: "Gravel Driveways Glasgow", to: "/gravel-driveways-glasgow" },
                { label: "Patios & Slabbing", to: "/patios-slabbing" },
                { label: "Landscaping", to: "/landscaping" },
                { label: "Garden Transformations", to: "/garden-transformations" },
                { label: "Driveway Cost Guide", to: "/driveway-cost-glasgow" },
                { label: "Block Paving vs Resin", to: "/block-paving-vs-resin-driveways" },
                { label: "5 Signs to Replace Your Driveway", to: "/5-signs-driveway-needs-replacing" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-body text-sm opacity-75 hover:opacity-100 hover:text-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h3 className="font-display font-bold text-base mb-4 text-orange">Areas We Cover</h3>
            <ul className="space-y-2.5">
              {[
                { label: "Driveways Giffnock", to: "/driveways-giffnock" },
                { label: "Driveways Newton Mearns", to: "/driveways-newton-mearns" },
                { label: "Driveways Clarkston", to: "/driveways-clarkston" },
                { label: "Driveways Thornliebank", to: "/driveways-thornliebank" },
                { label: "Driveways Barrhead", to: "/driveways-barrhead" },
                { label: "Driveways Bearsden", to: "/driveways-bearsden" },
                { label: "Driveways Milngavie", to: "/driveways-milngavie" },
                { label: "Driveways Shawlands", to: "/driveways-shawlands" },
                { label: "Driveways East Kilbride", to: "/driveways-east-kilbride" },
                { label: "Driveways Rutherglen", to: "/driveways-rutherglen" },
                { label: "Driveways Bishopbriggs", to: "/driveways-bishopbriggs" },
                { label: "Driveways Cambuslang", to: "/driveways-cambuslang" },
                { label: "Driveways Motherwell", to: "/driveways-motherwell" },
                { label: "Driveways Hamilton", to: "/driveways-hamilton" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-body text-sm opacity-75 hover:opacity-100 hover:text-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-base mb-4 text-orange">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:07432421978"
                  className="flex items-start gap-3 font-body text-sm opacity-75 hover:opacity-100 hover:text-orange transition-colors"
                >
                  <Phone size={16} className="mt-0.5 flex-shrink-0 text-orange" />
                  <div>
                    <div className="font-semibold opacity-100 text-primary-foreground">07432 421 978</div>
                    <div className="text-xs">Mon–Sat: 8am–6pm</div>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:akerr.pog@gmail.com"
                  className="flex items-start gap-3 font-body text-sm opacity-75 hover:opacity-100 hover:text-orange transition-colors"
                >
                  <Mail size={16} className="mt-0.5 flex-shrink-0 text-orange" />
                  akerr.pog@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 font-body text-sm opacity-75">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-orange" />
                <span>
                  Glasgow, Scotland &amp; Surrounding Areas
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs opacity-60 font-body">
          <p>© {new Date().getFullYear()} AB Paving Glasgow. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:opacity-100 transition-opacity">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:opacity-100 transition-opacity">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
