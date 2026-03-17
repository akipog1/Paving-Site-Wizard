import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  to: string;
  keyword?: string;
}

export default function ServiceCard({ title, description, image, to, keyword }: ServiceCardProps) {
  return (
    <Link
      to={to}
      className="service-card group block bg-card rounded-xl overflow-hidden border border-border"
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={image}
          alt={`${title} Glasgow`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-navy/40 group-hover:bg-navy/30 transition-colors" />
        {keyword && (
          <span className="absolute top-3 left-3 bg-orange text-navy text-xs font-display font-bold px-2.5 py-1 rounded-full">
            {keyword}
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-display font-bold text-lg text-navy mb-2 group-hover:text-orange transition-colors">
          {title}
        </h3>
        <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">{description}</p>
        <div className="flex items-center gap-1.5 text-orange font-display font-semibold text-sm group-hover:gap-3 transition-all">
          Learn More <ArrowRight size={16} />
        </div>
      </div>
    </Link>
  );
}
