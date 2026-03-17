// EmailJS integration
// Service ID: service_abpaving
// Template ID: template_quote

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Send, Phone, CheckCircle, Loader2 } from "lucide-react";

export default function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    description: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const templateParams = {
      from_name: form.name,
      phone: form.phone,
      email: form.email || "Not provided",
      service: form.service || "Not specified",
      description: form.description || "No description provided",
      to_email: "abpavingglasgow@gmail.com",
    };

    try {
      await emailjs.send(
        "service_abpaving",
        "template_quote",
        templateParams,
        "OWN0jebz8ZVsoErpE"
      );
      setSubmitted(true);
    } catch {
      setError("Something went wrong — please call us directly on 07432 421 978.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center gap-4">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle size={32} className="text-green-600" />
        </div>
        <h3 className="font-display font-bold text-xl text-navy">Thank You!</h3>
        <p className="font-body text-muted-foreground max-w-xs">
          We've received your enquiry and will be in touch within 24 hours.
        </p>
        <a
          href="tel:07432421978"
          className="inline-flex items-center gap-2 bg-orange text-navy font-display font-bold px-6 py-3 rounded-lg mt-2"
        >
          <Phone size={16} />
          Or call us now
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className={`grid gap-4 ${compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"}`}>
        <div>
          <label className="font-display font-semibold text-sm text-navy block mb-1.5">
            Your Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="John Smith"
            data-testid="input-name"
            className="w-full border border-border rounded-lg px-4 py-3 font-body text-sm focus:outline-none focus:ring-2 focus:ring-navy bg-white text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <div>
          <label className="font-display font-semibold text-sm text-navy block mb-1.5">
            Phone Number *
          </label>
          <input
            type="tel"
            name="phone"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="07432 000 000"
            data-testid="input-phone"
            className="w-full border border-border rounded-lg px-4 py-3 font-body text-sm focus:outline-none focus:ring-2 focus:ring-navy bg-white text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>
      <div>
        <label className="font-display font-semibold text-sm text-navy block mb-1.5">
          Email Address
        </label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="john@example.com"
          data-testid="input-email"
          className="w-full border border-border rounded-lg px-4 py-3 font-body text-sm focus:outline-none focus:ring-2 focus:ring-navy bg-white text-foreground placeholder:text-muted-foreground"
        />
      </div>
      <div>
        <label className="font-display font-semibold text-sm text-navy block mb-1.5">
          Service Required
        </label>
        <select
          name="service"
          value={form.service}
          onChange={handleChange}
          data-testid="select-service"
          className="w-full border border-border rounded-lg px-4 py-3 font-body text-sm focus:outline-none focus:ring-2 focus:ring-navy bg-white text-foreground"
        >
          <option value="">Select a service...</option>
          <option value="driveway">Block Paving Driveway</option>
          <option value="gravel">Gravel Driveway</option>
          <option value="patio">Patio & Slabbing</option>
          <option value="landscaping">Landscaping</option>
          <option value="garden">Garden Transformation</option>
          <option value="other">Other / Not Sure</option>
        </select>
      </div>
      <div>
        <label className="font-display font-semibold text-sm text-navy block mb-1.5">
          Project Description
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={compact ? 3 : 4}
          placeholder="Tell us about your project — size, materials, any specific requirements..."
          data-testid="textarea-description"
          className="w-full border border-border rounded-lg px-4 py-3 font-body text-sm focus:outline-none focus:ring-2 focus:ring-navy resize-none bg-white text-foreground placeholder:text-muted-foreground"
        />
      </div>

      {error && (
        <p className="font-body text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        data-testid="button-submit"
        className="w-full flex items-center justify-center gap-2 bg-orange text-navy font-display font-extrabold py-4 rounded-lg text-base hover:bg-orange-dark transition-all hover:-translate-y-0.5 shadow-lg disabled:opacity-70 disabled:cursor-not-allowed disabled:translate-y-0"
        style={{ boxShadow: "var(--shadow-orange)" }}
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={18} />
            Get My Free Quote
          </>
        )}
      </button>
      <p className="font-body text-xs text-muted-foreground text-center">
        No obligation. We'll respond within 24 hours.
      </p>
    </form>
  );
}
