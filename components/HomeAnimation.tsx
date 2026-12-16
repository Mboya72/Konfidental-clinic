"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollWipeText from "./ScrollWipeText";
import MapSection from "./MapSection";
import { REVIEWS } from "@/data/reviews";
import { services } from "@/data/services";
import { TEAM, type TeamMember } from "@/data/team";
import { clinic } from "@/data/clinic";

const FOOTER_LINKS = {
  Services: [
    "General Dentistry",
    "Orthodontics",
    "Dental Implants",
    "Teeth Whitening",
    "Dental Hygiene",
  ],
  Clinic: [
    { label: "About us", href: "#about" },
    { label: "Our Services", href: "#services" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Book Appointment", href: "#contact" },
    { label: "Patient FAQ", href: "#" },
  ],
};

function ServicesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((c) => (c + 1) % services.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    services.forEach((s) => {
      const img = new window.Image();
      img.src = s.image;
    });
  }, []);

  return (
    <div className="flex w-full flex-col items-center gap-6 lg:w-auto lg:flex-row lg:items-center">
      <div className="relative h-[320px] w-full max-w-[280px] shrink-0 overflow-hidden rounded-xl sm:h-[420px] md:h-[460px] md:w-[280px] lg:h-[550px] lg:w-[300px] xl:w-[350px]">
        {services.map((service, index) => (
          <img
            key={service.name}
            src={service.image}
            alt={service.name}
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              opacity: index === activeIndex ? 1 : 0,
              transform: index === activeIndex ? "scale(1.08)" : "scale(1)",
              transition:
                "opacity 900ms cubic-bezier(0.4, 0, 0.2, 1), transform 4500ms cubic-bezier(0.4, 0, 0.2, 1)",
              willChange: "opacity, transform",
            }}
          />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      </div>

      <div className="services-list relative h-[200px] w-full max-w-[280px] shrink-0 overflow-hidden sm:h-[260px] md:h-[460px] md:w-[280px] lg:h-[550px] lg:w-[300px] xl:w-[350px]">
        {services.map((service, index) => {
          let offset = index - activeIndex;
          if (offset > services.length / 2) offset -= services.length;
          if (offset < -services.length / 2) offset += services.length;

          const distance = Math.abs(offset);
          const opacity =
            distance === 0
              ? 1
              : distance === 1
                ? 0.35
                : distance === 2
                  ? 0.12
                  : 0;

          return (
            <p
              key={service.name}
              className="service-name absolute left-0 w-full whitespace-nowrap text-center text-lg font-semibold tracking-tight sm:text-xl lg:text-left lg:text-3xl xl:text-4xl"
              style={{
                top: "50%",
                transform: `translateY(calc(${offset * 44}px - 50%)) scale(${
                  distance === 0 ? 1 : 0.94
                })`,
                opacity,
                filter: distance === 0 ? "blur(0px)" : "blur(0.4px)",
                transition:
                  "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 700ms ease, filter 700ms ease",
                willChange: "transform, opacity",
              }}
            >
              {service.name}
            </p>
          );
        })}
      </div>
    </div>
  );
}

function ClinicCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((c) => (c + 1) % clinic.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    clinic.forEach((s) => {
      const img = new window.Image();
      img.src = s.image;
    });
  }, []);

  return (
    <div className="flex w-full flex-col items-center gap-6 lg:w-auto lg:flex-row lg:items-center">
      <div className="relative h-[320px] w-full max-w-[280px] shrink-0 overflow-hidden rounded-xl sm:h-[420px] md:h-[460px] md:w-[280px] lg:h-[550px] lg:w-[300px] xl:w-[350px]">
        {clinic.map((item, index) => (
          <img
            key={item.name}
            src={item.image}
            alt={item.name}
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              opacity: index === activeIndex ? 1 : 0,
              transform: index === activeIndex ? "scale(1.08)" : "scale(1)",
              transition:
                "opacity 900ms cubic-bezier(0.4, 0, 0.2, 1), transform 4500ms cubic-bezier(0.4, 0, 0.2, 1)",
              willChange: "opacity, transform",
            }}
          />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      </div>

      <div className="relative h-[200px] w-full max-w-[280px] shrink-0 overflow-hidden sm:h-[260px] md:h-[460px] md:w-[280px] lg:h-[550px] lg:w-[300px] xl:w-[350px]">
        {clinic.map((item, index) => {
          let offset = index - activeIndex;
          if (offset > clinic.length / 2) offset -= clinic.length;
          if (offset < -clinic.length / 2) offset += clinic.length;

          const distance = Math.abs(offset);
          const opacity =
            distance === 0
              ? 1
              : distance === 1
                ? 0.35
                : distance === 2
                  ? 0.12
                  : 0;

          return (
            <p
              key={item.name}
              className="service-name absolute left-0 w-full whitespace-nowrap text-center text-lg font-semibold tracking-tight sm:text-xl lg:text-left lg:text-3xl xl:text-4xl"
              style={{
                top: "50%",
                transform: `translateY(calc(${offset * 44}px - 50%)) scale(${
                  distance === 0 ? 1 : 0.94
                })`,
                opacity,
                filter: distance === 0 ? "blur(0px)" : "blur(0.4px)",
                transition:
                  "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 700ms ease, filter 700ms ease",
                willChange: "transform, opacity",
              }}
            >
              {item.name}
            </p>
          );
        })}
      </div>
    </div>
  );
}

function ModalBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#171717]/40">
        {title}
      </h3>
      {children}
    </div>
  );
}

