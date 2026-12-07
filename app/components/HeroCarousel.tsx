"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HERO_SLIDES } from "../data/clinicData";

interface HeroCarouselProps {
  onSelectService: (service: string) => void;
}

export default function HeroCarousel({ onSelectService }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label="Featured clinic highlights"
      className="relative w-full overflow-hidden border-b border-light-outline-variant bg-light-surface"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative min-h-[520px] sm:min-h-[600px] lg:min-h-[670px] flex items-center">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            aria-hidden={index !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              index === activeIndex ? "opacity-100 z-0" : "opacity-0 -z-10"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-[78%_top] sm:object-right"
            />
            {/* Mobile-only soft scrim for legibility; desktop keeps pure silk background */}
            <div className="absolute inset-0 bg-[#FDF9F1]/75 lg:hidden" />
          </div>
        ))}

        {/* Foreground Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-14 lg:py-20">
          <div className="max-w-xl flex flex-col gap-4 sm:gap-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-light-primary" aria-hidden="true" />
              <p className="font-label text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-light-primary">
                {currentSlide.eyebrow}
              </p>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] leading-[1.08] font-semibold tracking-tight text-light-on-surface text-balance">
              {currentSlide.headlineLead}{" "}
              <span className="italic text-light-primary">
                {currentSlide.headlineAccent}
              </span>
            </h1>

            <p className="font-body text-sm sm:text-lg leading-relaxed text-light-on-surface-variant max-w-prose">
              {currentSlide.subcopy}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
              <button
                type="button"
                onClick={() => onSelectService("Appointment")}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 font-label text-sm font-bold tracking-wide shadow-sm"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>Book an Appointment</span>
              </button>

              <a
                href="#treatments"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-surface-container-lowest/90 backdrop-blur-sm border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-150 font-label text-sm font-bold tracking-wide"
              >
                <span>Explore Price List</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs sm:text-sm text-light-on-surface-variant">
              <span className="inline-flex items-center gap-1.5">
                <svg
                  className="w-4 h-4 text-light-primary shrink-0"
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
                Mezzanine 4-7 Apo Bldg, Project 8, QC
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg
                  className="w-4 h-4 text-light-primary shrink-0"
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
                By Appointment · Viber &amp; WhatsApp Ready
              </span>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous hero slide"
                  className="w-9 h-9 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next hero slide"
                  className="w-9 h-9 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>

              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Hero slides"
              >
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Slide ${idx + 1}: ${slide.headlineLead} ${slide.headlineAccent}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? "w-8 bg-light-primary"
                        : "w-2 bg-light-outline-variant hover:bg-light-outline"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Mobile Soft Opening Offer Card */}
            <div className="md:hidden mt-2 flex items-center justify-between gap-3 rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant px-4 py-3 shadow-sm">
              <div className="min-w-0">
                <p className="font-title text-xs font-bold text-light-on-surface truncate">
                  {currentSlide.badgeTitle}
                </p>
                <p className="font-body text-[11px] text-light-on-surface-variant truncate">
                  {currentSlide.badgeSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectService(currentSlide.badgeService)}
                className="shrink-0 font-label text-xs font-bold text-light-primary hover:underline"
              >
                View →
              </button>
            </div>
          </div>
        </div>

        {/* Floating Soft Opening Offer Card */}
        <div className="hidden md:flex absolute bottom-6 right-6 z-10 max-w-md items-center justify-between gap-5 rounded-2xl bg-light-surface-container-lowest/95 backdrop-blur-md border border-light-outline-variant px-5 py-4 shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-light-surface-container flex items-center justify-center text-light-primary shrink-0">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3l1.9 5.8h6.1l-4.9 3.6 1.9 5.8L12 14.6l-4.9 3.6 1.9-5.8L4 8.8h6.1z" />
              </svg>
            </div>
            <div>
              <p className="font-title text-sm font-bold text-light-on-surface">
                {currentSlide.badgeTitle}
              </p>
              <p className="font-body text-xs text-light-on-surface-variant">
                {currentSlide.badgeSubtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSelectService(currentSlide.badgeService)}
            className="shrink-0 font-label text-xs font-bold text-light-primary hover:underline whitespace-nowrap"
          >
            View Offer →
          </button>
        </div>
      </div>
    </section>
  );
}
