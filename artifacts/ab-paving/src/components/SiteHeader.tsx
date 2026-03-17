import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import logoImg from "@/assets/logo.png";

const navLinks = [
  { label: "Home", to: "/" },
  {
    label: "Services",
    to: "#",
    children: [
      { label: "Block Paving Driveways", to: "/block-paving-driveways" },
      { label: "Gravel Driveways", to: "/gravel-driveways-glasgow" },
      { label: "Patios & Slabbing", to: "/patios-slabbing" },
      { label: "Landscaping", to: "/landscaping" },
      { label: "Garden Transformations", to: "/garden-transformations" },
    ],
  },
  {
    label: "Areas",
    to: "#",
    children: [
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
    ],
  },
  { label: "Gallery", to: "/gallery" },
  { label: "Reviews", to: "/reviews" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location]);

  return (
    <>
      {/* Top bar */}
      <div className="bg-navy-dark text-primary-foreground text-sm py-2 hidden md:block">
        <div className="container flex justify-between items-center">
          <span className="font-body opacity-80">
            Serving Glasgow &amp; Surrounding Areas — Giffnock · Newton Mearns · Clarkston · Bearsden · Barrhead
          </span>
          <a
            href="tel:07432421978"
            data-testid="topbar-phone"
            className="flex items-center gap-2 font-display font-semibold hover:text-orange transition-colors"
          >
            <Phone size={14} />
            07432 421 978
          </a>
        </div>
      </div>

      {/* Main nav */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? "shadow-lg" : ""} bg-navy`}
      >
        <div className="container flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center group" data-testid="header-logo">
            <img
              src={logoImg}
              alt="AB Paving & Landscaping Glasgow"
              className="h-12 md:h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="relative group">
                  <button className="flex items-center gap-1 font-display font-semibold text-sm text-primary-foreground opacity-90 hover:opacity-100 hover:text-orange px-3 py-2 rounded transition-colors">
                    {link.label}
                    <ChevronDown size={13} className="transition-transform group-hover:rotate-180" />
                  </button>
                  <div className="absolute top-full left-0 bg-card rounded-lg shadow-xl py-2 min-w-[220px] border border-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0 z-50">
                    {link.children.map((child) => (
                      <Link
                        key={child.to}
                        to={child.to}
                        className="block px-4 py-2.5 font-body text-sm text-foreground hover:bg-muted hover:text-navy font-semibold transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`font-display font-semibold text-sm px-3 py-2 rounded transition-colors ${
                    location.pathname === link.to
                      ? "text-orange"
                      : "text-primary-foreground opacity-90 hover:opacity-100 hover:text-orange"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="tel:07432421978"
              data-testid="mobile-call-btn"
              className="lg:hidden flex items-center gap-1.5 bg-orange text-navy font-display font-bold text-sm px-3 py-2 rounded-lg"
            >
              <Phone size={14} />
              Call Now
            </a>
            <Link
              to="/contact"
              data-testid="header-quote-btn"
              className="hidden lg:inline-flex items-center gap-2 bg-orange text-navy font-display font-bold text-sm px-5 py-2.5 rounded-lg hover:bg-orange-dark transition-all hover:-translate-y-0.5"
            >
              Get Free Quote
            </Link>
            <button
              className="lg:hidden text-primary-foreground p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              data-testid="mobile-menu-toggle"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-navy-dark border-t border-white/10">
            <div className="container py-4 flex flex-col gap-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label}>
                    <button
                      className="flex items-center justify-between w-full font-display font-semibold text-primary-foreground py-2.5 px-2"
                      onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                    >
                      {link.label}
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${openDropdown === link.label ? "rotate-180" : ""}`}
                      />
                    </button>
                    {openDropdown === link.label && (
                      <div className="pl-4 pb-2">
                        {link.children.map((child) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            className="block font-body text-primary-foreground opacity-80 py-2 pl-2 text-sm border-l border-orange"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="font-display font-semibold text-primary-foreground py-2.5 px-2 hover:text-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                )
              )}
              <a
                href="tel:07432421978"
                className="mt-2 flex items-center justify-center gap-2 bg-orange text-navy font-display font-bold py-3 rounded-lg"
              >
                <Phone size={16} />
                Call 07432 421 978
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
