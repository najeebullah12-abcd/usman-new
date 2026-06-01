import { Link } from "react-router-dom";
import { CLINIC_INFO } from "@/constants/clinic";
import { useState } from "react";
import { toast } from "sonner";

export function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && /^\S+@\S+\.\S+$/.test(email)) {
      toast.success("Subscribed!", { description: "You'll receive updates from Intelligent Care." });
      setEmail("");
    } else {
      toast.error("Please enter a valid email address");
    }
  };

  return (
    <footer className="bg-surface-container-lowest backdrop-blur-xl border-t border-white/50 shadow-[0_-4px_24px_rgba(0,0,0,0.02)] relative z-10 mt-12">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2">
              <svg
                className="w-8 h-8 text-primary"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5"
                />
              </svg>
              <span className="font-display text-xl font-bold text-on-surface tracking-tight">
                {CLINIC_INFO.name.split(" ").slice(0, 2).join(" ")}
              </span>
            </Link>
            <p className="font-body-md text-base text-on-surface-variant max-w-sm">
              Precision health for a visionary future. Combining human empathy with advanced
              computational intelligence.
            </p>
            <div className="text-xs text-on-surface-variant">
              <p>5507 El Cajon Blvd B</p>
              <p>San Diego, CA 92115</p>
              <p className="mt-2">+1 619-582-8814</p>
              <p>Mon-Fri 8AM-5PM | Sat 9AM-1PM | Sun Closed</p>
            </div>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-2">
            <h4 className="font-label-sm text-xs uppercase text-on-surface-variant tracking-widest font-bold mb-2">
              Legal
            </h4>
            <a className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors underline opacity-80 hover:opacity-100" href="#">
              Privacy Policy
            </a>
            <a className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors underline opacity-80 hover:opacity-100" href="#">
              Terms of Service
            </a>
            <a className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors underline opacity-80 hover:opacity-100" href="#">
              HIPAA Compliance
            </a>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-2">
            <h4 className="font-label-sm text-xs uppercase text-on-surface-variant tracking-widest font-bold mb-2">
              Services
            </h4>
            <Link to="/services" className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors underline opacity-80 hover:opacity-100">
              Cardiology
            </Link>
            <Link to="/services" className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors underline opacity-80 hover:opacity-100">
              Neurology
            </Link>
            <Link to="/services" className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors underline opacity-80 hover:opacity-100">
              Genomics
            </Link>
            <Link to="/services" className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors underline opacity-80 hover:opacity-100">
              Oncology
            </Link>
          </div>

          {/* Subscribe */}
          <div className="flex flex-col gap-4">
            <h4 className="font-label-sm text-xs uppercase text-on-surface-variant tracking-widest font-bold">
              Subscribe to Updates
            </h4>
            <form onSubmit={handleSubscribe} className="flex items-center border-b border-outline-variant/50 focus-within:border-secondary-container">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="bg-transparent outline-none px-2 py-2 w-full font-body-md text-sm text-on-surface placeholder:text-on-surface-variant"
              />
              <button
                type="submit"
                className="text-primary p-2 hover:bg-primary/10 rounded-full transition-colors"
                aria-label="Subscribe"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </form>
            <div className="flex gap-3">
              <a href="#" aria-label="Twitter" className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-primary-container/20 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-primary-container/20 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-.827-4.111-.807-1.086-2.028-1.264-2.72-1.264-.777 0-1.507.446-1.765 1.076-.091.215-.115.523-.115.837v5.031H10.02V8.75h3.41v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.586zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V8.75h3.564v11.702zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a href="#" aria-label="Facebook" className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-primary-container/20 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="px-4 md:px-12 py-6 max-w-[1280px] mx-auto border-t border-outline-variant/10">
        <p className="font-label-sm text-xs text-center text-on-surface-variant opacity-60">
          © {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved. Precision health for a visionary future.
        </p>
      </div>
    </footer>
  );
}
