import heroDriveway from "@/assets/hero-driveway.jpg";
import serviceDriveway from "@/assets/service-driveway.jpg";
import servicePatio from "@/assets/service-patio.jpg";
import serviceLandscaping from "@/assets/service-landscaping.jpg";
import serviceGarden from "@/assets/service-garden.jpg";
import beforeDriveway from "@/assets/before-driveway.jpg";
import afterDriveway from "@/assets/after-driveway.jpg";
import teamWorking from "@/assets/team-working.jpg";
import ServiceCard from "@/components/ServiceCard";
import ReviewCard, { reviews } from "@/components/ReviewCard";
import QuoteForm from "@/components/QuoteForm";
import {
  Phone,
  Shield,
  Clock,
  MapPin,
  Star,
  CheckCircle,
  ChevronRight,
  Award,
  Wrench,
  ThumbsUp,
  Coins,
  BookOpen,
} from "lucide-react";
import { Link } from "react-router-dom";

const areaLinks = [
  { name: "Giffnock", to: "/driveways-giffnock", postcode: "G46" },
  { name: "Newton Mearns", to: "/driveways-newton-mearns", postcode: "G77" },
  { name: "Clarkston", to: "/driveways-clarkston", postcode: "G76" },
  { name: "Thornliebank", to: "/driveways-thornliebank", postcode: "G46" },
  { name: "Barrhead", to: "/driveways-barrhead", postcode: "G78" },
  { name: "Bearsden", to: "/driveways-bearsden", postcode: "G61" },
  { name: "Milngavie", to: "/driveways-milngavie", postcode: "G62" },
  { name: "Shawlands", to: "/driveways-shawlands", postcode: "G41" },
  { name: "East Kilbride", to: "/driveways-east-kilbride", postcode: "G74" },
  { name: "Rutherglen", to: "/driveways-rutherglen", postcode: "G73" },
  { name: "Bishopbriggs", to: "/driveways-bishopbriggs", postcode: "G64" },
  { name: "Cambuslang", to: "/driveways-cambuslang", postcode: "G72" },
  { name: "Motherwell", to: "/driveways-motherwell", postcode: "ML1" },
  { name: "Hamilton", to: "/driveways-hamilton", postcode: "ML3" },
  { name: "Newlands", to: "/driveways-newlands", postcode: "G43" },
  { name: "Pollokshields", to: "/driveways-pollokshields", postcode: "G41" },
  { name: "Battlefield", to: "/driveways-battlefield", postcode: "G42" },
  { name: "Dennistoun", to: "/driveways-dennistoun", postcode: "G31" },
  { name: "Mount Florida", to: "/driveways-mount-florida", postcode: "G42" },
  { name: "Crookston", to: "/driveways-crookston", postcode: "G53" },
  { name: "Nitshill", to: "/driveways-nitshill", postcode: "G53" },
  { name: "Cardonald", to: "/driveways-cardonald", postcode: "G52" },
  { name: "Cathcart", to: "/driveways-cathcart", postcode: "G44" },
  { name: "Kings Park", to: "/driveways-kings-park", postcode: "G44" },
];

const recentProjects = [
  { title: "Block Paving Driveway", location: "Giffnock", desc: "Marshalls Tegula charcoal blocks in herringbone pattern. Full sub-base and drainage. Completed in 4 days.", to: "/projects/block-paving-giffnock", cost: "£5,200" },
  { title: "Gravel Driveway", location: "East Kilbride", desc: "Crushed granite gravel with weed membrane and timber edging. Existing concrete fully removed.", to: "/projects/gravel-driveway-east-kilbride", cost: "£1,800" },
  { title: "Gravel Driveway", location: "Newton Mearns", desc: "Golden flint decorative stone with block edging. New installation on former lawn area. Completed in 2 days.", to: "/projects/gravel-driveway-newton-mearns", cost: "£2,400" },
];

const blogPosts = [
  { title: "Driveway Cost Glasgow — 2025 Price Guide", to: "/driveway-cost-glasgow", desc: "Full breakdown of driveway costs in Glasgow for block paving, resin, and concrete." },
  { title: "Block Paving vs Resin Driveways", to: "/block-paving-vs-resin-driveways", desc: "An honest comparison of the two most popular driveway types to help you choose." },
  { title: "How Long Do Block Paving Driveways Last?", to: "/how-long-do-block-paving-driveways-last", desc: "Everything you need to know about block paving lifespan and how to maintain it." },
  { title: "5 Signs Your Driveway Needs Replacing", to: "/5-signs-driveway-needs-replacing", desc: "Is your driveway cracking, sinking, or waterlogged? Here's when it's time to replace it." },
];

