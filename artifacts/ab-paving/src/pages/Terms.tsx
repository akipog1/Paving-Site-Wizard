export default function Terms() {
  return (
    <>
      <title>Terms & Conditions | AB Paving Glasgow</title>
      <meta name="description" content="Terms and conditions for AB Paving Glasgow. Read our service terms, guarantee, deposit policy, and dispute resolution information." />

      {/* Hero */}
      <section className="bg-navy py-16">
        <div className="container text-center text-primary-foreground">
          <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-3">Legal</p>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4">Terms &amp; Conditions</h1>
          <p className="font-body text-primary-foreground/75 text-lg max-w-xl mx-auto">
            Our terms of service for paving and landscaping work carried out by AB Paving Glasgow.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-background">
        <div className="container max-w-3xl mx-auto">
          <p className="font-body text-sm text-muted-foreground mb-10">
            <strong className="font-display font-bold text-navy">Last updated:</strong> January 2025
          </p>

          {[
            {
              heading: "1. Definitions",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  In these terms and conditions, <strong>"we"</strong>, <strong>"us"</strong> and <strong>"our"</strong> refer to AB Paving Glasgow. <strong>"You"</strong> and <strong>"the customer"</strong> refer to the person or entity commissioning the works. <strong>"The works"</strong> refers to all paving, landscaping, or related services described in the agreed quote.
                </p>
              ),
            },
            {
              heading: "2. Quotations",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  All quotations provided by AB Paving Glasgow are <strong>valid for 30 days</strong> from the date of issue unless otherwise stated in writing. Quotations are based on the information available at the time of the site visit. Any significant changes to the scope of works, ground conditions, or materials may require a revised quotation before work commences.
                  <br /><br />
                  Quotations are provided free of charge and are not binding on either party until you formally confirm your acceptance in writing or verbally, and we confirm our availability to carry out the works.
                </p>
              ),
            },
            {
              heading: "3. Deposits and Payment",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  A <strong>deposit is required before work begins</strong>. The deposit amount will be specified in your quotation (typically 25–50% of the total agreed price). The deposit secures your booking in our schedule and covers initial material costs.
                  <br /><br />
                  The balance of payment is due on the day of project completion, unless otherwise agreed in writing. We accept payment by bank transfer or cash. We reserve the right to pause or cease works if agreed payments are not received on time.
                </p>
              ),
            },
            {
              heading: "4. Workmanship Guarantee",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  All installation works carried out by AB Paving Glasgow are covered by a <strong>12-month workmanship guarantee</strong> from the date of completion. This covers defects arising from our installation workmanship, such as block settlement caused by sub-base failure, mortar joint cracking, or edging instability.
                  <br /><br />
                  The guarantee does not cover damage caused by misuse, extreme weather events, vehicle overloading, third-party interference, or pre-existing ground conditions that were disclosed or not reasonably discoverable at the time of installation.
                </p>
              ),
            },
            {
              heading: "5. Underground Services and Utilities",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  AB Paving Glasgow is <strong>not liable for damage to underground utilities, pipes, cables, or drainage systems</strong> unless a full underground service survey has been carried out prior to the works commencing and shared with us in writing.
                  <br /><br />
                  It is the customer's responsibility to notify us of the location of any known underground services before work begins. We take reasonable precautions during excavation, but we cannot be held responsible for services that are incorrectly mapped or not disclosed to us.
                </p>
              ),
            },
            {
              heading: "6. Variations and Additional Works",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  Any additional works requested by the customer that fall outside the original agreed quotation will be subject to a separate quotation or agreed day-rate charge. We will notify you of any additional costs before proceeding with variation works wherever possible.
                </p>
              ),
            },
            {
              heading: "7. Access and Site Conditions",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  The customer is responsible for ensuring that the site is reasonably accessible for our team and vehicles. If access is blocked, restricted, or significantly different from what was described at the quotation stage, we reserve the right to delay works or revise the quotation accordingly.
                  <br /><br />
                  The customer should ensure that any vehicles, furniture, or other items are removed from the working area before the agreed start date.
                </p>
              ),
            },
            {
              heading: "8. Completion and Handover",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  Upon completion of the works, we will invite you to inspect the finished project. Any concerns or snagging items should be raised at this stage. Once the final balance has been paid, any issues arising thereafter will be assessed under our 12-month workmanship guarantee.
                </p>
              ),
            },
            {
              heading: "9. Cancellation",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  If you wish to cancel a confirmed booking, please notify us as soon as possible. Deposits may be non-refundable if materials have already been ordered or if insufficient notice is given (less than 5 working days before the agreed start date). We will always act reasonably and in good faith in any cancellation situation.
                </p>
              ),
            },
            {
              heading: "10. Disputes",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  In the event of a dispute, both parties agree to attempt to resolve the matter through <strong>negotiation in good faith</strong> in the first instance. Please contact us at <strong>abpavingltd@gmail.com</strong> or <strong>07432 421 978</strong> to discuss any concerns.
                  <br /><br />
                  If a dispute cannot be resolved through negotiation, it shall be subject to the exclusive jurisdiction of the <strong>courts of Scotland</strong> and governed by <strong>Scots law</strong>.
                </p>
              ),
            },
            {
              heading: "11. Contact",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  For any questions about these terms, please contact us:
                  <br /><br />
                  <strong>AB Paving Glasgow</strong><br />
                  <strong>Email:</strong> abpavingltd@gmail.com<br />
                  <strong>Phone:</strong> 07432 421 978
                </p>
              ),
            },
          ].map(({ heading, content }) => (
            <div key={heading} className="mb-10">
              <h2 className="font-display font-bold text-xl text-navy mb-3">{heading}</h2>
              <div>{content}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
