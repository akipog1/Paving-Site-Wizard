import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem("cookie_consent", "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("cookie_consent", "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-navy border-t-2 border-orange p-4 md:p-5">
      <div className="container flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
        <p className="font-body text-sm text-white/85 max-w-2xl">
          We use cookies to analyse site traffic and improve your experience.{" "}
          <a href="/privacy" className="text-orange underline hover:no-underline">
            Privacy Policy
          </a>{" "}
          for details.
        </p>
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            onClick={decline}
            className="font-body text-sm text-white/60 hover:text-white transition-colors"
          >
            Decline
          </button>
          <button
            onClick={accept}
            className="font-display font-bold text-sm bg-orange text-navy px-5 py-2 rounded-lg hover:opacity-90 transition-all"
          >
            Accept
          </button>
          <button
            onClick={decline}
            aria-label="Close"
            className="text-white/50 hover:text-white transition-colors ml-1"
          >
            <X size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