const services = [
  {
    title: "Block Paving Driveways",
    description:
      "Transform your home's kerb appeal with a beautiful, long-lasting block paving driveway. We offer a wide range of styles and colours.",
    image: serviceDriveway,
    to: "/block-paving-driveways",
    keyword: "Glasgow",
  },
  {
    title: "Gravel Driveways",
    description:
      "An affordable, fast-install alternative with excellent drainage and a classic look. A great choice for Glasgow homeowners on any budget.",
    image: serviceDriveway,
    to: "/gravel-driveways-glasgow",
    keyword: "Glasgow",
  },
  {
    title: "Patios & Slabbing",
    description:
      "Create the perfect outdoor living space with our expertly laid patio slabbing using premium natural and porcelain stone.",
    image: servicePatio,
    to: "/patios-slabbing",
    keyword: "Glasgow",
  },
  {
    title: "Landscaping",
    description:
      "From lawn care to planting borders and stone edging, our landscaping team will make your garden a pleasure to enjoy.",
    image: serviceLandscaping,
    to: "/landscaping",
    keyword: "Glasgow",
  },
  {
    title: "Garden Transformations",
    description:
      "Turn your tired, unloved garden into an outstanding outdoor space. Full design and build service for Glasgow homeowners.",
    image: serviceGarden,
    to: "/garden-transformations",
    keyword: "Glasgow",
  },
];

const processSteps = [
  { num: "01", title: "Consultation", desc: "We visit your property for a free, no-obligation site assessment and discuss your vision." },
  { num: "02", title: "Design & Quote", desc: "We provide a detailed design plan and transparent, competitive quote with no hidden costs." },
  { num: "03", title: "Installation", desc: "Our skilled team completes the work to the highest standard, on time and with minimal disruption." },
  { num: "04", title: "Completion", desc: "We hand over your finished project, clean up fully, and ensure you're 100% satisfied." },
];

const whyUs = [
  { icon: Award, title: "10+ Years Experience", desc: "A decade of paving excellence across Glasgow and the wider Central Belt." },
  { icon: Wrench, title: "Premium Materials", desc: "We only use top-quality block pavers, natural stone, and certified materials." },
  { icon: Coins, title: "Competitive Pricing", desc: "Outstanding quality that doesn't break the bank. Free, transparent quotes every time." },
  { icon: ThumbsUp, title: "Local Reputation", desc: "Hundreds of satisfied customers across Glasgow, all backed by 5-star reviews." },
];

