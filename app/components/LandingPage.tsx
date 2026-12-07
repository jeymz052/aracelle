"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import {
  BEFORE_AFTER_CASES,
  FAQ_ITEMS,
  QUICK_CATEGORIES,
  SIGNATURE_SERVICES,
  SOFT_OPENING_PACKAGES,
  TESTIMONIALS,
  TREATMENT_CATEGORIES,
} from "../data/clinicData";
import BookingWizard, { CartItem } from "./BookingWizard";
import HeroCarousel from "./HeroCarousel";

function CategoryIcon({ type }: { type: string }) {
  switch (type) {
    case "sparkle":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
        </svg>
      );
    case "laser":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
      );
    case "feather":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
          <line x1="16" y1="8" x2="2" y2="22" />
          <line x1="17.5" y1="15" x2="9" y2="15" />
        </svg>
      );
    case "contour":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 4c1.5 3 1.5 5 0 8s-1.5 5 0 8" />
          <path d="M17 4c-1.5 3-1.5 5 0 8s1.5 5 0 8" />
        </svg>
      );
    case "brow":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 12s3.5-5 10-5 10 5 10 5-3.5 5-10 5-10-5-10-5z" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      );
    case "drop":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      );
    default:
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
  }
}

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState<string>(TREATMENT_CATEGORIES[0].id);
  const [preselectedItem, setPreselectedItem] = useState<CartItem | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("Facials & Black Doll");
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isBookingOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsBookingOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isBookingOpen]);

  const activeCategory =
    TREATMENT_CATEGORIES.find((cat) => cat.id === activeTab) ??
    TREATMENT_CATEGORIES[0];

  const handleBookService = (service: string) => {
    const matchedPkg = SOFT_OPENING_PACKAGES.find(
      (p) => p.bookingValue === service || service.includes(p.name)
    );
    if (matchedPkg) {
      const digits = matchedPkg.price.replace(/[^\d]/g, "");
      setPreselectedItem({
        id: `pkg-${matchedPkg.name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name: `${matchedPkg.name} (${matchedPkg.sessions})`,
        category: "Soft Opening Specials",
        duration: matchedPkg.sessions,
        priceNum: digits ? parseInt(digits, 10) : 0,
        priceLabel: matchedPkg.price,
      });
    }
    setIsBookingOpen(true);
    setMobileMenuOpen(false);
  };

  const handleQuickCategory = (tabId: string) => {
    setActiveTab(tabId);
    const el = document.getElementById("treatments");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmitBooking = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBookingSubmitted(true);
  };

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubmitted(true);
    setNewsletterEmail("");
  };

  const mapsQueryUrl =
    "https://www.google.com/maps/search/?api=1&query=Apo+Building+General+Avenue+Project+8+Quezon+City";
  const mapsEmbedUrl =
    "https://maps.google.com/maps?q=Apo%20Building%20General%20Avenue%20Project%208%20Quezon%20City&t=&z=16&ie=UTF8&iwloc=&output=embed";

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Sticky Top Navigation */}
      <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-md border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-3 sm:gap-6">
          <a
            href="#top"
            className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary rounded py-0.5"
          >
            <Image
              src="/images/aracelle logo.png"
              alt="Aracelle Aesthetic & Wellness Center"
              width={240}
              height={80}
              className="h-12 sm:h-16 md:h-[72px] w-auto object-contain"
              priority
            />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {[
              { href: "#top", label: "HOME" },
              { href: "#about", label: "ABOUT" },
              { href: "#services", label: "SERVICES" },
              { href: "#treatments", label: "PRICELIST" },
              { href: "#results", label: "RESULTS" },
              { href: "#location", label: "LOCATION" },
              { href: "#contact", label: "CONTACT" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-label text-xs font-bold tracking-[0.16em] text-light-on-surface-variant hover:text-light-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <a
              href="tel:09765237371"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-light-outline-variant font-body text-xs font-bold text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors tabular-nums"
            >
              <svg
                className="w-3.5 h-3.5 text-light-primary"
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
              <span>0976-523-7371</span>
            </a>

            <button
              type="button"
              onClick={() => handleBookService("Appointment")}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-6 sm:py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors font-label text-[11px] sm:text-xs font-bold tracking-[0.12em] sm:tracking-[0.14em] uppercase whitespace-nowrap"
            >
              <span>Book Now</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {mobileMenuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-light-outline-variant bg-light-surface px-4 sm:px-6 py-4 flex flex-col gap-2"
          >
            {[
              { href: "#top", label: "Home" },
              { href: "#about", label: "About" },
              { href: "#services", label: "Signature Services" },
              { href: "#treatments", label: "Pricelist & Packages" },
              { href: "#results", label: "Before & After" },
              { href: "#socials", label: "Social Updates" },
              { href: "#location", label: "Location" },
              { href: "#contact", label: "Book Appointment" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-label text-sm font-bold text-light-on-surface-variant hover:text-light-primary py-2 border-b border-light-outline-variant/50 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:09765237371"
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-xs font-bold text-light-primary tabular-nums"
            >
              Call / Viber: 0976-523-7371
            </a>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Carousel */}
        <HeroCarousel onSelectService={handleBookService} />

        {/* Circular Category Strip (Inspired by The Klinique PH) */}
        <section className="bg-light-surface-container-low border-b border-light-outline-variant py-6 sm:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
            {QUICK_CATEGORIES.map((cat) => (
              <button
                key={cat.title}
                type="button"
                onClick={() => handleQuickCategory(cat.tabId)}
                className="group flex flex-col items-center text-center gap-2 p-1.5 sm:p-2 rounded-xl transition-transform hover:-translate-y-0.5"
              >
                <span className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center p-1 sm:p-1.5 group-hover:border-light-primary transition-colors">
                  <span className="w-full h-full rounded-full bg-light-surface-container flex items-center justify-center text-light-primary group-hover:bg-light-primary group-hover:text-light-on-primary transition-colors">
                    <CategoryIcon type={cat.icon} />
                  </span>
                </span>
                <span className="font-label text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em] text-light-on-surface-variant group-hover:text-light-primary leading-tight">
                  {cat.title}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Our Signature Services — "What We Do Best" (Inspired by The Klinique PH) */}
        <section id="services" className="max-w-7xl mx-auto px-6 py-16 lg:py-20 flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-light-primary">
                Our Signature Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-semibold text-light-on-surface">
                What We Do Best
              </h2>
            </div>
            <a
              href="#treatments"
              className="inline-flex items-center gap-1.5 font-label text-xs font-bold uppercase tracking-[0.16em] text-light-primary hover:underline"
            >
              <span>View All Services</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SIGNATURE_SERVICES.map((service) => (
              <article
                key={service.id}
                className="group relative h-[380px] rounded-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container"
              >
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-[76%_20%] transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C17]/85 via-[#1C1C17]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col gap-3 text-white">
                  <div>
                    <h3 className="font-headline text-2xl font-semibold leading-tight">
                      {service.title}
                    </h3>
                    <p className="font-body text-xs text-white/85 mt-0.5">
                      {service.tagline}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleBookService(service.bookingValue)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors font-label text-[11px] font-bold"
                    >
                      <span>Book appointment</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickCategory(service.tabId)}
                      className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/40 text-white hover:bg-white/25 transition-colors font-label text-[11px] font-bold"
                    >
                      <span>View details</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* About / Personalized Clinical Care (Clean Studio Portrait, No Flyer Text) */}
        <section
          id="about"
          className="bg-light-surface-container-low border-y border-light-outline-variant py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container shadow-sm">
                <Image
                  src="/images/hero_background_signature_silk_duo.jpeg"
                  alt="Aracelle Aesthetic & Wellness Center personalized care"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-right"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-light-primary">
                  A Personalized Approach
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] lg:leading-[1.12] font-semibold text-light-on-surface">
                  Where Science Meets Self-Care
                </h2>
              </div>

              <p className="font-body text-base leading-relaxed text-light-on-surface-variant">
                We believe true beauty is unique to you. Every session at Aracelle
                is thoughtfully assessed and tailored to your skin type and
                comfort—delivering natural, refined results that enhance who you
                are.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {[
                  {
                    title: "Safe & Hygienic",
                    desc: "Medical-grade sterilization and single-use consumables for every visit.",
                  },
                  {
                    title: "Expert Artists",
                    desc: "Trained aesthetic specialists for precision laser, brow, and facial care.",
                  },
                  {
                    title: "Premium Products",
                    desc: "Authentic serums, pigments, and FDA-cleared aesthetic devices.",
                  },
                  {
                    title: "Natural & Long Lasting",
                    desc: "Subtle, confidence-building outcomes with minimal to zero downtime.",
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-1.5"
                  >
                    <h3 className="font-title text-base font-bold text-light-on-surface">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-light-on-surface-variant leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Transparent Rates & Packages (Clean Studio Visuals, No Flyer Images) */}
        <section
          id="treatments"
          className="max-w-7xl mx-auto px-6 py-16 lg:py-20 flex flex-col gap-8"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-light-primary">
                Our Treatment Menu
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-light-on-surface">
                Transparent Rates &amp; Packages
              </h2>
            </div>
            <p className="font-body text-sm text-light-on-surface-variant max-w-md md:text-right">
              Compare single-session rates and multi-session value packages
              across every Aracelle specialty.
            </p>
          </div>

          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Treatment categories"
            className="flex overflow-x-auto sm:flex-wrap gap-2.5 pb-1 -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {TREATMENT_CATEGORIES.map((category) => {
              const isSelected = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(category.id)}
                  className={`shrink-0 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-label text-xs sm:text-sm font-bold transition-colors border ${
                    isSelected
                      ? "bg-light-primary text-light-on-primary border-light-primary"
                      : "bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-primary"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Active Category Panel — Full-Width Clean Menu */}
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl bg-light-surface-container-low border border-light-outline-variant px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-2xl font-semibold text-light-on-surface">
                  {activeCategory.cardTitle}
                </h3>
                <p className="font-body text-sm text-light-on-surface-variant">
                  {activeCategory.cardDescription}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleBookService(activeCategory.bookingValue)}
                className="self-start sm:self-auto shrink-0 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors font-label text-xs font-bold"
              >
                <span>{activeCategory.ctaLabel}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeCategory.columns.map((column) => (
                <div
                  key={column.title}
                  className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6"
                >
                  <h4 className="font-headline text-2xl font-semibold text-light-on-surface mb-4">
                    {column.title}
                  </h4>
                  <div className="divide-y divide-light-outline-variant">
                    {column.items.map((item) => (
                      <div
                        key={item.name}
                        className="py-3 flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="font-title text-sm sm:text-base font-bold text-light-on-surface">
                            {item.name}
                          </p>
                          <p className="font-body text-xs text-light-on-surface-variant tabular-nums">
                            {item.detail}
                          </p>
                        </div>
                        <span className="font-mono text-sm sm:text-base font-medium text-light-primary tabular-nums shrink-0">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Soft Opening Packages — Glow Plans */}
        <section
          id="packages"
          className="bg-light-surface-container-low border-y border-light-outline-variant py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-light-primary">
                  Glow Plans · Soft Opening
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-light-on-surface">
                  Plans for Consistent Care
                </h2>
              </div>
              <p className="font-body text-sm text-light-on-surface-variant max-w-md">
                Save more with multi-session packages designed for visible,
                lasting transformation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {SOFT_OPENING_PACKAGES.map((pkg) => (
                <article
                  key={pkg.name}
                  className={`h-full flex flex-col justify-between gap-6 p-6 rounded-2xl bg-light-surface-container-lowest border ${
                    pkg.featured
                      ? "border-light-primary shadow-sm"
                      : "border-light-outline-variant"
                  }`}
                >
                  <div className="flex flex-col gap-4">
                    <header className="flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1">
                        <h3 className="font-headline text-2xl font-semibold text-light-on-surface">
                          {pkg.name}
                        </h3>
                        <p className="font-body text-xs text-light-on-surface-variant">
                          {pkg.sessions}
                        </p>
                      </div>
                      <span className="font-mono text-lg font-medium text-light-primary tabular-nums shrink-0">
                        {pkg.price}
                      </span>
                    </header>
                    <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>

                  <footer className="flex items-center justify-between gap-4 pt-4 border-t border-light-outline-variant">
                    <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
                      {pkg.savings}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleBookService(pkg.bookingValue)}
                      className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors font-label text-xs font-bold"
                    >
                      Reserve Package
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Before & After — Results Board (Inspired by The Klinique PH) */}
        <section id="results" className="max-w-7xl mx-auto px-6 py-16 lg:py-20 flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-light-primary">
                Aesthetic Results
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] leading-tight font-semibold text-light-on-surface">
                See the difference.{" "}
                <span className="italic text-light-primary">
                  Feel the confidence.
                </span>
              </h2>
              <p className="font-body text-sm text-light-on-surface-variant">
                Aesthetic transformations and real client care stories at
                Aracelle.
              </p>
            </div>
            <span className="self-start sm:self-auto px-4 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest font-label text-[11px] font-bold uppercase tracking-[0.16em] text-light-on-surface-variant">
              Results Board
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BEFORE_AFTER_CASES.map((item) => (
              <article
                key={item.caseNumber}
                className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-label text-[11px] font-bold uppercase tracking-[0.16em] text-light-primary">
                      {item.treatment}
                    </span>
                    <span className="px-2.5 py-1 rounded border border-light-outline-variant font-mono text-[11px] text-light-on-surface-variant">
                      {item.caseNumber}
                    </span>
                  </div>
                  <h3 className="font-headline text-2xl font-semibold text-light-on-surface">
                    {item.title}
                  </h3>

                  {/* Before & After Split Comparison Card */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="rounded-xl border border-light-outline-variant bg-light-surface-container p-3.5 flex flex-col justify-between min-h-[126px]">
                      <span className="font-label text-[10px] font-bold uppercase tracking-wider text-light-on-surface-variant">
                        {item.beforeLabel}
                      </span>
                      <p className="font-body text-xs text-light-on-surface-variant leading-snug">
                        {item.beforeNote}
                      </p>
                    </div>
                    <div className="rounded-xl border border-light-primary/40 bg-light-surface p-3.5 flex flex-col justify-between min-h-[126px]">
                      <span className="font-label text-[10px] font-bold uppercase tracking-wider text-light-primary">
                        {item.afterLabel}
                      </span>
                      <p className="font-body text-xs font-bold text-light-on-surface leading-snug">
                        {item.afterNote}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-3">
                  <p className="font-body text-xs text-light-on-surface-variant leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Social Updates — "Latest from Aracelle" (Inspired by The Klinique PH) */}
        <section
          id="socials"
          className="bg-light-surface-container-low border-y border-light-outline-variant py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-light-primary">
                  Social Updates
                </p>
                <h2 className="font-display text-4xl sm:text-5xl leading-[1.06] font-semibold text-light-on-surface">
                  Latest from{" "}
                  <span className="italic text-light-primary">Aracelle</span>
                </h2>
              </div>
              <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                See clinic announcements, soft-opening specials, treatment
                education, and daily skincare tips.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors font-label text-xs font-bold"
                >
                  <span>Facebook</span>
                </a>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors font-label text-xs font-bold"
                >
                  <span>Instagram</span>
                </a>
                <a
                  href="https://www.tiktok.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors font-label text-xs font-bold"
                >
                  <span>TikTok</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Facebook Update Card */}
              <article className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col">
                <div className="px-5 py-3.5 border-b border-light-outline-variant flex items-center justify-between">
                  <span className="font-label text-xs font-bold text-light-on-surface">
                    Latest from Aracelle
                  </span>
                  <span className="font-label text-[11px] font-bold text-light-primary">
                    Facebook
                  </span>
                </div>
                <div className="relative h-52 bg-light-surface-container">
                  <Image
                    src="/images/hero_background_aracelle_signature_silk.jpeg"
                    alt="Aracelle Aesthetic & Wellness Center Soft Opening"
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover object-[76%_20%]"
                  />
                </div>
                <div className="p-5 flex flex-col gap-2">
                  <p className="font-title text-sm font-bold text-light-on-surface">
                    Aracelle Aesthetic &amp; Wellness Center | Soft Opening
                  </p>
                  <p className="font-body text-xs text-light-on-surface-variant leading-relaxed">
                    Visit us at Mezzanine 4-7 Apo Building, General Avenue,
                    Project 8, Quezon City. Enjoy introductory rates on Pico
                    Laser, Exilis Ultra 360, and Hydra Glow Facials.
                  </p>
                  <span className="font-mono text-[11px] text-light-primary pt-1">
                    #aracelleaesthetic #project8qc #glassskin
                  </span>
                </div>
              </article>

              {/* Instagram Update Card */}
              <article className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col">
                <div className="px-5 py-3.5 border-b border-light-outline-variant flex items-center justify-between">
                  <span className="font-label text-xs font-bold text-light-on-surface">
                    @aracelleaesthetic
                  </span>
                  <span className="font-label text-[11px] font-bold text-light-primary">
                    Instagram
                  </span>
                </div>
                <div className="relative h-52 bg-light-surface-container">
                  <Image
                    src="/images/hero_background_signature_silk_girl_3.jpeg"
                    alt="Self-care is essential at Aracelle Aesthetic & Wellness Center"
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover object-[76%_20%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent flex items-end p-4">
                    <p className="font-display italic text-xl text-white leading-tight">
                      Self-care isn’t selfish—it’s essential.
                    </p>
                  </div>
                </div>
                <div className="p-5 flex flex-col gap-2">
                  <p className="font-body text-xs text-light-on-surface-variant leading-relaxed">
                    Glowing skin, renewed confidence, and a calm hour just for
                    you. Book your appointment via Viber or WhatsApp at
                    0976-523-7371.
                  </p>
                  <a
                    href="#contact"
                    className="font-label text-xs font-bold text-light-primary hover:underline pt-1"
                  >
                    Reserve Your Visit →
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Editorial Quote & Patient Reviews */}
        <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 flex flex-col gap-10">
          <div className="text-center max-w-3xl mx-auto flex flex-col gap-2">
            <p className="font-display italic text-3xl sm:text-4xl lg:text-[44px] leading-tight font-semibold text-light-on-surface text-balance">
              “Healthy skin is a quiet form of self-care.”
            </p>
            <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-light-primary">
              Confidence · Wellness · A Brighter You
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {TESTIMONIALS.map((review) => (
              <article
                key={review.author}
                className="h-full flex flex-col justify-between gap-5 p-6 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant"
              >
                <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                  {review.quote}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant">
                  <span className="font-title text-sm font-bold text-light-on-surface">
                    {review.author}
                  </span>
                  <span className="font-label text-xs font-bold text-light-primary tabular-nums">
                    {review.rating} · {review.service}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Visit Aracelle — Location Section (Inspired by The Klinique PH) */}
        <section
          id="location"
          className="bg-light-surface-container-low border-t border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-light-primary">
                Visit Aracelle
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-light-on-surface">
                Aracelle Aesthetic &amp; Wellness Center
              </h2>
              <p className="font-body text-xs sm:text-sm text-light-on-surface-variant">
                Mezzanine 4-7 Apo Building, General Avenue, Project 8, Quezon
                City
              </p>
            </div>

            <a
              href={mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start sm:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors font-label text-xs font-bold"
            >
              <span>Get directions</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="relative w-full h-[380px] sm:h-[420px] border-y border-light-outline-variant bg-light-surface-container">
            <iframe
              title="Aracelle Aesthetic & Wellness Center Location Map"
              src={mapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Floating Clinic Info Card (Desktop) */}
            <div className="hidden sm:flex absolute top-5 left-6 z-10 max-w-xs flex-col gap-2.5 rounded-xl bg-light-surface-container-lowest/95 backdrop-blur-md border border-light-outline-variant p-4 shadow-md">
              <p className="font-title text-sm font-bold text-light-on-surface">
                Aracelle Aesthetic &amp; Wellness Center
              </p>
              <p className="font-body text-xs text-light-on-surface-variant leading-relaxed">
                Mezzanine 4-7 Apo Building, General Avenue, Project 8, Quezon
                City, Metro Manila
              </p>
              <p className="font-label text-xs font-bold text-light-primary tabular-nums">
                5.0 ★ · By Appointment
              </p>
              <a
                href={mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors font-label text-xs font-bold"
              >
                Open in Maps
              </a>
            </div>
          </div>

          {/* Mobile Clinic Info Card */}
          <div className="sm:hidden px-4 py-4">
            <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-2">
              <p className="font-title text-sm font-bold text-light-on-surface">
                Aracelle Aesthetic &amp; Wellness Center
              </p>
              <p className="font-body text-xs text-light-on-surface-variant leading-relaxed">
                Mezzanine 4-7 Apo Building, General Avenue, Project 8, Quezon
                City
              </p>
              <div className="flex items-center justify-between pt-1">
                <span className="font-label text-xs font-bold text-light-primary">
                  5.0 ★ · By Appointment
                </span>
                <a
                  href={mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-light-primary text-light-on-primary font-label text-xs font-bold"
                >
                  Open in Maps
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section
          id="faq"
          className="max-w-4xl mx-auto px-6 py-16 lg:py-20 flex flex-col gap-8"
        >
          <div className="text-center flex flex-col gap-2">
            <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-light-primary">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-light-on-surface">
              Helpful Answers Before Your Visit
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {FAQ_ITEMS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="group rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-6"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                  <span className="font-title text-base font-bold text-light-on-surface">
                    {faq.question}
                  </span>
                  <svg
                    className="w-5 h-5 text-light-primary shrink-0 transition-transform duration-150 group-open:rotate-180"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </summary>
                <div className="pt-4">
                  <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Contact & Inquiry Section */}
        <section
          id="contact"
          className="bg-light-surface-container-low border-t border-light-outline-variant py-14 sm:py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-light-primary">
                  Visit &amp; Book
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-light-on-surface">
                  Let’s Talk About Your Goals
                </h2>
                <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                  Send an inquiry for treatment availability or Soft Opening
                  package reservations, or launch our step-by-step appointment
                  scheduler.
                </p>
              </div>

              <div className="flex flex-col gap-5 p-6 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant">
                <div className="flex items-start gap-4">
                  <svg
                    className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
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
                  <div>
                    <p className="font-title text-base font-bold text-light-on-surface tabular-nums">
                      0976-523-7371
                    </p>
                    <p className="font-body text-xs text-light-on-surface-variant">
                      Text, Viber, or WhatsApp
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <svg
                    className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <div>
                    <p className="font-title text-base font-bold text-light-on-surface">
                      Project 8, Quezon City
                    </p>
                    <p className="font-body text-xs text-light-on-surface-variant">
                      Mezzanine 4-7 Apo Building, General Avenue
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <svg
                    className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <div>
                    <p className="font-title text-base font-bold text-light-on-surface">
                      By Appointment
                    </p>
                    <p className="font-body text-xs text-light-on-surface-variant">
                      Follow us @aracelleaesthetic (FB, IG, TikTok)
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsBookingOpen(true)}
                  className="mt-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-surface border border-light-primary text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors font-label text-xs font-bold"
                >
                  <span>Open Step-by-Step Booking</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 sm:p-8">
              <form
                onSubmit={handleSubmitBooking}
                className="flex flex-col gap-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-bold text-light-on-surface">
                      Full Name
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Maria Clara Santos"
                      className="rounded-lg border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-bold text-light-on-surface">
                      Mobile / Viber Number
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder="09XX-XXX-XXXX"
                      className="rounded-lg border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-bold text-light-on-surface">
                      Interested Treatment
                    </span>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="rounded-lg border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                    >
                      <option value="Facials & Black Doll">
                        Facials &amp; Black Doll
                      </option>
                      <option value="Laser & Hair Removal">
                        Pico, Carbon, Melasma &amp; Diode Laser
                      </option>
                      <option value="Exilis Ultra 360 (3 Sessions - ₱2,499)">
                        Exilis Ultra 360 (3 Sessions - ₱2,499)
                      </option>
                      <option value="Carbon Laser Glow (5 Sessions - ₱6,999)">
                        Carbon Laser Glow (5 Sessions - ₱6,999)
                      </option>
                      <option value="Exilift 3+1 Package">
                        Exilift 3+1 Package
                      </option>
                      <option value="Body Contouring">
                        Body Contouring &amp; Mesolipo
                      </option>
                      <option value="SPMU & Brows">
                        SPMU &amp; Brow Tattoo Removal
                      </option>
                      <option value="PRP & Skin Renewal">
                        PRP, Glass Skin &amp; Warts Removal
                      </option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-bold text-light-on-surface">
                      Preferred Date
                    </span>
                    <input
                      type="date"
                      className="rounded-lg border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold text-light-on-surface">
                    Notes or Questions
                  </span>
                  <textarea
                    rows={3}
                    placeholder="Tell us your skin goals or preferred time of day..."
                    className="rounded-lg border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  {bookingSubmitted && (
                    <p
                      role="status"
                      className="font-body text-xs sm:text-sm font-medium text-success"
                    >
                      Inquiry received! Our Quezon City front desk will reach
                      out via SMS/Viber shortly.
                    </p>
                  )}
                  <button
                    type="submit"
                    className="ml-auto inline-flex items-center justify-center px-7 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors font-label text-sm font-bold"
                  >
                    Send Booking Inquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Appointment Booking Popup Modal */}
      {isBookingOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Book an Appointment"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start sm:items-center justify-center p-2 sm:p-6 overflow-y-auto"
          onClick={() => setIsBookingOpen(false)}
        >
          <div
            className="w-full max-w-5xl my-4 sm:my-0 max-h-[94vh] overflow-y-auto rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <BookingWizard
              preselectedItem={preselectedItem}
              onClearPreselected={() => setPreselectedItem(null)}
              onClose={() => setIsBookingOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Rebuilt Luxury Footer (Inspired by The Klinique PH) */}
      <footer className="bg-light-surface-container border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Larger Brand Logo */}
          <div className="lg:col-span-3 flex flex-col items-start gap-2">
            <a href="#top" className="inline-block">
              <Image
                src="/images/aracelle logo.png"
                alt="Aracelle Aesthetic & Wellness Center"
                width={260}
                height={96}
                className="h-20 sm:h-24 w-auto object-contain"
              />
            </a>
          </div>

          {/* Center: 2-Row Pipe-Separated Navigation */}
          <div className="lg:col-span-5 flex flex-col items-start lg:items-center gap-3 lg:border-x lg:border-light-outline-variant lg:px-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-label font-bold tracking-[0.16em] text-light-on-surface-variant">
              <a href="#top" className="hover:text-light-primary">
                HOME
              </a>
              <span className="text-light-outline-variant">|</span>
              <a href="#about" className="hover:text-light-primary">
                ABOUT
              </a>
              <span className="text-light-outline-variant">|</span>
              <a href="#services" className="hover:text-light-primary">
                SERVICES
              </a>
              <span className="text-light-outline-variant">|</span>
              <a href="#treatments" className="hover:text-light-primary">
                PRICELIST
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-label font-bold tracking-[0.16em] text-light-on-surface-variant">
              <a href="#results" className="hover:text-light-primary">
                RESULTS
              </a>
              <span className="text-light-outline-variant">|</span>
              <a href="#socials" className="hover:text-light-primary">
                SOCIALS
              </a>
              <span className="text-light-outline-variant">|</span>
              <a href="#faq" className="hover:text-light-primary">
                FAQ
              </a>
              <span className="text-light-outline-variant">|</span>
              <a href="#contact" className="hover:text-light-primary">
                CONTACT
              </a>
            </div>
          </div>

          {/* Right: Community Newsletter & Tagline */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-3">
            <p className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-light-on-surface-variant">
              Be Part of Our Community
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="w-full max-w-xs flex items-center rounded-full bg-light-surface-container-lowest border border-light-outline-variant p-1 pl-4"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  setNewsletterSubmitted(false);
                }}
                placeholder="Your email address"
                className="w-full bg-transparent text-xs text-light-on-surface placeholder:text-light-outline focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to Aracelle updates"
                className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors flex items-center justify-center shrink-0"
              >
                →
              </button>
            </form>
            {newsletterSubmitted ? (
              <p className="font-body text-xs text-success">
                Thank you for joining the Aracelle community!
              </p>
            ) : (
              <p className="font-display italic text-2xl text-light-primary">
                Elevate your natural beauty.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Contact Strip */}
        <div className="border-t border-light-outline-variant bg-light-surface-container-low">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-center sm:justify-between gap-x-6 gap-y-2 text-xs text-light-on-surface-variant">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <span className="tabular-nums">0976-523-7371</span>
              <span>Mezzanine 4-7 Apo Bldg, Project 8, Quezon City</span>
              <span>@aracelleaesthetic</span>
            </div>
            <span>© 2026 Aracelle Aesthetic &amp; Wellness Center</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
