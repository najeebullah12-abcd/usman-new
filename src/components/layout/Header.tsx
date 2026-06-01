import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/utils/cn";
import { CLINIC_INFO } from "@/constants/clinic";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Doctors", href: "/specialists" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="bg-surface/70 backdrop-blur-2xl top-0 sticky z-50 border-b border-white/50 shadow-sm transition-all duration-300">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 active:scale-95 transition-transform"
          >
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

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navigation.map((item) => {
              const isActive =
                location.pathname === item.href ||
                (item.href !== "/" && location.pathname.startsWith(item.href));
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "font-body-md text-base transition-colors duration-200",
                    isActive
                      ? "text-primary font-semibold border-b-2 border-primary pb-1"
                      : "text-on-surface-variant hover:text-primary"
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <button className="font-body-md text-base text-primary bg-primary-container/10 hover:bg-primary-container/20 px-4 py-2 rounded-full transition-colors font-medium">
              Patient Portal
            </button>
            <Link
              to="/booking"
              className="font-body-md text-base text-on-primary bg-primary hover:bg-on-primary-fixed-variant px-5 py-2 rounded-full transition-colors font-medium shadow-sm hover:shadow-lg transition-all duration-300"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-on-surface"
            aria-label="Toggle menu"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="md:hidden overflow-hidden pt-4"
            >
              <div className="flex flex-col gap-1 pb-4">
                {navigation.map((item) => {
                  const isActive =
                    location.pathname === item.href ||
                    (item.href !== "/" && location.pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "px-4 py-3 font-body-md text-base rounded-lg transition-colors",
                        isActive
                          ? "text-primary bg-primary-container/10 font-semibold"
                          : "text-on-surface-variant hover:bg-surface-container"
                      )}
                    >
                      {item.name}
                    </Link>
                  );
                })}
                <div className="flex flex-col gap-2 pt-4 mt-2 border-t border-outline-variant/30">
                  <button className="w-full px-4 py-3 font-body-md text-base text-primary bg-primary-container/10 hover:bg-primary-container/20 rounded-full transition-colors font-medium">
                    Patient Portal
                  </button>
                  <Link
                    to="/booking"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full px-4 py-3 text-center font-body-md text-base text-on-primary bg-primary hover:bg-on-primary-fixed-variant rounded-full transition-colors font-medium"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
