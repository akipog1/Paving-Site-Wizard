import ReviewCard, { reviews } from "@/components/ReviewCard";
import { Star, Link2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function Reviews() {
  return (
    <>
      <section className="bg-navy py-20">
        <div className="container text-center text-primary-foreground">
          <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-3">Social Proof</p>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4">Customer Reviews</h1>
          <div className="flex items-center justify-center gap-2 mb-4">
            {[1,2,3,4,5].map((i) => <Star key={i} size={22} className="fill-orange text-orange" />)}
            <span className="font-display font-bold text-2xl text-orange ml-2">5.0</span>
          </div>
          <p className="font-body text-primary-foreground/75 text-lg max-w-xl mx-auto">
            Over 50 verified five-star reviews from happy customers across Glasgow.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((r, i) => (
              <ReviewCard key={r.name} review={r} featured={i < 2} />
            ))}
          </div>
        </div>
      </section>

      {/* Google CTA */}
      <section className="py-16 bg-muted">
        <div className="container max-w-2xl mx-auto text-center">
          <div className="flex gap-1 justify-center mb-3">
            {[1,2,3,4,5].map((i) => <Star key={i} size={20} className="fill-orange text-orange" />)}
          </div>
          <h2 className="section-title mb-3">See All Our Reviews on Google</h2>
          <p className="font-body text-muted-foreground mb-6">
            All our reviews are verified by real customers across Glasgow and surrounding areas.
          </p>
          <a
            href="https://g.page/r/abpaving"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold px-8 py-4 rounded-lg hover:bg-navy-dark transition-all"
          >
            View on Google Maps
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-orange">
        <div className="container text-center">
          <h2 className="font-display font-extrabold text-2xl md:text-3xl text-navy mb-3">Join Our Happy Customers</h2>
          <p className="font-body text-navy/75 mb-6">Get your free quote today and experience the AB Paving difference.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold px-8 py-4 rounded-lg hover:bg-navy-dark transition-all">
            Get a Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}
