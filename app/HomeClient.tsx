"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import NorrisText from "@/components/NorrisText";
import HomeAnimation from "@/components/HomeAnimation";
import ThemeController from "@/components/ThemeController";
import BookingModal from "@/components/BookingModal";

export default function HomeClient() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Lock body scroll while the drawer is open
  useEffect(() => {
    if (isMenuOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [isMenuOpen]);

  // Close the drawer when the viewport grows past md
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (mq.matches) setIsMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Close on Escape
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const handleNavClick = () => setIsMenuOpen(false);

  return (
    <>
      <ThemeController />
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />

      {/* Navbar */}
      <header className="site-nav fixed left-0 top-0 z-50 w-full">
        <nav className="mx-auto flex h-16 w-full items-center justify-between px-4 sm:px-6 md:px-12 lg:px-20">
          {/* Desktop links */}
          <div className="hidden items-center gap-5 md:flex">
  <Link
    href="https://www.facebook.com/drheenavagheladentalclinic"
    className="nav-social-icon transition-transform duration-300 hover:scale-110"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Facebook"
  >
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  </Link>

  <Link
    href="https://www.instagram.com/konfidentalclinic/"
    className="nav-social-icon transition-transform duration-300 hover:scale-110"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
  >
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="igGradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FEDA75" />
          <stop offset="25%" stopColor="#FA7E1E" />
          <stop offset="50%" stopColor="#D62976" />
          <stop offset="75%" stopColor="#962FBF" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="5"
        stroke="url(#igGradient)"
      />
      <circle cx="12" cy="12" r="4" stroke="url(#igGradient)" />
      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        fill="url(#igGradient)"
        stroke="none"
      />
    </svg>
  </Link>
</div>

   <Link
  href="/"
  className="site-brand nav-logo-swap relative inline-block lg:pl-40"
  onClick={handleNavClick}
>
  {/* Dark logo — shown on light backgrounds */}
  <img
    src="/assets/dark.svg"
    alt="Konfidental Clinic"
    className="nav-logo-dark h-10 w-auto"
  />

  {/* Light logo — shown on dark backgrounds */}
  <img
    src="/assets/light.svg"
    alt=""
    aria-hidden="true"
    className="nav-logo-light absolute left-0 top-0 h-10 w-auto lg:pl-40"
  />
</Link>

          <div className="flex flex-row items-center gap-4 text-sm font-medium sm:gap-6 md:gap-12 md:text-md">
            <a
  href="tel:+254722687947"
  className="nav-norris nav-icon-link flex items-center gap-1.5"
  aria-label="Call us"
>
  <svg
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-[16px] w-[16px] shrink-0"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>

  <span className="hidden sm:inline">
    <NorrisText text="Call Now" />
  </span>
  <span className="inline sm:hidden">
    <NorrisText text="Call" />
  </span>
</a>

            <a
              href="mailto:info@konfidental.co.ke"
              className="hidden nav-norris sm:inline-flex"
            >
              <NorrisText text="info@konfidental.co.ke" />
            </a>

            {/* Hamburger */}
            <button
  type="button"
  onClick={() => setIsMenuOpen((o) => !o)}
  aria-label={isMenuOpen ? "Close menu" : "Open menu"}
  aria-expanded={isMenuOpen}
  aria-controls="mobile-menu"
  className="nav-hamburger hamburger-btn relative z-[60] flex h-10 w-10 flex-col items-center justify-center md:hidden"
>
              <span
                className={`hamburger-line block h-[2px] w-6 rounded-full bg-current transition-all duration-300 ease-out ${
                  isMenuOpen
                    ? "translate-y-[6px] rotate-45"
                    : "translate-y-0 rotate-0"
                }`}
              />
              <span
                className={`hamburger-line mt-1.5 block h-[2px] w-6 rounded-full bg-current transition-all duration-300 ease-out ${
                  isMenuOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
                }`}
              />
              <span
                className={`hamburger-line mt-1.5 block h-[2px] w-6 rounded-full bg-current transition-all duration-300 ease-out ${
                  isMenuOpen
                    ? "-translate-y-[6px] -rotate-45"
                    : "translate-y-0 rotate-0"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu drawer */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 md:hidden ${
          isMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!isMenuOpen}
        {...(!isMenuOpen ? { inert: "" as unknown as boolean } : {})}
      >
        {/* Backdrop */}
        <div
          onClick={() => setIsMenuOpen(false)}
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
            isMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        {/* Panel */}
        <div
          className={`absolute inset-x-0 top-0 max-h-[100dvh] overflow-y-auto bg-white text-[#171717] shadow-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
          }`}
        >
          <div className="px-6 pb-8 pt-20">
            <nav className="flex flex-col divide-y divide-[#171717]/10">
              {[
                {
                  href: "https://www.facebook.com/drheenavagheladentalclinic",
                  label: "Facebook",
                },
                {
                  href: "https://www.instagram.com/konfidentalclinic/",
                  label: "Instagram",
                },
                {
                  href: "mailto:drheenavaghela@gmail.com",
                  label: "Email",
                },
              ].map((item, i) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={handleNavClick}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group nav-norris flex items-center justify-between py-4 text-2xl font-semibold tracking-tight text-[#171717]"
                  style={{
                    transition: "opacity 300ms ease, transform 300ms ease",
                    transitionDelay: isMenuOpen ? `${80 + i * 60}ms` : "0ms",
                    opacity: isMenuOpen ? 1 : 0,
                    transform: isMenuOpen
                      ? "translateY(0)"
                      : "translateY(-8px)",
                  }}
                >
                  <NorrisText text={item.label} />
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[#075874] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>
              ))}
            </nav>

            {/* Drawer CTA */}
            <div className="mt-8 flex flex-col gap-3">
              <a
                href="tel:+254740687947"
                onClick={handleNavClick}
                className="flex items-center justify-center gap-2 rounded-full border border-[#171717]/15 px-5 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#075874]/40 hover:bg-[#075874]/5"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <HomeAnimation />

      {/* Appointment CTA */}
      <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center gap-3 p-4 md:p-7">
        <button
          onClick={() => setIsBookingOpen(true)}
          aria-label="Book an Appointment"
          className="liquid-btn-wrap pointer-events-auto block"
        >
          <div className="liquid-btn">
            <span className="ml-0 pl-0">
              <NorrisText text="Book an Appointment" />
            </span>
          </div>
          <div className="liquid-btn-shadow" />
        </button>
      </div>
    </>
  );
}