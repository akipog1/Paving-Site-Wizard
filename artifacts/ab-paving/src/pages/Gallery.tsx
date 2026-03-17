import serviceDriveway from "@/assets/service-driveway.jpg";
import servicePatio from "@/assets/service-patio.jpg";
import serviceLandscaping from "@/assets/service-landscaping.jpg";
import serviceGarden from "@/assets/service-garden.jpg";
import heroDriveway from "@/assets/hero-driveway.jpg";
import beforeDriveway from "@/assets/before-driveway.jpg";
import afterDriveway from "@/assets/after-driveway.jpg";
import teamWorking from "@/assets/team-working.jpg";
import galleryCollage from "@/assets/gallery-collage.jpg";
import { Link } from "react-router-dom";

const galleryItems = [
  { src: serviceDriveway, alt: "Block paving driveway Glasgow", category: "Driveway" },
  { src: servicePatio, alt: "Natural stone patio Glasgow", category: "Patio" },
  { src: serviceLandscaping, alt: "Landscaping Glasgow", category: "Landscaping" },
  { src: serviceGarden, alt: "Garden transformation Glasgow", category: "Garden" },
  { src: heroDriveway, alt: "Herringbone block paving Glasgow", category: "Driveway" },
  { src: beforeDriveway, alt: "Before driveway installation Glasgow", category: "Before" },
  { src: afterDriveway, alt: "After block paving Glasgow", category: "Driveway" },
  { src: teamWorking, alt: "AB Paving team working Glasgow", category: "Team" },
  { src: galleryCollage, alt: "Glasgow paving projects gallery", category: "Gallery" },
];

export default function Gallery() {
  return (
    <>
      <section className="bg-navy py-20">
        <div className="container text-center text-primary-foreground">
          <p className="font-body text-orange font-semibold uppercase tracking-widest text-sm mb-3">Our Work</p>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4">Project Gallery</h1>
          <p className="font-body text-primary-foreground/75 text-lg max-w-2xl mx-auto">
            Browse our gallery of completed block paving, patio, and landscaping projects across Glasgow and surrounding areas.
          </p>
        </div>
      </section>

      {/* Before / After Feature */}
      <section className="py-16 bg-background">
        <div className="container">
          <h2 className="section-title text-center mb-2">Before &amp; After Transformations</h2>
          <span className="orange-accent-line mx-auto mb-10" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
            <div className="relative rounded-xl overflow-hidden">
              <img src={beforeDriveway} alt="Driveway before" className="w-full h-80 object-cover" loading="lazy" />
              <div className="absolute top-4 left-4 bg-navy/90 text-primary-foreground font-display font-extrabold text-sm px-4 py-2 rounded-lg">BEFORE</div>
            </div>
            <div className="relative rounded-xl overflow-hidden">
              <img src={afterDriveway} alt="Driveway after block paving Glasgow" className="w-full h-80 object-cover" loading="lazy" />
              <div className="absolute top-4 left-4 bg-orange text-navy font-display font-extrabold text-sm px-4 py-2 rounded-lg">AFTER</div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Gallery */}
      <section className="pb-20 bg-background">
        <div className="container">
          <h2 className="section-title text-center mb-2">All Projects</h2>
          <span className="orange-accent-line mx-auto mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {galleryItems.map((item, i) => (
              <div key={i} className="relative group overflow-hidden rounded-xl">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/40 transition-all duration-300" />
                <span className="absolute top-3 left-3 bg-orange text-navy font-display font-bold text-xs px-2.5 py-1 rounded-full">
                  {item.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-orange">
        <div className="container text-center">
          <h2 className="font-display font-extrabold text-2xl md:text-3xl text-navy mb-3">Like What You See?</h2>
          <p className="font-body text-navy/75 mb-6">Get in touch for a free quote on your project.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-navy text-primary-foreground font-display font-bold px-8 py-4 rounded-lg hover:bg-navy-dark transition-all">
            Get a Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}
