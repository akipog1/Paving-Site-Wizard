export default function PrivacyPolicy() {
  return (
    <>
      <title>Privacy Policy | AB Paving Glasgow</title>
      <meta name="description" content="Privacy policy for AB Paving Glasgow. Learn how we collect, use and protect your personal data." />

      {/* Hero */}
      <section className="bg-navy py-16">
        <div className="container text-center text-primary-foreground">
          <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-3">Legal</p>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4">Privacy Policy</h1>
          <p className="font-body text-primary-foreground/75 text-lg max-w-xl mx-auto">
            How AB Paving Glasgow collects, uses and protects your personal information.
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
              heading: "1. Who We Are",
              content: (
                <>
                  <p className="font-body text-muted-foreground leading-relaxed mb-3">
                    This privacy policy applies to <strong>AB Paving Glasgow</strong>, a paving and landscaping contractor based in Glasgow, Scotland (postcode G46).
                  </p>
                  <ul className="space-y-1 font-body text-sm text-muted-foreground">
                    <li><strong>Business name:</strong> AB Paving Glasgow</li>
                    <li><strong>Email:</strong> abpavingltd@gmail.com</li>
                    <li><strong>Phone:</strong> 07432 421 978</li>
                    <li><strong>Location:</strong> Glasgow, Scotland</li>
                  </ul>
                </>
              ),
            },
            {
              heading: "2. What Data We Collect",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  When you submit a quote request through our website, we collect the following personal information:
                  <br /><br />
                  <strong>Name</strong> — so we know who we're speaking with.<br />
                  <strong>Phone number</strong> — so we can call you to discuss your project.<br />
                  <strong>Email address</strong> (optional) — so we can follow up in writing if preferred.<br />
                  <strong>Project description</strong> — to understand the scope of work you need.
                  <br /><br />
                  We do not collect payment information, national insurance numbers, or any other sensitive personal data through this website.
                </p>
              ),
            },
            {
              heading: "3. How We Use Your Data",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  The information you provide is used solely to:
                  <br /><br />
                  — Respond to your enquiry and arrange a free site visit<br />
                  — Prepare and send you a no-obligation quote<br />
                  — Follow up on your project if you proceed with a booking
                  <br /><br />
                  We do not use your data for marketing purposes without your explicit consent, and we do not add you to mailing lists.
                </p>
              ),
            },
            {
              heading: "4. Who We Share Your Data With",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  We do <strong>not</strong> sell, rent, or share your personal data with any third parties, advertisers, or data brokers.
                  <br /><br />
                  Your enquiry data is transmitted securely via <strong>EmailJS</strong> (a GDPR-compliant email delivery service) and stored in our business email inbox (Google Workspace / Gmail). It is accessible only to AB Paving Glasgow staff.
                </p>
              ),
            },
            {
              heading: "5. How Long We Keep Your Data",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  We retain your enquiry data for a maximum of <strong>2 years</strong> from the date of your initial contact. After this period, data is deleted from our inbox and records. If you become a customer, we may retain project records for up to 6 years in line with standard business record-keeping requirements.
                </p>
              ),
            },
            {
              heading: "6. Your Rights",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  Under UK GDPR, you have the right to:
                  <br /><br />
                  — <strong>Access</strong> the personal data we hold about you<br />
                  — <strong>Correct</strong> any inaccurate data<br />
                  — <strong>Request deletion</strong> of your data<br />
                  — <strong>Object</strong> to our use of your data
                  <br /><br />
                  To exercise any of these rights, please contact us by email at <strong>abpavingltd@gmail.com</strong> or by phone on <strong>07432 421 978</strong>. We will respond within 30 days.
                </p>
              ),
            },
            {
              heading: "7. Cookies",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  This website may use <strong>Google Analytics</strong> to track anonymous visitor statistics such as page views and traffic sources. Google Analytics uses cookies to distinguish unique users. The data collected is anonymised and does not identify you personally.
                  <br /><br />
                  You can opt out of Google Analytics tracking by installing the{" "}
                  <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-orange hover:underline">
                    Google Analytics Opt-out Browser Add-on
                  </a>.
                </p>
              ),
            },
            {
              heading: "8. Security",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  We take reasonable steps to protect your personal data from unauthorised access, disclosure, or loss. Our website uses HTTPS encryption for all data in transit. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                </p>
              ),
            },
            {
              heading: "9. Changes to This Policy",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  We may update this privacy policy from time to time. Any changes will be posted on this page with an updated "Last updated" date. We encourage you to review this page periodically.
                </p>
              ),
            },
            {
              heading: "10. Contact Us",
              content: (
                <p className="font-body text-muted-foreground leading-relaxed">
                  If you have any questions about this privacy policy or how we handle your data, please contact us:
                  <br /><br />
                  <strong>Email:</strong> abpavingltd@gmail.com<br />
                  <strong>Phone:</strong> 07432 421 978<br />
                  <strong>Post:</strong> AB Paving Glasgow, Glasgow, G46, Scotland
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