function TeamModal({
  member,
  onClose,
}: {
  member: TeamMember | null;
  onClose: () => void;
}) {
  useEffect(() => {
  if (!member) return;

  const scrollbarWidth =
    window.innerWidth - document.documentElement.clientWidth;
  const prevOverflow = document.body.style.overflow;
  const prevPaddingRight = document.body.style.paddingRight;

  document.body.style.overflow = "hidden";
  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`;
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
  };
  document.addEventListener("keydown", onKey);

  return () => {
    document.removeEventListener("keydown", onKey);
    document.body.style.overflow = prevOverflow;
    document.body.style.paddingRight = prevPaddingRight;
  };
}, [member, onClose]);

  if (!member) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={`${member.name} profile`}
    >
      <div
        className="absolute inset-0 bg-[#171717]/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className="relative z-10 flex max-h-[90svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:m-4 sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close profile"
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#171717] shadow-md ring-1 ring-black/5 backdrop-blur transition hover:bg-white hover:scale-105 sm:right-4 sm:top-4"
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
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
        <div
          className="overflow-y-auto"
          style={{ overscrollBehavior: "contain" }}
        >
          <div className="flex flex-col items-center gap-5 bg-[#f8f9fa] px-6 pb-8 pt-10 sm:flex-row sm:items-start sm:gap-6 sm:px-10 sm:pt-12">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full ring-4 ring-white sm:h-28 sm:w-28">
              <img
                src={member.image}
                alt={member.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="text-center sm:text-left">
              <div className="mb-1 flex items-center justify-center gap-1.5 sm:justify-start">
                <span className="h-1.5 w-1.5 rounded-full bg-[#075874]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#075874]">
                  {member.role}
                </span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
                {member.name}
              </h2>
              {member.tagline && (
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#171717]/60">
                  {member.tagline}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-6 px-6 py-8 sm:px-10">
            {member.education && member.education.length > 0 && (
              <ModalBlock title="Education">
                <ul className="space-y-2">
                  {member.education.map((e, i) => (
                    <li
                      key={i}
                      className="flex gap-2 text-sm leading-relaxed text-[#171717]/70"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#075874]" />
                      {e}
                    </li>
                  ))}
                </ul>
              </ModalBlock>
            )}

            {member.expertise && member.expertise.length > 0 && (
              <ModalBlock title="Expertise">
                <div className="flex flex-wrap gap-2">
                  {member.expertise.map((e, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-[#075874]/10 px-3 py-1 text-xs font-medium text-[#075874]"
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </ModalBlock>
            )}

            {member.experience && member.experience.length > 0 && (
              <ModalBlock title="Experience">
                <div className="space-y-3">
                  {member.experience.map((x, i) => (
                    <div
                      key={i}
                      className="border-l-2 border-[#075874]/20 pl-3"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#075874]">
                        {x.period}
                      </p>
                      <p className="text-sm font-semibold text-[#171717]">
                        {x.title}
                      </p>
                      <p className="text-xs text-[#171717]/60">{x.place}</p>
                      {x.detail && (
                        <p className="mt-1 text-xs text-[#171717]/60">
                          {x.detail}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </ModalBlock>
            )}

            {member.courses && member.courses.length > 0 && (
              <ModalBlock title="Professional Courses">
                <ul className="space-y-1.5">
                  {member.courses.map((c, i) => (
                    <li
                      key={i}
                      className="flex gap-2 text-sm leading-relaxed text-[#171717]/70"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#075874]" />
                      {c}
                    </li>
                  ))}
                </ul>
              </ModalBlock>
            )}

            {member.highlights && member.highlights.length > 0 && (
              <ModalBlock title="Highlights">
                <ul className="space-y-1.5">
                  {member.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex gap-2 text-sm leading-relaxed text-[#171717]/70"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#075874]" />
                      {h}
                    </li>
                  ))}
                </ul>
              </ModalBlock>
            )}

            {member.languages && member.languages.length > 0 && (
              <ModalBlock title="Languages">
                <div className="flex flex-wrap gap-2">
                  {member.languages.map((l, i) => (
                    <span
                      key={i}
                      className="rounded-full border border-[#171717]/10 px-3 py-1 text-xs text-[#171717]/70"
                    >
                      {l}
                    </span>
                  ))}
                </div>
              </ModalBlock>
            )}

            {member.contact && (
              <ModalBlock title="Contact">
                <div className="flex flex-col gap-2">
                  {member.contact.phone && (
                    <a
                      href={`tel:${member.contact.phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-2 text-sm text-[#171717]/70 transition-colors hover:text-[#075874]"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      {member.contact.phone}
                    </a>
                  )}
                  {member.contact.email && (
                    <a
                      href={`mailto:${member.contact.email}`}
                      className="flex items-center gap-2 break-all text-sm text-[#171717]/70 transition-colors hover:text-[#075874]"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-10 6L2 7" />
                      </svg>
                      {member.contact.email}
                    </a>
                  )}
                </div>
              </ModalBlock>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function BookAppointmentModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;

    const triggers = ScrollTrigger.getAll();
    triggers.forEach((t) => t.disable());

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        triggers.forEach((t) => t.enable());
      });
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label="Book an appointment"
    >
      <div
        className="absolute inset-0 bg-[#171717]/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className="relative z-10 flex max-h-[90svh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:m-4 sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close booking form"
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#f8f9fa] text-[#171717] shadow-sm ring-1 ring-black/5 transition hover:bg-white hover:scale-105 sm:right-4 sm:top-4"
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
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
        <div
          className="overflow-y-auto"
          style={{ overscrollBehavior: "contain" }}
        >
          <div className="px-6 py-10 sm:px-10 sm:py-12">
            <div className="mb-8 text-center sm:text-left">
              <div className="mb-2 flex items-center justify-center gap-2 sm:justify-start">
                <span className="h-1.5 w-1.5 rounded-full bg-[#075874]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#075874]">
                  Request a Visit
                </span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
                Book an Appointment
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#171717]/60">
                Fill out the form below and our team will get back to you to
                confirm your appointment.
              </p>
            </div>

            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                onClose();
              }}
            >
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#171717]/70">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-[#171717]/10 bg-[#f8f9fa] px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#075874] focus:bg-white focus:ring-1 focus:ring-[#075874]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#171717]/70">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+254 700 000 000"
                  className="w-full rounded-xl border border-[#171717]/10 bg-[#f8f9fa] px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#075874] focus:bg-white focus:ring-1 focus:ring-[#075874]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#171717]/70">
                  Preferred Date
                </label>
                <input
                  type="date"
                  required
                  className="w-full rounded-xl border border-[#171717]/10 bg-[#f8f9fa] px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#075874] focus:bg-white focus:ring-1 focus:ring-[#075874]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#171717]/70">
                  Service Needed
                </label>
                <select className="w-full appearance-none rounded-xl border border-[#171717]/10 bg-[#f8f9fa] px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#075874] focus:bg-white focus:ring-1 focus:ring-[#075874]">
                  <option value="">Select a service...</option>
                  <option value="general">General Dentistry</option>
                  <option value="ortho">Orthodontics</option>
                  <option value="implants">Dental Implants</option>
                  <option value="whitening">Teeth Whitening</option>
                  <option value="hygiene">Dental Hygiene</option>
                  <option value="other">Other / Not Sure</option>
                </select>
              </div>
              <button
                type="submit"
                className="mt-6 w-full rounded-xl bg-[#075874] px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#054a61] focus:outline-none focus:ring-2 focus:ring-[#075874] focus:ring-offset-2"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

