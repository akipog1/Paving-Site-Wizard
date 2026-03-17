import teamWorking from "@/assets/team-working.jpg";
import { CheckCircle, Shield, Award, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import QuoteForm from "@/components/QuoteForm";

const values = [
  { icon: Shield, title: "Integrity", desc: "We give honest advice and transparent pricing — no hidden costs, ever." },
  { icon: Award, title: "Quality", desc: "We use only the best materials and techniques. Every job is finished to the highest standard." },
  { icon: Heart, title: "Community", desc: "We're a Glasgow family business, proud to serve and support our local community." },
  { icon: CheckCircle, title: "Reliability", desc: "We show up when we say we will and finish on time. Our customers can count on us." },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-20">
        <div className="container text-center text-primary-foreground">
          <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-3">About Us</p>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4">About AB Paving Glasgow</h1>
          <p className="font-body text-primary-foreground/75 text-lg max-w-2xl mx-auto">
            Glasgow's trusted local paving and landscaping specialists — family-run, fully insured, and passionate about quality.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-2">Our Story</p>
              <h2 className="section-title mb-1">10+ Years Serving Glasgow</h2>
              <span className="orange-accent-line" />
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                AB Paving was founded over a decade ago by a small team of passionate paving professionals right here in Glasgow. What started as a local driveway business has grown into one of the most trusted outdoor surfacing contractors in the area.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Over the years, we've completed hundreds of projects — from simple driveway upgrades to full garden transformations. Every single one has been delivered with the same commitment to quality and customer care that has built our reputation.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-6">
                We're a family business and we treat our customers like family too. That means honest pricing, professional advice, and work that we're proud to stand behind.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-orange text-navy font-display font-bold px-7 py-3 rounded-lg hover:bg-orange-dark transition-all"
              >
                Work With Us
              </Link>
            </div>
            <div className="relative">
              <img
                src={teamWorking}
                alt="AB Paving team at work in Glasgow"
                className="rounded-xl w-full h-96 object-cover shadow-xl"
              />
              <div className="absolute -bottom-5 -right-5 bg-navy text-primary-foreground font-display font-extrabold text-center px-6 py-5 rounded-xl shadow-lg">
                <div className="text-3xl text-orange">500+</div>
                <div className="text-sm opacity-80">Projects Completed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-navy">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-primary-foreground mb-3">Our Values</h2>
            <span className="orange-accent-line mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white/5 rounded-xl p-6 border border-white/10 text-center">
                <div className="w-12 h-12 bg-orange/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} className="text-orange" />
                </div>
                <h3 className="font-display font-bold text-primary-foreground mb-2">{title}</h3>
                <p className="font-body text-sm text-primary-foreground/65 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-orange">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: "10+", label: "Years Experience" },
              { num: "500+", label: "Projects Completed" },
              { num: "5★", label: "Google Rating" },
              { num: "100%", label: "Fully Insured" },
            ].map(({ num, label }) => (
              <div key={label}>
                <div className="font-display font-extrabold text-4xl text-navy">{num}</div>
                <div className="font-body text-sm text-navy/70 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote form */}
      <section className="py-20 bg-background">
        <div className="container max-w-2xl mx-auto text-center">
          <h2 className="section-title mb-2">Ready to Start Your Project?</h2>
          <p className="section-subtitle mb-8">Get in touch for a free, no-obligation quote.</p>
          <div className="bg-card rounded-2xl p-8 border border-border shadow-lg text-left">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
