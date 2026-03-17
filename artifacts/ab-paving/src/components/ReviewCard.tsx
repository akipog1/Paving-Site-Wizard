import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Margaret T.",
    location: "Bearsden, Glasgow",
    rating: 5,
    date: "November 2024",
    text: "AB Paving transformed our old, cracked driveway into something absolutely stunning. The herringbone block paving looks incredible and the team were professional from start to finish. Highly recommend!",
    service: "Block Paving Driveway",
  },
  {
    name: "David K.",
    location: "Shawlands, Glasgow",
    rating: 5,
    date: "October 2024",
    text: "Brilliant work on our back garden patio. Used natural sandstone flags and the finish is perfect. Completed on time, very tidy and the price was very competitive. Will definitely use again.",
    service: "Patio & Slabbing",
  },
  {
    name: "Susan M.",
    location: "Milngavie",
    rating: 5,
    date: "September 2024",
    text: "Our garden was completely overgrown and we had no idea where to start. AB Paving came out, gave us brilliant ideas and the transformation is unbelievable. Neighbours are all asking who did it!",
    service: "Garden Transformation",
  },
  {
    name: "Robert B.",
    location: "Clarkston",
    rating: 5,
    date: "August 2024",
    text: "Very impressed with the quality of work. They laid a large driveway for us in charcoal blocks and it looks fantastic. Professional, reliable and great value. 5 stars without hesitation.",
    service: "Block Paving Driveway",
  },
  {
    name: "Carol H.",
    location: "Giffnock",
    rating: 5,
    date: "July 2024",
    text: "From the initial consultation to the finished job, everything was seamless. The landscaping they did has completely changed how our garden looks and feels. Absolutely delighted.",
    service: "Landscaping",
  },
  {
    name: "Jim F.",
    location: "Newton Mearns",
    rating: 5,
    date: "June 2024",
    text: "Second time using AB Paving — first they did our driveway, this time our patio. Same quality work, same professional team. Won't go anywhere else.",
    service: "Patio & Slabbing",
  },
];

export { reviews };

export default function ReviewCard({ review, featured = false }: { review: typeof reviews[0]; featured?: boolean }) {
  return (
    <div className={`bg-card rounded-xl p-6 ${featured ? "border-2 border-orange" : "border border-border"} shadow-sm hover:shadow-md transition-shadow`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex gap-0.5">
          {Array.from({ length: review.rating }).map((_, i) => (
            <Star key={i} size={15} className="fill-orange text-orange" />
          ))}
        </div>
        <Quote size={20} className="text-orange opacity-40" />
      </div>
      <p className="font-body text-foreground text-sm leading-relaxed mb-4 italic">
        "{review.text}"
      </p>
      <div className="flex items-center justify-between">
        <div>
          <p className="font-display font-bold text-sm text-navy">{review.name}</p>
          <p className="font-body text-xs text-muted-foreground">{review.location}</p>
        </div>
        <span className="font-body text-xs bg-muted text-muted-foreground px-2.5 py-1 rounded-full">
          {review.service}
        </span>
      </div>
      <p className="font-body text-xs text-muted-foreground mt-2">{review.date}</p>
    </div>
  );
}
