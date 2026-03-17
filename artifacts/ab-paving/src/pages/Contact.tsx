import QuoteForm from "@/components/QuoteForm";
import { Phone, Mail, MapPin, Clock, Star } from "lucide-react";

export default function Contact() {
  return (
    <>
      <section className="bg-navy py-20">
        <div className="container text-center text-primary-foreground">
          <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-3">Get In Touch</p>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4">Contact AB Paving Glasgow</h1>
          <p className="font-body text-primary-foreground/75 text-lg max-w-2xl mx-auto">
            Ready to get started? Contact us for a free, no-obligation quote. We cover Glasgow and all surrounding areas.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="section-title mb-2">Request a Free Quote</h2>
              <span className="orange-accent-line" />
              <p className="font-body text-muted-foreground mb-6">
                Fill in the form below and we'll get back to you within 24 hours with your free, no-obligation quote.
              </p>
              <div className="bg-card rounded-2xl p-8 border border-border shadow-lg">
                <QuoteForm />
              </div>
            </div>

            {/* Contact info */}
            <div>
              <h2 className="section-title mb-2">Get In Touch</h2>
              <span className="orange-accent-line" />

              <div className="space-y-5 mb-8">
                <a href="tel:07432421978" className="flex items-start gap-4 p-5 bg-card rounded-xl border border-border hover:border-orange transition-colors group">
                  <div className="w-12 h-12 bg-orange/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-orange transition-colors">
                    <Phone size={20} className="text-orange group-hover:text-navy" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-navy">Phone</p>
                    <p className="font-display font-extrabold text-xl text-navy">07432 421 978</p>
                    <p className="font-body text-sm text-muted-foreground">Click to call on mobile</p>
                  </div>
                </a>

                <a href="mailto:akerr.pog@gmail.com" className="flex items-start gap-4 p-5 bg-card rounded-xl border border-border hover:border-orange transition-colors group">
                  <div className="w-12 h-12 bg-orange/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-orange transition-colors">
                    <Mail size={20} className="text-orange group-hover:text-navy" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-navy">Email</p>
                    <p className="font-body text-navy">akerr.pog@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-5 bg-card rounded-xl border border-border">
                  <div className="w-12 h-12 bg-orange/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-orange" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-navy">Service Area</p>
                    <p className="font-body text-foreground">Glasgow &amp; Surrounding Areas</p>
                    <p className="font-body text-sm text-muted-foreground">Including Bearsden, Milngavie, Clarkston, Newton Mearns, Giffnock, East Kilbride</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-card rounded-xl border border-border">
                  <div className="w-12 h-12 bg-orange/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock size={20} className="text-orange" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-navy">Opening Hours</p>
                    <p className="font-body text-foreground">Monday – Saturday: 8:00am – 6:00pm</p>
                    <p className="font-body text-sm text-muted-foreground">Enquiries accepted outside these hours</p>
                  </div>
                </div>
              </div>

              {/* Review badge */}
              <div className="bg-navy rounded-xl p-5 text-primary-foreground">
                <div className="flex gap-1 mb-2">
                  {[1,2,3,4,5].map((i) => <Star key={i} size={16} className="fill-orange text-orange" />)}
                </div>
                <p className="font-display font-bold">Rated 5.0 on Google</p>
                <p className="font-body text-sm opacity-65">Trusted by hundreds of Glasgow homeowners</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="py-0 bg-background">
        <div className="container pb-20">
          <div className="rounded-2xl overflow-hidden border border-border shadow-lg h-80">
            <iframe
              title="AB Paving Glasgow Service Area"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d143312.56490889225!2d-4.366!3d55.7890!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x488815562056ccb3%3A0x8b2e57b5fce45246!2sGlasgow!5e0!3m2!1sen!2suk!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="flex justify-center mt-4">
            <a
              href="https://www.google.com/maps/search/AB+Paving+Glasgow/@55.8017,-4.2945,13z"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-navy text-white font-display font-bold px-6 py-3 rounded-lg hover:opacity-90 transition-all"
            >
              <MapPin size={16} />
              Open in Google Maps
            </a>
          </div>
          <p className="text-center font-body text-sm text-muted-foreground mt-3">
            Serving Glasgow, Giffnock, Newton Mearns, Clarkston, Thornliebank, Barrhead, Bearsden, Milngavie and all surrounding areas.
          </p>
        </div>
      </section>
    </>
  );
}