export default function Index() {
  return (
    <>
      {/* SEO meta */}
      <title>Block Paving Driveways & Landscaping Glasgow | AB Paving</title>

      {/* ── HERO ────────────────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex items-center">
        <img
          src={heroDriveway}
          alt="Block paving driveway Glasgow"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container py-24">
          <div className="max-w-2xl animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-orange/20 border border-orange/40 text-orange font-display font-semibold text-sm px-4 py-1.5 rounded-full mb-6">
              <MapPin size={14} />
              Serving Glasgow & Surrounding Areas
            </div>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-5">
              Driveways &amp;{" "}
              <span className="text-orange">Landscaping</span>{" "}
              Experts in Glasgow
            </h1>
            <p className="font-body text-lg text-primary-foreground/80 mb-8 leading-relaxed">
              Block paving driveways, patios, and garden transformations — designed and installed by Glasgow's trusted local team. Over 10 years of experience. Fully insured. Free quotes.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-orange text-navy font-display font-extrabold px-8 py-4 rounded-lg text-lg hover:bg-orange-dark transition-all hover:-translate-y-0.5 shadow-xl"
                style={{ boxShadow: "var(--shadow-orange)" }}
              >
                Get a Free Quote
              </Link>
              <a
                href="tel:07432421978"
                className="inline-flex items-center gap-2 btn-outline-white font-display font-extrabold px-8 py-4 rounded-lg text-lg"
              >
                <Phone size={20} />
                Call Now
              </a>
            </div>
            {/* Micro trust */}
            <div className="flex flex-wrap gap-5 mt-8">
              {[
                { icon: Shield, text: "Fully Insured" },
                { icon: Star, text: "5★ Rated" },
                { icon: CheckCircle, text: "Free Quotes" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-primary-foreground/80 font-body text-sm">
                  <Icon size={16} className="text-orange" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ───────────────────────────────────────── */}
      <section className="trust-bar py-5">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Clock, label: "10+ Years", sub: "Experience" },
              { icon: Shield, label: "Fully Insured", sub: "All Works Covered" },
              { icon: MapPin, label: "Local Glasgow", sub: "Family Business" },
              { icon: CheckCircle, label: "Free Quotes", sub: "No Obligation" },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-3 justify-center md:justify-start">
                <div className="w-10 h-10 bg-orange/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-orange" />
                </div>
                <div>
                  <p className="font-display font-extrabold text-sm text-primary-foreground">{label}</p>
                  <p className="font-body text-xs text-primary-foreground/60">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ────────────────────────────────────────── */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">What We Do</p>
            <h2 className="section-title">Our Paving &amp; Landscaping Services</h2>
            <span className="orange-accent-line mx-auto" />
            <p className="section-subtitle">
              From block paving driveways to full garden transformations, we cover all your outdoor surfacing needs across Glasgow.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <ServiceCard key={s.to} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ───────────────────────────────────── */}
      <section className="py-20 bg-navy">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Why AB Paving?</p>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-primary-foreground">
              Glasgow's Trusted Paving Specialists
            </h2>
            <span className="orange-accent-line mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                <div className="w-14 h-14 bg-orange/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={28} className="text-orange" />
                </div>
                <h3 className="font-display font-bold text-base text-primary-foreground mb-2">{title}</h3>
                <p className="font-body text-sm text-primary-foreground/65 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEFORE / AFTER ──────────────────────────────────── */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Our Results</p>
            <h2 className="section-title">Before &amp; After</h2>
            <span className="orange-accent-line mx-auto" />
            <p className="section-subtitle">See the incredible difference a professional paving installation makes.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="relative rounded-xl overflow-hidden group">
              <img
                src={beforeDriveway}
                alt="Driveway before block paving installation Glasgow"
                className="w-full h-72 object-cover"
                loading="lazy"
              />
              <div className="absolute top-4 left-4 bg-navy/90 text-primary-foreground font-display font-extrabold text-sm px-4 py-2 rounded-lg">
                BEFORE
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden group">
              <img
                src={afterDriveway}
                alt="Driveway after block paving installation Glasgow"
                className="w-full h-72 object-cover"
                loading="lazy"
              />
              <div className="absolute top-4 left-4 bg-orange text-navy font-display font-extrabold text-sm px-4 py-2 rounded-lg">
                AFTER
              </div>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 border-2 border-navy text-navy font-display font-bold px-6 py-3 rounded-lg hover:bg-navy hover:text-primary-foreground transition-all"
            >
              View Full Gallery <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── PROCESS ─────────────────────────────────────────── */}
      <section className="py-20 bg-muted">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">How It Works</p>
            <h2 className="section-title">Our Simple 4-Step Process</h2>
            <span className="orange-accent-line mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <div key={step.num} className="relative">
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(100%-12px)] w-6 h-0.5 bg-orange/30 z-10" />
                )}
                <div className="bg-card rounded-xl p-6 border border-border text-center h-full">
                  <div className="w-16 h-16 bg-navy rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="font-display font-extrabold text-xl text-orange">{step.num}</span>
                  </div>
                  <h3 className="font-display font-bold text-base text-navy mb-2">{step.title}</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ─────────────────────────────────────────── */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Happy Customers</p>
            <h2 className="section-title">What Glasgow Homeowners Say</h2>
            <span className="orange-accent-line mx-auto" />
            <div className="flex items-center justify-center gap-2 mt-2">
              {[1,2,3,4,5].map((i) => (
                <Star key={i} size={18} className="fill-orange text-orange" />
              ))}
              <span className="font-display font-bold text-navy ml-1">5.0</span>
              <span className="font-body text-sm text-muted-foreground">from 50+ Google reviews</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.slice(0, 3).map((r, i) => (
              <ReviewCard key={r.name} review={r} featured={i === 0} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 border-2 border-navy text-navy font-display font-bold px-6 py-3 rounded-lg hover:bg-navy hover:text-primary-foreground transition-all"
            >
              Read All Reviews <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── RECENT PROJECTS ─────────────────────────────────── */}
      <section className="py-20 bg-muted">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Our Work</p>
            <h2 className="section-title">Recent Projects</h2>
            <span className="orange-accent-line mx-auto" />
            <p className="section-subtitle">A selection of our recently completed driveway installations across Glasgow.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentProjects.map((p) => (
              <Link key={p.to} to={p.to} className="group bg-card border border-border rounded-xl overflow-hidden hover:border-orange hover:shadow-md transition-all">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-display font-extrabold text-base text-navy group-hover:text-orange transition-colors">{p.title}</p>
                      <p className="font-body text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                        <MapPin size={11} /> {p.location}
                      </p>
                    </div>
                    <span className="font-display font-bold text-xs text-orange bg-orange/10 px-2.5 py-1 rounded-lg">{p.cost}</span>
                  </div>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">{p.desc}</p>
                  <span className="inline-flex items-center gap-1 font-display font-bold text-xs text-orange">View project <ChevronRight size={13} /></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/gallery" className="inline-flex items-center gap-2 border-2 border-navy text-navy font-display font-bold px-6 py-3 rounded-lg hover:bg-navy hover:text-primary-foreground transition-all">
              View Full Gallery <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── AREAS WE COVER ──────────────────────────────────── */}
      <section className="py-20 bg-navy">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Service Area</p>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-primary-foreground">
              Areas We Cover Across Glasgow
            </h2>
            <span className="orange-accent-line mx-auto" />
            <p className="font-body text-primary-foreground/70 mt-2">
              We serve Glasgow and all surrounding towns and suburbs — from Giffnock and Newton Mearns to Clarkston, Barrhead, and beyond.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {areaLinks.map((area) => (
              <Link
                key={area.to + area.name}
                to={area.to}
                data-testid={`area-link-${area.name.toLowerCase().replace(/\s+/g, "-")}`}
                className="group flex flex-col items-center text-center bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-orange hover:border-orange transition-all duration-200"
              >
                <MapPin size={22} className="text-orange group-hover:text-navy mb-2 transition-colors" />
                <p className="font-display font-bold text-sm text-primary-foreground group-hover:text-navy transition-colors">{area.name}</p>
                <p className="font-body text-xs text-primary-foreground/60 group-hover:text-navy/70 transition-colors">{area.postcode}</p>
              </Link>
            ))}
          </div>
          <p className="text-center font-body text-sm text-primary-foreground/60">
            Don't see your area?{" "}
            <Link to="/contact" className="text-orange hover:underline font-semibold">
              Get in touch
            </Link>{" "}
            — we cover all of Glasgow and surrounding areas.
          </p>
        </div>
      </section>

      {/* ── GUIDES / BLOG ───────────────────────────────────── */}
      <section className="py-20 bg-muted">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Helpful Guides</p>
            <h2 className="section-title">Driveway &amp; Paving Advice</h2>
            <span className="orange-accent-line mx-auto" />
            <p className="section-subtitle">Expert guidance to help you plan your project with confidence.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {blogPosts.map((post) => (
              <Link
                key={post.to}
                to={post.to}
                data-testid={`blog-link-${post.to.replace("/", "")}`}
                className="group bg-card border border-border rounded-xl p-6 hover:border-orange hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 bg-orange/10 rounded-lg flex items-center justify-center mb-4">
                  <BookOpen size={20} className="text-orange" />
                </div>
                <h3 className="font-display font-bold text-base text-navy mb-2 group-hover:text-orange transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">{post.desc}</p>
                <span className="inline-flex items-center gap-1 font-display font-bold text-xs text-orange">
                  Read guide <ChevronRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM / ABOUT STRIP ──────────────────────────────── */}
      <section className="py-20 bg-navy overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">About Us</p>
              <h2 className="font-display font-extrabold text-3xl md:text-4xl text-primary-foreground mb-4">
                Glasgow's Local Paving Experts
              </h2>
              <span className="orange-accent-line" />
              <p className="font-body text-primary-foreground/75 leading-relaxed mb-4">
                AB Paving is a family-run business based in Glasgow. With over 10 years of experience, we've transformed hundreds of driveways, patios, and gardens across the city and surrounding areas.
              </p>
              <p className="font-body text-primary-foreground/75 leading-relaxed mb-6">
                We take pride in every project we undertake — large or small. Our reputation is built on quality workmanship, honest pricing, and a commitment to exceeding our customers' expectations.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-orange text-navy font-display font-bold px-6 py-3 rounded-lg hover:bg-orange-dark transition-all"
                >
                  About Our Team
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border-2 border-white/30 text-primary-foreground font-display font-bold px-6 py-3 rounded-lg hover:border-white/60 transition-all"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src={teamWorking}
                alt="AB Paving team installing block paving in Glasgow"
                className="rounded-xl w-full h-80 object-cover"
                loading="lazy"
              />
              <div className="absolute -bottom-4 -left-4 bg-orange text-navy font-display font-extrabold text-2xl px-6 py-4 rounded-xl shadow-lg">
                10+<br /><span className="text-sm font-normal">Years Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT / QUOTE SECTION ─────────────────────────── */}
      <section className="py-20 bg-background" id="quote">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Get Started</p>
              <h2 className="section-title">Get Your Free Quote Today</h2>
              <span className="orange-accent-line" />
              <p className="font-body text-muted-foreground leading-relaxed mb-6">
                Ready to upgrade your driveway, patio, or garden? Fill in the form and we'll get back to you within 24 hours with a free, no-obligation quote.
              </p>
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
              <h3 className="font-display font-bold text-xl text-navy mb-1">Request a Free Quote</h3>
              <p className="font-body text-sm text-muted-foreground mb-6">We'll respond within 24 hours.</p>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