gsap.registerPlugin(ScrollTrigger);

export default function HomeAnimation() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const heroImageRef = useRef<HTMLImageElement>(null);
  const firstSectionRef = useRef<HTMLElement>(null);
  const textOverlayRef = useRef<HTMLDivElement>(null);

  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname);
    }
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(imageRef.current, {
        scale: 1,
        z: 0,
        transformOrigin: "center center",
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: "+=100%",
          scrub: 1.5,
        },
      });

      timeline
        .to(imageRef.current, { scale: 5, z: 10, ease: "power2.inOut" })
        .to(firstSectionRef.current, { scale: 1.5, ease: "power2.inOut" }, "<")
        .to(textOverlayRef.current, { opacity: 0, ease: "power1.out" }, -0.2);
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const [activeMember, setActiveMember] = useState<TeamMember | null>(null);

  return (
    <main className="relative w-full bg-[var(--background)]">
      <div className="parallax-stack relative z-10">
        {/* HERO PANEL - Keeps sticky & clip */}
        <div
          ref={wrapperRef}
          data-cta-theme="dark"
          className="parallax-panel panel-hero sticky top-0 h-[100svh] overflow-hidden"
        >
          <div className="parallax-inner relative h-full w-full">
            <section
              id="hero"
              data-cta-theme="light"
              ref={firstSectionRef}
              className="absolute inset-0 h-full w-full overflow-hidden"
            >
              <Image
                ref={heroImageRef}
                src="/assets/images/hero.png"
                alt="Konfidental dental care"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center will-change-transform"
              />
            </section>

            <div className="pointer-events-none absolute inset-0 z-2 h-full w-full overflow-hidden">
              <Image
                ref={imageRef}
                src="/assets/images/2.png"
                alt="Dental care hero visual"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center will-change-transform"
              />
              <div
                ref={textOverlayRef}
                className="absolute inset-0 z-3 flex flex-col justify-between px-4 py-6 text-[#171717] sm:px-6 sm:py-8 md:px-12 lg:px-20"
              >
                <h1 className="absolute left-[6%] top-[14%] max-w-[80%] text-4xl font-semibold leading-[0.9] tracking-tight sm:text-5xl md:top-[20%] md:max-w-[50%] md:text-5xl lg:text-8xl">
                  Comfortable
                  <br />
                  Care
                </h1>
                <div className="absolute bottom-[12%] left-[6%] max-w-[180px] sm:max-w-70 md:bottom-[12%]">
                  <h2 className="text-base font-semibold leading-tight tracking-tight sm:text-xl md:text-3xl">
                    Your Destination to
                    <br />
                    Enjoy Smiling with Confidence
                  </h2>
                </div>
                <h2 className="absolute right-[6%] top-[82%] text-right text-4xl font-semibold leading-[0.9] tracking-tight sm:text-5xl md:top-[58%] md:text-5xl lg:text-8xl">
                  Confident
                  <br />
                  Smile
                </h2>
                <div className="absolute bottom-[80%] right-[6%] flex w-auto items-center pt-6 text-[10px] font-semibold uppercase md:bottom-[12%] md:w-[15%] md:max-w-[25dvw] md:text-xs">
                  <div className="scroll-trigger pointer-events-auto flex flex-col items-center gap-2">
                    <a href="#about" aria-label="Scroll to explore">
                      <div id="mouse-scroll">
                        <div className="mouse">
                          <div className="mouse-in" />
                        </div>
                        <div>
                          <span className="down-arrow-1" />
                          <span className="down-arrow-2" />
                          <span className="down-arrow-3" />
                        </div>
                      </div>
                    </a>
                    <span className="norris-text norris-dark">
                      {"Scroll down".split("").map((char, index) => (
                        <span
                          key={index}
                          className="norris-char"
                          style={
                            { "--char-index": index } as React.CSSProperties
                          }
                        >
                          <span
                            className="norris-char-inner"
                            data-char={char === " " ? "\u00A0" : char}
                          >
                            {char === " " ? "\u00A0" : char}
                          </span>
                        </span>
                      ))}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-delay" />

        {/* Content Panels - Removed sticky & fixed height to avoid clipping */}
        <section
          id="about"
          data-cta-theme="light"
          className="parallax-panel panel-about relative z-10 h-auto bg-white"
        >
          <div className="parallax-inner px-4 py-12 sm:px-6 sm:py-16 md:px-12 md:py-10 lg:px-20">
            <div className="relative z-10 mx-auto w-full max-w-8xl">
              <div className="mb-10 flex flex-col gap-8 sm:mb-14 md:mb-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <div className="mb-6 flex items-center gap-4" />
                  <div className="inline-flex items-end">
                    <ScrollWipeText
                      className="text-5xl font-bold tracking-normal sm:text-6xl md:text-7xl xl:text-[6rem]"
                      text="About us"
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0}
                      start="top 85%"
                      end="bottom 50%"
                    />
                    <span className="text-5xl font-bold tracking-normal text-[#075874] sm:text-6xl md:text-7xl xl:text-[6rem]">
                      .
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-12 xl:grid-cols-12 xl:gap-24">
                <div className="flex flex-col justify-between xl:col-span-7">
                  <div>
                    <ScrollWipeText
                      className="max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl"
                      lines={[
                        "Your Family Dentist.",
                        <>
                          Your Smile, Our{" "}
                          <span className="text-[#075874]">Priority.</span>
                        </>,
                      ]}
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0.15}
                      start="top 85%"
                      end="bottom 45%"
                      text={undefined}
                    />

                    <ScrollWipeText
                      className="mt-6 max-w-2xl text-base leading-relaxed text-[#171717]/80 sm:mt-8 sm:text-lg md:mt-10 md:text-xl md:leading-relaxed"
                      text="At Konfidental Clinic, we believe every smile deserves exceptional care. We are dedicated to providing quality, personalised dental services for adults and children in a friendly and welcoming environment."
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0}
                      start="top 88%"
                      end="bottom 70%"
                    />

                    <ScrollWipeText
                      className="mt-4 max-w-2xl text-base leading-relaxed text-[#171717]/60 sm:mt-6 md:text-[17px] md:leading-relaxed"
                      text="From routine dental check-ups to advanced treatments, we take the time to understand your needs and make every visit as comfortable as possible. Our approach combines professional expertise with genuine care for your confidence and long-term oral health."
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0}
                      start="top 90%"
                      end="bottom 78%"
                    />
                  </div>

                  <div className="mt-8 border border-[#171717]/10 bg-[#fafafa] p-2 sm:mt-10 lg:mt-12">
                    <div className="flex flex-col gap-5 p-4 sm:gap-6 sm:p-6 md:flex-row md:items-center md:justify-between lg:p-8">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-[#171717]/5 text-[#075874]">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                        </div>
                        <div>
                          <ScrollWipeText
                            className="text-sm font-semibold uppercase tracking-widest text-[#171717]"
                            text="Visit our clinic"
                            revealColor="#171717"
                            hiddenColor="#dcdcdc"
                            stagger={0}
                            start="top 92%"
                            end="bottom 83%"
                          />
                          <ScrollWipeText
                            className="mt-1 max-w-sm text-sm leading-relaxed text-[#171717]/60"
                            text="Kenrail Towers, Northern Wing, Floor M1, Mkungu Close, off Ring Road, Westlands, Nairobi."
                            revealColor="#171717"
                            hiddenColor="#e5e5e5"
                            stagger={0}
                            start="top 92%"
                            end="bottom 96%"
                          />
                        </div>
                      </div>
                      <div>
                        <a
                          href="https://maps.app.goo.gl/yedLPiwYR2ze5prPA"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-3 rounded-full border border-gray-200/80 bg-white/70 px-6 py-3 text-sm font-semibold text-[#171717] shadow-[0_4px_20px_rgba(0,0,0,0.06)] backdrop-blur-xl transition-all duration-300 hover:border-[#075874]/30 hover:bg-[#075874]/5 hover:shadow-[0_8px_28px_rgba(7,88,116,0.12)] focus:outline-none focus:ring-2 focus:ring-[#075874] focus:ring-offset-2"
                        >
                          <span>Get Directions</span>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          >
                            <path d="M7 17 17 7M7 7h10v10" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-col border-t border-[#171717]/10 pt-10 xl:mt-0 xl:border-t-0 xl:pt-0 xl:col-span-5">
                  <div className="mb-8 sm:mb-10">
                    <ScrollWipeText
                      className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#075874]"
                      text="The Konfidental difference"
                      revealColor="#075874"
                      hiddenColor="rgba(7,88,116,0.15)"
                      stagger={0}
                      start="top 80%"
                      end="bottom 20%"
                    />
                    <ScrollWipeText
                      className="mt-4 text-3xl font-semibold tracking-tight text-[#171717] xl:text-4xl"
                      text="Care that puts you first."
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0}
                      start="top 80%"
                      end="bottom 32%"
                    />
                  </div>

                  <div className="flex flex-col">
                    {[
                      {
                        num: "01",
                        title: "Comprehensive Dental Care",
                        text: "From preventive check-ups to specialised dental treatments, we care for your smile at every stage.",
                      },
                      {
                        num: "02",
                        title: "Personalised Attention",
                        text: "Every patient is different. We take time to understand your concerns and tailor care around your individual needs.",
                      },
                      {
                        num: "03",
                        title: "Comfort & Confidence",
                        text: "We strive to create a welcoming experience that helps you feel relaxed, informed, and confident throughout your dental journey.",
                      },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="group border-t border-[#171717]/10 py-5 transition-colors hover:bg-[#fafafa] last:border-b sm:py-8"
                      >
                        <div className="flex items-start gap-4 px-2 sm:gap-6">
                          <ScrollWipeText
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#075874]/10 text-xs font-bold text-[#075874]"
                            text={item.num}
                            revealColor="#075874"
                            hiddenColor="rgba(7,88,116,0.15)"
                            stagger={0}
                            start="top 90%"
                            end="bottom 85%"
                          />
                          <div className="min-w-0 flex-1">
                            <ScrollWipeText
                              className="text-lg font-semibold tracking-tight text-[#171717] sm:text-xl md:text-2xl"
                              text={item.title}
                              revealColor="#171717"
                              hiddenColor="#dcdcdc"
                              stagger={0}
                              start="top 90%"
                              end="bottom 70%"
                            />
                            <ScrollWipeText
                              className="mt-2 text-sm leading-relaxed text-[#171717]/60 sm:mt-3 md:text-base md:leading-relaxed"
                              text={item.text}
                              revealColor="#171717"
                              hiddenColor="#e5e5e5"
                              stagger={0}
                              start="top 89%"
                              end="bottom 92%"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="clinic"
          data-cta-theme="light"
          data-nav-active="dark"
          className="parallax-panel panel-clinic relative z-10 h-auto bg-amber-50 text-[#0a0a0a]"
        >
          <div className="parallax-inner px-4 py-16 sm:px-6 md:px-12 md:py-20 lg:px-20">
            <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-10 xl:flex-row xl:items-center xl:gap-0">
              {/* Heading — On top on mobile, Right on desktop */}
              <div className="order-1 flex w-full shrink-0 items-center justify-center xl:order-3 xl:w-auto xl:justify-end">
                <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl xl:text-right xl:whitespace-nowrap xl:text-6xl">
                  Our Clinic
                </h2>
              </div>

              {/* Divider — Hidden on mobile, Middle on desktop */}
              <div className="order-2 hidden flex-1 items-center px-5 xl:order-2 xl:flex xl:px-8">
                <div className="h-px flex-1 bg-[#171717]/15" />
                <span className="mx-4 text-2xl md:text-3xl">✦</span>
                <div className="h-px flex-1 bg-[#171717]/15" />
              </div>

              {/* Carousel — Bottom on mobile, Left on desktop */}
              <div className="order-3 flex w-full justify-center xl:order-1 xl:w-auto">
                <ClinicCarousel />
              </div>
            </div>
          </div>
        </section>

        <section
          id="team"
          data-cta-theme="light"
          data-nav-active="dark"
          className="parallax-panel panel-team relative z-10 h-auto bg-[#f8f9fa]"
        >
          <div className="parallax-inner py-10 sm:py-12 lg:py-14">
            <div className="relative z-10 mx-auto w-[90vw]">
              {/* Heading */}
              <div className="mb-5 flex flex-col gap-3 sm:mb-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="mb-1 block text-[9px] font-semibold uppercase tracking-[0.25em] text-[#075874]">
                    The people behind your smile
                  </span>

                  <div className="inline-flex items-end">
                    <ScrollWipeText
                      className="text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl md:text-5xl lg:text-7xl"
                      text="Our team"
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0}
                      start="top 85%"
                      end="bottom 50%"
                    />
                    <span className="text-3xl font-bold tracking-tight text-[#075874] sm:text-4xl md:text-5xl lg:text-6xl">
                      .
                    </span>
                  </div>
                </div>

                <div className="hidden w-full items-center gap-4 md:flex md:max-w-xs">
                  <div className="h-px flex-1 bg-[#171717]/15" />
                  <span className="text-xl text-[#075874]">✳</span>
                </div>
              </div>

              {/* Introduction */}
              <ScrollWipeText
                className="mb-7 max-w-lg text-xs leading-relaxed text-[#171717]/60 sm:mb-9 sm:text-sm"
                text="Personalised care starts with the people behind it. Meet the professionals dedicated to making every visit comfortable and every smile healthier."
                revealColor="#171717"
                hiddenColor="#e5e5e5"
                stagger={0}
                start="top 88%"
                end="bottom 65%"
              />

              {/* Team members */}
              <div className="grid grid-cols-2 justify-center gap-5 sm:gap-10 lg:gap-16">
                {TEAM.slice(0, 2).map((member, i) => (
                  <article
                    key={member.name}
                    onClick={() => setActiveMember(member)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveMember(member);
                      }
                    }}
                    aria-label={`View ${member.name}'s profile`}
                    className="group flex cursor-pointer flex-col items-center"
                  >
                    {/* Circular portrait */}
                    <div className="relative mb-3 aspect-square w-full max-w-[145px] sm:mb-4 sm:max-w-[175px] md:max-w-[205px] lg:max-w-[350px]">
                      <div className="relative h-full w-full overflow-hidden rounded-full bg-[#e5e5e5] ring-1 ring-[#171717]/5">
                        <img
                          src={member.image}
                          alt={member.name}
                          loading="lazy"
                          className="h-full w-full rounded-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                        />

                        <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                      </div>

                      {/* Profile button */}
                      <div className="absolute bottom-1 right-1 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#075874] shadow-[0_3px_12px_rgba(0,0,0,0.12)] ring-1 ring-[#171717]/5 transition-all duration-300 group-hover:bg-[#075874] group-hover:text-white sm:h-8 sm:w-8">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M7 17 17 7M7 7h10v10" />
                        </svg>
                      </div>
                    </div>

                    {/* Member details */}
                    <div className="w-full text-center">
                      <div className="mb-1 flex items-center justify-center gap-1.5">
                        <span className="h-1 w-1 rounded-full bg-[#075874]" />

                        <ScrollWipeText
                          className="text-xs font-semibold tracking-tight text-[#171717] sm:text-sm md:text-base"
                          text={member.name}
                          revealColor="#171717"
                          hiddenColor="#dcdcdc"
                          stagger={0}
                          start="top 92%"
                          end="bottom 75%"
                        />
                      </div>

                      <ScrollWipeText
                        className="text-[10px] leading-snug text-[#171717]/55 sm:text-xs"
                        text={member.role}
                        revealColor="#171717"
                        hiddenColor="#e5e5e5"
                        stagger={0}
                        start="top 95%"
                        end="bottom 78%"
                      />

                      <p className="mx-auto mt-2 hidden max-w-[300px] text-[11px] leading-relaxed text-[#171717]/50 sm:block md:text-xs">
                        {member.bio}
                      </p>

                      <span className="mt-3 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#075874] transition-all duration-300 group-hover:gap-3">
                        View profile <span>→</span>
                      </span>
                    </div>
                  </article>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-8 flex items-center justify-between border-t border-[#171717]/10 pt-4 sm:mt-10">
                <p className="text-[10px] text-[#171717]/50 sm:text-xs">
                  Thoughtful care. Experienced hands. Healthier smiles.
                </p>

                <span className="hidden text-[9px] font-semibold uppercase tracking-[0.18em] text-[#075874] sm:block">
                  Konfidental Clinic
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          id="services"
          data-cta-theme="dark"
          data-nav-active="dark"
          className="parallax-panel panel-services relative z-10 h-auto bg-[#075874] text-white"
        >
          <div className="parallax-inner px-4 py-16 sm:px-6 md:px-12 md:py-20 lg:px-20">
            <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-10 xl:flex-row xl:items-center xl:gap-0">
              <div className="flex w-full shrink-0 items-center justify-center xl:w-auto xl:justify-start">
                <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl xl:text-left xl:whitespace-nowrap xl:text-6xl">
                  Our Services
                </h2>
              </div>

              <div className="hidden flex-1 items-center px-5 xl:flex xl:px-8">
                <div className="h-px flex-1 bg-white/20" />
                <span className="mx-4 text-2xl md:text-3xl">✦</span>
                <div className="h-px flex-1 bg-white/20" />
              </div>

              <div className="flex w-full justify-center xl:w-auto">
                <ServicesCarousel />
              </div>
            </div>
          </div>
        </section>

        <section
          data-cta-theme="light"
          data-nav-active="light"
          id="testimonials"
          className="parallax-panel panel-testimonials relative z-10 h-auto bg-white"
        >
          <div className="parallax-inner px-4 pt-10 pb-6 sm:px-6 sm:pt-12 sm:pb-8 md:px-12 md:pt-16 md:pb-10 lg:px-20 lg:pt-10">
            <div className="relative z-10 mx-auto max-w-8xl">
              <div className="mb-10 flex flex-col gap-6 sm:mb-2 md:flex-row md:items-end md:justify-between md:gap-8">
                <div>
                  <div className="mb-5 flex items-center gap-3" />
                  <div className="inline-flex items-end">
                    <ScrollWipeText
                      className="text-4xl font-bold tracking-tight sm:text-5xl md:text-7xl lg:text-8xl"
                      text="Kind words"
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0}
                      start="top 85%"
                      end="bottom 50%"
                    />
                    <span className="text-4xl font-bold tracking-tight text-[#075874] sm:text-5xl md:text-7xl lg:text-8xl">
                      .
                    </span>
                  </div>
                </div>

                <ScrollWipeText
                  className="max-w-sm text-base leading-relaxed text-[#171717]/60 md:text-lg"
                  text="Real stories from patients who trust us with their smiles — and keep coming back."
                  revealColor="#171717"
                  hiddenColor="#e5e5e5"
                  stagger={0}
                  start="top 88%"
                  end="bottom 55%"
                />
              </div>

              <div className="grid grid-cols-1 gap-px bg-[#171717]/10 md:grid-cols-2 lg:grid-cols-3">
                {REVIEWS.map((t, i) => (
                  <div
                    key={i}
                    className="group relative flex flex-col bg-white p-6 transition-colors duration-300 hover:bg-[#fafafa] sm:p-8 md:p-10"
                  >
                    <ScrollWipeText
                      className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#171717]/30 sm:mb-5"
                      text={`0${i + 1}`}
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0}
                      start="top 92%"
                      end="bottom 75%"
                    />

                    <div className="mb-3 flex gap-1 text-[#075874] sm:mb-4">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <svg
                          key={s}
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M12 2l2.9 6.9L22 9.6l-5.4 4.9 1.7 7.2L12 17.8 5.7 21.7l1.7-7.2L2 9.6l7.1-.7L12 2z" />
                        </svg>
                      ))}
                    </div>

                    <ScrollWipeText
                      className="mb-6 flex-1 text-base leading-relaxed text-[#171717]/85 sm:text-md"
                      text={`"${t.quote}"`}
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0}
                      start="top 90%"
                      end="bottom 90%"
                    />

                    <div className="flex items-center gap-4 border-t border-[#171717]/10 pt-5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#075874] text-sm font-semibold text-white">
                        {t.initials}
                      </div>
                      <div className="min-w-0">
                        <ScrollWipeText
                          className="text-sm font-semibold text-[#171717]"
                          text={t.name}
                          revealColor="#171717"
                          hiddenColor="#dcdcdc"
                          stagger={0}
                          start="top 95%"
                          end="bottom 105%"
                        />
                        <p className="mt-0.5 text-xs text-[#171717]/50">
                          {t.localGuide && (
                            <span className="font-medium text-[#075874]">
                              Local Guide ·{" "}
                            </span>
                          )}
                          {t.reviewCount} review
                          {t.reviewCount === 1 ? "" : "s"}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          data-cta-theme="light"
          className="parallax-panel panel-map relative z-10 h-auto bg-[#f8f9fa]"
        >
          <div className="parallax-inner px-4 py-10 sm:px-6 sm:py-16 md:px-12 md:py-20 lg:px-20">
            <div className="mx-auto flex w-full max-w-[1300px] flex-col items-center justify-center gap-8 lg:flex-row lg:gap-20">
              <div className="order-1 w-full lg:order-2 lg:w-[55%]">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#171717]/10 shadow-xl sm:aspect-[16/10] md:h-[550px] md:aspect-auto lg:h-[650px]">
                  <MapSection />
                </div>
              </div>

              <div className="order-2 flex w-full flex-col justify-center lg:order-1 lg:w-[45%]">
                <ScrollWipeText
                  className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#075874] sm:mb-4"
                  text="Visit Us"
                  revealColor="#075874"
                  hiddenColor="rgba(7,88,116,0.15)"
                  stagger={0}
                  start="top 85%"
                  end="bottom 60%"
                />

                <div className="inline-flex items-end">
                  <ScrollWipeText
                    className="text-4xl font-bold leading-[0.95] tracking-tight text-[#171717] sm:text-5xl md:text-7xl lg:text-[5.5rem]"
                    lines={["Our", "Location"]}
                    revealColor="#171717"
                    hiddenColor="#e5e5e5"
                    stagger={0.15}
                    start="top 85%"
                    end="bottom 50%"
                    text={undefined}
                  />
                  <span className="text-4xl font-bold leading-[0.95] tracking-tight text-[#075874] sm:text-5xl md:text-7xl lg:text-[5.5rem]">
                    .
                  </span>
                </div>

                <ScrollWipeText
                  className="mt-5 max-w-md text-base leading-relaxed text-[#171717]/60 sm:mt-8 md:text-lg"
                  text="Visit our state-of-the-art clinic in the heart of Westlands. We are easily accessible, with ample parking and a welcoming environment designed to put you at ease from the moment you arrive."
                  revealColor="#171717"
                  hiddenColor="#e5e5e5"
                  stagger={0}
                  start="top 88%"
                  end="bottom 65%"
                />

                <div className="mt-6 flex flex-col gap-5 sm:mt-10 sm:gap-6">
                  <div className="flex items-start gap-4 text-[#171717]/80">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-[#171717]/5 text-[#075874]">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                    </div>
                    <div className="pt-1">
                      <ScrollWipeText
                        className="text-sm font-semibold text-[#171717]"
                        text="Clinic Address"
                        revealColor="#171717"
                        hiddenColor="#dcdcdc"
                        stagger={0}
                        start="top 90%"
                        end="bottom 75%"
                      />
                      <ScrollWipeText
                        className="mt-1 text-sm text-[#171717]/60"
                        text="M1 Northern Wing, Kenrail Towers, Mkungu Cl, Nairobi"
                        revealColor="#171717"
                        hiddenColor="#e5e5e5"
                        stagger={0}
                        start="top 90%"
                        end="bottom 70%"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-[#171717]/80">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-[#171717]/5 text-[#075874]">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                    </div>
                    <div className="pt-1">
                      <ScrollWipeText
                        className="text-sm font-semibold text-[#171717]"
                        text="Opening Hours"
                        revealColor="#171717"
                        hiddenColor="#dcdcdc"
                        stagger={0}
                        start="top 90%"
                        end="bottom 75%"
                      />
                      <ScrollWipeText
                        className="mt-1 text-sm text-[#171717]/60"
                        text="Mon–Fri · 9:00 AM – 5:00 PM"
                        revealColor="#171717"
                        hiddenColor="#e5e5e5"
                        stagger={0}
                        start="top 90%"
                        end="bottom 75%"
                      />
                      <ScrollWipeText
                        className="mt-1 text-sm text-[#171717]/60"
                        text="Sat · 9:00 AM – 1:00 PM"
                        revealColor="#171717"
                        hiddenColor="#e5e5e5"
                        stagger={0}
                        start="top 90%"
                        end="bottom 75%"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 sm:mt-10">
                  <a
                    href="https://maps.app.goo.gl/5GXX3SyndBpKVrpVA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 rounded-full border border-gray-200/80 bg-white/70 px-6 py-3 text-sm font-semibold text-[#171717] shadow-[0_4px_20px_rgba(0,0,0,0.06)] backdrop-blur-xl transition-all duration-300 hover:border-[#075874]/30 hover:bg-[#075874]/5 hover:shadow-[0_8px_28px_rgba(7,88,116,0.12)] focus:outline-none focus:ring-2 focus:ring-[#075874] focus:ring-offset-2"
                  >
                    <span>Get Directions</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <footer
        data-cta-theme="light"
        className="relative z-50 w-full bg-white px-4 py-12 text-[#171717] sm:px-6 sm:py-16 md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12 lg:gap-8">
            <div className="md:col-span-5 lg:col-span-6">
              <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-[#075874]/10 text-[#075874]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-6 w-6"
                >
                  <path d="M12 2c-3.31 0-5 1.79-5 5 0 3.5 2.5 6 5 6s5-2.5 5-6c0-3.21-1.69-5-5-5zM7 15c-2.21 0-4 1.79-4 4v1h18v-1c0-2.21-1.79-4-4-4H7z" />
                </svg>
              </div>

              <div className="inline-flex items-end">
                <ScrollWipeText
                  className="text-2xl font-bold tracking-tight text-[#171717]"
                  text="Konfidental"
                  revealColor="#171717"
                  hiddenColor="#e5e5e5"
                  stagger={0}
                  start="top 92%"
                  end="bottom 78%"
                />
                <span className="text-2xl font-bold tracking-tight text-[#075874]">
                  .
                </span>
              </div>

              <ScrollWipeText
                className="mt-3 max-w-xs text-sm leading-relaxed text-[#171717]/60"
                text="We're growing smiles with personalised dental care. Your family dentist in Westlands, Nairobi."
                revealColor="#171717"
                hiddenColor="#e5e5e5"
                stagger={0}
                start="top 92%"
                end="bottom 82%"
              />
            </div>

            <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3 lg:col-span-6">
              <div>
                <ScrollWipeText
                  className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/40"
                  text="Services"
                  revealColor="#171717"
                  hiddenColor="#e5e5e5"
                  stagger={0}
                  start="top 92%"
                  end="bottom 75%"
                />
                <ul className="space-y-3 text-sm text-[#171717]/70">
                  <li>
                    <ScrollWipeText
                      text="General Dentistry"
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0}
                      start="top 92%"
                      end="bottom 72%"
                    />
                  </li>
                  <li>
                    <ScrollWipeText
                      text="Orthodontics"
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0}
                      start="top 92%"
                      end="bottom 72%"
                    />
                  </li>
                  <li>
                    <ScrollWipeText
                      text="Dental Implants"
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0}
                      start="top 92%"
                      end="bottom 72%"
                    />
                  </li>
                  <li>
                    <ScrollWipeText
                      text="Teeth Whitening"
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0}
                      start="top 92%"
                      end="bottom 72%"
                    />
                  </li>
                  <li>
                    <ScrollWipeText
                      text="Dental Hygiene"
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0}
                      start="top 92%"
                      end="bottom 74%"
                    />
                  </li>
                </ul>
              </div>

              <div>
                <ScrollWipeText
                  className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/40"
                  text="Clinic"
                  revealColor="#171717"
                  hiddenColor="#e5e5e5"
                  stagger={0}
                  start="top 92%"
                  end="bottom 75%"
                />
                <ul className="space-y-3 text-sm text-[#171717]/70">
                  <li>
                    <a
                      href="#about"
                      className="transition-colors hover:text-[#075874]"
                    >
                      <ScrollWipeText
                        text="About us"
                        revealColor="#171717"
                        hiddenColor="#e5e5e5"
                        stagger={0}
                        start="top 92%"
                        end="bottom 72%"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="#services"
                      className="transition-colors hover:text-[#075874]"
                    >
                      <ScrollWipeText
                        text="Our Services"
                        revealColor="#171717"
                        hiddenColor="#e5e5e5"
                        stagger={0}
                        start="top 92%"
                        end="bottom 72%"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="#testimonials"
                      className="transition-colors hover:text-[#075874]"
                    >
                      <ScrollWipeText
                        text="Testimonials"
                        revealColor="#171717"
                        hiddenColor="#e5e5e5"
                        stagger={0}
                        start="top 92%"
                        end="bottom 72%"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="#contact"
                      className="transition-colors hover:text-[#075874]"
                    >
                      <ScrollWipeText
                        text="Book Appointment"
                        revealColor="#171717"
                        hiddenColor="#e5e5e5"
                        stagger={0}
                        start="top 92%"
                        end="bottom 73%"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="transition-colors hover:text-[#075874]"
                    >
                      <ScrollWipeText
                        text="Patient FAQ"
                        revealColor="#171717"
                        hiddenColor="#e5e5e5"
                        stagger={0}
                        start="top 92%"
                        end="bottom 72%"
                      />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 md:col-span-1">
                <ScrollWipeText
                  className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]/40"
                  text="Contact"
                  revealColor="#171717"
                  hiddenColor="#e5e5e5"
                  stagger={0}
                  start="top 92%"
                  end="bottom 75%"
                />
                <ul className="space-y-3 text-sm text-[#171717]/70">
                  <li>
                    <ScrollWipeText
                      className="leading-relaxed"
                      lines={[
                        "Kenrail Towers, Northern Wing,",
                        "Westlands, Nairobi",
                      ]}
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0}
                      start="top 92%"
                      end="bottom 74%"
                      text={undefined}
                    />
                  </li>
                  <li>
                    <a
                      href="tel:+254722687947"
                      className="transition-colors hover:text-[#075874]"
                    >
                      <ScrollWipeText
                        text="+254 722 687 947"
                        revealColor="#171717"
                        hiddenColor="#e5e5e5"
                        stagger={0}
                        start="top 92%"
                        end="bottom 72%"
                      />
                    </a>
                    <a
                      href="tel:+254740687947"
                      className="transition-colors hover:text-[#075874]"
                    >
                      <ScrollWipeText
                        text="+254 740 687 947"
                        revealColor="#171717"
                        hiddenColor="#e5e5e5"
                        stagger={0}
                        start="top 92%"
                        end="bottom 72%"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:info@konfidental.co.ke"
                      className="break-all transition-colors hover:text-[#075874]"
                    >
                      <ScrollWipeText
                        text="info@konfidental.co.ke"
                        revealColor="#171717"
                        hiddenColor="#e5e5e5"
                        stagger={0}
                        start="top 92%"
                        end="bottom 77%"
                      />
                    </a>
                  </li>
                  <li className="pt-2">
                    <ScrollWipeText
                      className="text-[#171717]/50"
                      text="Mon – Fri, 9:00 – 5:00"
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0}
                      start="top 92%"
                      end="bottom 82%"
                    />
                    <ScrollWipeText
                      className="text-[#171717]/50"
                      text="Sat, 9:00 – 1:00"
                      revealColor="#171717"
                      hiddenColor="#e5e5e5"
                      stagger={0}
                      start="top 92%"
                      end="bottom 82%"
                    />
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <hr className="my-8 border-[#171717]/10 sm:my-10" />

          <div className="flex flex-col items-center justify-between gap-4 text-xs text-[#171717]/50 md:flex-row">
            <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-6 sm:text-left">
              <p className="text-xs text-[#171717]/50">
                Designed & Maintained by{" "}
                <a
                  href="https://32technologies.coke"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#075874] underline-offset-2 transition-colors hover:underline hover:text-[#054a61]"
                >
                  32 Technologies
                </a>{" "}
                “Teching Care Of You”
              </p>
              <ScrollWipeText
                className="text-xs text-[#171717]/50"
                text={`© ${year || 2024} Konfidental Clinic.`}
                revealColor="#171717"
                hiddenColor="#e5e5e5"
                stagger={0}
                start="top 95%"
                end="bottom 95%"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <a href="#" className="transition-colors hover:text-[#075874]">
                <ScrollWipeText
                  text="Terms of Service"
                  revealColor="#171717"
                  hiddenColor="#e5e5e5"
                  stagger={0}
                  start="top 95%"
                  end="bottom 94%"
                />
              </a>
              <a href="#" className="transition-colors hover:text-[#075874]">
                <ScrollWipeText
                  text="Privacy Policy"
                  revealColor="#171717"
                  hiddenColor="#e5e5e5"
                  stagger={0}
                  start="top 95%"
                  end="bottom 94%"
                />
              </a>
              <a href="#" className="transition-colors hover:text-[#075874]">
                <ScrollWipeText
                  text="Cookies"
                  revealColor="#171717"
                  hiddenColor="#e5e5e5"
                  stagger={0}
                  start="top 95%"
                  end="bottom 94%"
                />
              </a>
            </div>
          </div>
        </div>
      </footer>
      <TeamModal member={activeMember} onClose={() => setActiveMember(null)} />
    </main>
  );
}