"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { SOFT_OPENING_PACKAGES, TREATMENT_CATEGORIES } from "../data/clinicData";

export interface CartItem {
  id: string;
  name: string;
  category: string;
  duration: string;
  priceNum: number;
  priceLabel: string;
}

interface BookingWizardProps {
  preselectedItem: CartItem | null;
  onClearPreselected: () => void;
  onClose?: () => void;
}

function parsePrice(priceStr: string): number {
  const digits = priceStr.replace(/[^\d]/g, "");
  return digits ? parseInt(digits, 10) : 0;
}

const ALL_TREATMENTS: CartItem[] = TREATMENT_CATEGORIES.flatMap((cat) =>
  cat.columns.flatMap((col) =>
    col.items.map((item) => ({
      id: `${cat.id}-${item.name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name: item.name,
      category: cat.label,
      duration: "45 min",
      priceNum: parsePrice(item.price),
      priceLabel: item.price,
    }))
  )
);

const ALL_PACKAGES: CartItem[] = [
  ...SOFT_OPENING_PACKAGES.map((pkg) => ({
    id: `pkg-${pkg.name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name: `${pkg.name} (${pkg.sessions})`,
    category: "Soft Opening Specials",
    duration: pkg.sessions,
    priceNum: parsePrice(pkg.price),
    priceLabel: pkg.price,
  })),
  {
    id: "pkg-pico-face-4-1",
    name: "Pico Brightening Face (4+1 Package)",
    category: "Laser Packages",
    duration: "5 Sessions",
    priceNum: 3996,
    priceLabel: "₱3,996",
  },
  {
    id: "pkg-pico-ua-4-1",
    name: "Pico Underarm (4+1 Package)",
    category: "Laser Packages",
    duration: "5 Sessions",
    priceNum: 3196,
    priceLabel: "₱3,196",
  },
  {
    id: "pkg-glass-skin-5-2",
    name: "Korean Glass Skin (5+2 Program)",
    category: "Skin Renewal Packages",
    duration: "7 Sessions",
    priceNum: 9995,
    priceLabel: "₱9,995",
  },
  {
    id: "pkg-prp-3",
    name: "PRP Skin Renewal (3 Sessions)",
    category: "Skin Renewal Packages",
    duration: "3 Sessions",
    priceNum: 4999,
    priceLabel: "₱4,999",
  },
];

const TIME_SLOTS = [
  { time: "10:00 AM", status: "available" as const },
  { time: "11:00 AM", status: "available" as const },
  { time: "12:00 PM", status: "available" as const },
  { time: "1:00 PM", status: "available" as const },
  { time: "2:00 PM", status: "available" as const },
  { time: "3:00 PM", status: "available" as const },
  { time: "4:00 PM", status: "available" as const },
  { time: "5:00 PM", status: "available" as const },
  { time: "6:00 PM", status: "available" as const },
  { time: "7:00 PM", status: "available" as const },
];

const WEEKDAYS = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];

export default function BookingWizard({
  preselectedItem,
  onClearPreselected,
  onClose,
}: BookingWizardProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [visitMode, setVisitMode] = useState<"treatments" | "packages">(
    "treatments"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All treatments");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [advisoryDismissed, setAdvisoryDismissed] = useState(false);

  // Step 2: Client Details
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [dob, setDob] = useState("");
  const [address, setAddress] = useState("");
  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyPhone, setEmergencyPhone] = useState("");
  const [mainConcern, setMainConcern] = useState("");
  const [goals, setGoals] = useState("");
  const [allergies, setAllergies] = useState("None");
  const [medications, setMedications] = useState("None");
  const [conditions, setConditions] = useState("None");
  const [pregnancyStatus, setPregnancyStatus] = useState("Prefer not to say");
  const [prevReactions, setPrevReactions] = useState("");
  const [recentProcedures, setRecentProcedures] = useState("");
  const [reviewedInfo, setReviewedInfo] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [agreedProceed, setAgreedProceed] = useState(false);

  // Step 3: Date & Time
  const [calendarMonth, setCalendarMonth] = useState<Date>(
    () => new Date(2026, 11, 1)
  );
  const [today, setToday] = useState<Date | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");

  const goToDateTimeStep = () => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    setToday(now);
    setCalendarMonth(new Date(now.getFullYear(), now.getMonth(), 1));
    setStep(3);
  };

  // Step 4: Confirmation
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  // Sync preselected item into cart when triggered from page CTAs
  const activeCart = useMemo(() => {
    if (!preselectedItem) return cart;
    const exists = cart.some((item) => item.id === preselectedItem.id);
    return exists ? cart : [...cart, preselectedItem];
  }, [cart, preselectedItem]);

  const toggleCartItem = (item: CartItem) => {
    if (preselectedItem) {
      onClearPreselected();
    }
    setCart((prev) => {
      const base =
        preselectedItem && !prev.some((p) => p.id === preselectedItem.id)
          ? [...prev, preselectedItem]
          : prev;
      const exists = base.some((i) => i.id === item.id);
      return exists ? base.filter((i) => i.id !== item.id) : [...base, item];
    });
  };

  const removeCartItem = (id: string) => {
    if (preselectedItem?.id === id) {
      onClearPreselected();
    }
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => {
    onClearPreselected();
    setCart([]);
  };

  const totalAmount = activeCart.reduce((sum, item) => sum + item.priceNum, 0);

  const filteredTreatments = ALL_TREATMENTS.filter((item) => {
    const matchesCategory =
      categoryFilter === "All treatments" || item.category === categoryFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const filteredPackages = ALL_PACKAGES.filter((item) => {
    return (
      !searchQuery.trim() ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const step2Valid =
    firstName.trim() !== "" &&
    lastName.trim() !== "" &&
    email.trim() !== "" &&
    phone.trim() !== "" &&
    dob.trim() !== "" &&
    mainConcern.trim() !== "" &&
    allergies.trim() !== "" &&
    medications.trim() !== "" &&
    conditions.trim() !== "" &&
    reviewedInfo &&
    agreedTerms &&
    agreedProceed;

  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startDay = new Date(year, month, 1).getDay();
  const monthLabel = calendarMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const handleConfirmBooking = () => {
    const code = `ARC-${String(Date.now()).slice(-6)}`;
    setConfirmedRef(code);
  };

  const handleReset = () => {
    onClearPreselected();
    setCart([]);
    setStep(1);
    setConfirmedRef(null);
    setSelectedDate("");
    setSelectedTime("");
  };

  return (
    <div className="rounded-3xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm overflow-hidden">
      {/* Top Booking Header */}
      <div className="px-5 sm:px-8 py-5 border-b border-light-outline-variant flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-light-surface">
        <div className="flex items-center gap-4">
          <Image
            src="/images/aracelle logo.png"
            alt="Aracelle Aesthetic & Wellness Center"
            width={140}
            height={48}
            className="h-11 sm:h-12 w-auto object-contain shrink-0"
          />
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-light-on-surface leading-tight">
              Book an Appointment
            </h3>
            <p className="font-body text-xs text-light-on-surface-variant">
              Project 8, Quezon City · By Appointment
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {!advisoryDismissed && (
            <div className="flex items-center justify-between gap-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant px-4 py-2.5 text-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-light-primary/10 text-light-primary flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </span>
                <div>
                  <p className="font-bold text-light-primary">
                    Soft Opening Schedule
                  </p>
                  <p className="text-light-on-surface-variant">
                    Same-day requests? Viber/SMS{" "}
                    <span className="font-bold tabular-nums">0976-523-7371</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAdvisoryDismissed(true)}
                aria-label="Dismiss schedule advisory"
                className="text-light-outline hover:text-light-on-surface px-1"
              >
                ✕
              </button>
            </div>
          )}

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking modal"
              className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors shrink-0"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* 4-Step Progress Bar */}
      <div className="px-4 sm:px-8 py-4 border-b border-light-outline-variant bg-light-surface-container-low/60 overflow-x-auto">
        <div className="flex items-center justify-between min-w-[540px] gap-2">
          {[
            { num: 1, label: "Visit & Treatment" },
            { num: 2, label: "Client Details" },
            { num: 3, label: "Date & Time" },
            { num: 4, label: "Review & Confirm" },
          ].map((s, idx) => {
            const isActive = step === s.num;
            const isDone = step > s.num || confirmedRef !== null;
            return (
              <div key={s.num} className="flex items-center flex-1 last:flex-none gap-2.5">
                <button
                  type="button"
                  disabled={s.num > step && !confirmedRef}
                  onClick={() => {
                    if (!confirmedRef && s.num <= step) setStep(s.num as 1 | 2 | 3 | 4);
                  }}
                  className="flex items-center gap-2.5 text-left disabled:cursor-default"
                >
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors shrink-0 ${
                      isActive || isDone
                        ? "bg-light-primary text-light-on-primary"
                        : "bg-light-surface-container-lowest border border-light-outline-variant text-light-outline"
                    }`}
                  >
                    {isDone && !isActive ? "✓" : s.num}
                  </span>
                  <span
                    className={`font-label text-xs font-bold whitespace-nowrap ${
                      isActive || isDone
                        ? "text-light-primary"
                        : "text-light-on-surface-variant"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
                {idx < 3 && (
                  <div
                    className={`h-px flex-1 mx-2 ${
                      step > s.num ? "bg-light-primary" : "bg-light-outline-variant"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="p-5 sm:p-8">
        {confirmedRef ? (
          /* Confirmation State */
          <div className="max-w-2xl mx-auto py-8 text-center flex flex-col items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-success/10 text-success flex items-center justify-center text-2xl font-bold">
              ✓
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-light-primary">
                Booking Request Confirmed · {confirmedRef}
              </p>
              <h4 className="font-display text-3xl sm:text-4xl font-semibold text-light-on-surface">
                We look forward to welcoming you, {firstName}!
              </h4>
              <p className="font-body text-sm text-light-on-surface-variant max-w-md mx-auto">
                Our Quezon City front desk will message you on{" "}
                <span className="font-bold text-light-on-surface tabular-nums">
                  {phone}
                </span>{" "}
                to finalize your slot on{" "}
                <span className="font-bold text-light-on-surface">
                  {selectedDate} at {selectedTime}
                </span>
                .
              </p>
            </div>

            <div className="w-full rounded-2xl bg-light-surface-container-low border border-light-outline-variant p-5 text-left flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-light-on-surface-variant">
                <span>Selected Services ({activeCart.length})</span>
                <span className="font-mono text-sm text-light-primary">
                  ₱{totalAmount.toLocaleString()}
                </span>
              </div>
              <ul className="divide-y divide-light-outline-variant text-sm">
                {activeCart.map((item) => (
                  <li
                    key={item.id}
                    className="py-2 flex items-center justify-between gap-4"
                  >
                    <span className="font-bold text-light-on-surface">
                      {item.name}
                    </span>
                    <span className="font-mono text-light-primary">
                      {item.priceLabel}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="px-7 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors font-label text-xs font-bold"
            >
              Book Another Appointment
            </button>
          </div>
        ) : step === 1 ? (
          /* STEP 1: VISIT & TREATMENT (NO CONSULTATION OPTION) */
          <div className="flex flex-col gap-6">
            <div>
              <h4 className="font-display text-2xl sm:text-3xl font-semibold text-light-on-surface">
                Choose your visit
              </h4>
              <p className="font-body text-sm text-light-on-surface-variant">
                Select treatments or Glow Plans and add them to your appointment
                cart.
              </p>
            </div>

            {/* 2 Visit Mode Cards (Procedures & Glow Plans — Without Consultation) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => {
                  setVisitMode("treatments");
                  setSearchQuery("");
                }}
                className={`text-left p-5 rounded-2xl border-2 transition-all flex items-start gap-4 ${
                  visitMode === "treatments"
                    ? "border-light-primary bg-light-surface"
                    : "border-light-outline-variant bg-light-surface-container-lowest hover:border-light-outline"
                }`}
              >
                <span
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    visitMode === "treatments"
                      ? "bg-light-primary text-light-on-primary"
                      : "bg-light-surface-container text-light-primary"
                  }`}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
                  </svg>
                </span>
                <div>
                  <p className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-light-primary">
                    Book Procedures
                  </p>
                  <p className="font-title text-base font-bold text-light-on-surface mt-0.5">
                    Aesthetic Treatments
                  </p>
                  <p className="font-body text-xs text-light-on-surface-variant mt-1">
                    Select one or more facials, lasers, contouring, or SPMU
                    sessions.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setVisitMode("packages");
                  setSearchQuery("");
                }}
                className={`text-left p-5 rounded-2xl border-2 transition-all flex items-start gap-4 ${
                  visitMode === "packages"
                    ? "border-light-primary bg-light-surface"
                    : "border-light-outline-variant bg-light-surface-container-lowest hover:border-light-outline"
                }`}
              >
                <span
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    visitMode === "packages"
                      ? "bg-light-primary text-light-on-primary"
                      : "bg-light-surface-container text-light-primary"
                  }`}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 12 20 22 4 22 4 12" />
                    <rect x="2" y="7" width="20" height="5" />
                    <line x1="12" y1="22" x2="12" y2="7" />
                  </svg>
                </span>
                <div>
                  <p className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-light-primary">
                    Book a Package
                  </p>
                  <p className="font-title text-base font-bold text-light-on-surface mt-0.5">
                    Glow Plans (Packages)
                  </p>
                  <p className="font-body text-xs text-light-on-surface-variant mt-1">
                    Browse multi-session clinic packages and save on your care
                    plan.
                  </p>
                </div>
              </button>
            </div>

            {/* Catalog + Appointment Cart Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Catalog */}
              <div className="lg:col-span-8 rounded-2xl border border-light-outline-variant bg-light-surface p-4 sm:p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h5 className="font-title text-base font-bold text-light-on-surface">
                      {visitMode === "treatments"
                        ? "Treatment catalog"
                        : "Glow Plans (Packages)"}
                    </h5>
                    <p className="font-body text-xs text-light-on-surface-variant">
                      {visitMode === "treatments"
                        ? "Add one or more procedures to your appointment."
                        : "Select one or more multi-session packages."}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-light-primary/10 text-light-primary font-label text-xs font-bold shrink-0">
                    {activeCart.length} selected
                  </span>
                </div>

                {/* Search Input */}
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    visitMode === "treatments"
                      ? "Search treatments..."
                      : "Search packages..."
                  }
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 text-sm text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
                />

                {/* Category Filter Pills (for Treatments mode) */}
                {visitMode === "treatments" && (
                  <div className="flex overflow-x-auto gap-2 pb-1">
                    {[
                      "All treatments",
                      ...TREATMENT_CATEGORIES.map((c) => c.label),
                    ].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategoryFilter(cat)}
                        className={`shrink-0 px-3.5 py-1.5 rounded-full font-label text-xs font-bold border transition-colors ${
                          categoryFilter === cat
                            ? "bg-light-primary text-light-on-primary border-light-primary"
                            : "bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                )}

                {/* Items Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pr-1">
                  {(visitMode === "treatments"
                    ? filteredTreatments
                    : filteredPackages
                  ).map((item) => {
                    const inCart = activeCart.some((c) => c.id === item.id);
                    return (
                      <div
                        key={item.id}
                        className={`rounded-xl border p-3.5 flex items-center justify-between gap-3 transition-colors ${
                          inCart
                            ? "border-light-primary bg-light-surface-container-lowest"
                            : "border-light-outline-variant bg-light-surface-container-lowest"
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="font-label text-[10px] font-bold uppercase tracking-wider text-light-outline truncate">
                            {item.category}
                          </p>
                          <p className="font-title text-sm font-bold text-light-on-surface truncate">
                            {item.name}
                          </p>
                          <p className="font-mono text-xs font-medium text-light-primary mt-0.5 tabular-nums">
                            {item.priceLabel} · {item.duration}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleCartItem(item)}
                          className={`shrink-0 px-3.5 py-1.5 rounded-lg font-label text-xs font-bold transition-colors border ${
                            inCart
                              ? "bg-light-primary text-light-on-primary border-light-primary"
                              : "bg-light-surface text-light-primary border-light-outline-variant hover:border-light-primary"
                          }`}
                        >
                          {inCart ? "✓ In cart" : "+ Add"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Appointment Cart */}
              <div className="lg:col-span-4 rounded-2xl border border-light-outline-variant bg-light-surface p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
                  <div>
                    <h5 className="font-title text-base font-bold text-light-on-surface">
                      Your appointment cart
                    </h5>
                    <p className="font-body text-xs text-light-on-surface-variant">
                      {activeCart.length}{" "}
                      {activeCart.length === 1 ? "item" : "items"}
                    </p>
                  </div>
                  {activeCart.length > 0 && (
                    <button
                      type="button"
                      onClick={clearCart}
                      className="font-label text-xs font-bold text-light-primary hover:underline"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {activeCart.length === 0 ? (
                  <div className="py-10 text-center flex flex-col items-center gap-2">
                    <span className="w-12 h-12 rounded-2xl bg-light-surface-container flex items-center justify-center text-light-primary">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                      </svg>
                    </span>
                    <p className="font-title text-sm font-bold text-light-on-surface">
                      Your cart is empty
                    </p>
                    <p className="font-body text-xs text-light-on-surface-variant max-w-[220px]">
                      Browse treatments or Glow Plans and add an item to begin.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-col gap-2.5 max-h-[240px] overflow-y-auto">
                      {activeCart.map((item, idx) => (
                        <div
                          key={item.id}
                          className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-3 flex items-start justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="font-label text-[10px] font-bold uppercase tracking-wider text-light-outline">
                              {idx === 0 ? "First Treatment" : "Added Treatment"}
                            </p>
                            <p className="font-title text-sm font-bold text-light-on-surface truncate">
                              {item.name}
                            </p>
                            <p className="font-body text-xs text-light-on-surface-variant">
                              {item.duration}
                            </p>
                          </div>
                          <div className="flex flex-col items-end gap-1 shrink-0">
                            <span className="font-mono text-xs font-bold text-light-on-surface tabular-nums">
                              {item.priceLabel}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeCartItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-xs text-light-outline hover:text-light-primary"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-light-outline-variant pt-3 flex flex-col gap-2">
                      <div className="flex items-center justify-between text-xs text-light-on-surface-variant">
                        <span>Treatments</span>
                        <span className="font-mono tabular-nums">
                          ₱{totalAmount.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-base font-bold text-light-on-surface">
                        <span>Estimated total</span>
                        <span className="font-mono text-light-primary tabular-nums">
                          ₱{totalAmount.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-full py-3 rounded-xl bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors font-label text-xs font-bold"
                    >
                      Continue →
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ) : step === 2 ? (
          /* STEP 2: CLIENT DETAILS */
          <div className="flex flex-col gap-6">
            <div>
              <h4 className="font-display text-2xl sm:text-3xl font-semibold text-light-on-surface">
                Your Details
              </h4>
              <p className="font-body text-sm text-light-on-surface-variant">
                Tell us a bit about yourself so we can prepare for your visit.
              </p>
            </div>

            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-light-on-surface-variant">
                Your details are used only to prepare and manage your Aracelle
                clinic appointment.
              </span>
              <span className="font-bold text-light-primary">
                * Required fields
              </span>
            </div>

            {/* Contact Information */}
            <div className="rounded-2xl border border-light-outline-variant p-5 sm:p-6 flex flex-col gap-4">
              <h5 className="font-title text-base font-bold text-light-on-surface border-b border-light-outline-variant pb-3">
                Contact information
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold">
                    First Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Maria Clara"
                    className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold">
                    Last Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Santos"
                    className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold">
                    Email Address *
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold">
                    Phone / Viber Number *
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09XX-XXX-XXXX"
                    className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-light-primary"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-bold">
                  Concerns / Notes (optional)
                </span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share anything our aesthetic specialist should know before your visit..."
                  className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-light-primary"
                />
              </label>
            </div>

            {/* Client Profile */}
            <div className="rounded-2xl border border-light-outline-variant p-5 sm:p-6 flex flex-col gap-4">
              <h5 className="font-title text-base font-bold text-light-on-surface border-b border-light-outline-variant pb-3">
                Client profile
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold">
                    Date of birth *
                  </span>
                  <input
                    type="date"
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold">
                    Address (optional)
                  </span>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Quezon City"
                    className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold">
                    Emergency contact (optional)
                  </span>
                  <input
                    type="text"
                    value={emergencyName}
                    onChange={(e) => setEmergencyName(e.target.value)}
                    placeholder="Full name"
                    className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold">
                    Emergency contact number
                  </span>
                  <input
                    type="tel"
                    value={emergencyPhone}
                    onChange={(e) => setEmergencyPhone(e.target.value)}
                    placeholder="09XX-XXX-XXXX"
                    className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-light-primary"
                  />
                </label>
              </div>
            </div>

            {/* Pre-treatment Safety Review */}
            <div className="rounded-2xl border border-light-outline-variant p-5 sm:p-6 flex flex-col gap-4">
              <h5 className="font-title text-base font-bold text-light-on-surface border-b border-light-outline-variant pb-3">
                Pre-treatment safety review
              </h5>
              <div className="grid grid-cols-1 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold">
                    Main concern *
                  </span>
                  <textarea
                    rows={2}
                    required
                    value={mainConcern}
                    onChange={(e) => setMainConcern(e.target.value)}
                    placeholder="e.g., Brightening, pore refinement, body contouring, or brows"
                    className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold">
                    Goals or expected outcome (optional)
                  </span>
                  <textarea
                    rows={2}
                    value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                    placeholder="Describe your desired outcome..."
                    className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-light-primary"
                  />
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold">
                    Allergies *
                  </span>
                  <input
                    type="text"
                    required
                    value={allergies}
                    onChange={(e) => setAllergies(e.target.value)}
                    placeholder="Enter None if none"
                    className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold">
                    Current medications *
                  </span>
                  <input
                    type="text"
                    required
                    value={medications}
                    onChange={(e) => setMedications(e.target.value)}
                    placeholder="Enter None if none"
                    className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-light-primary"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-bold">
                  Relevant medical conditions *
                </span>
                <input
                  type="text"
                  required
                  value={conditions}
                  onChange={(e) => setConditions(e.target.value)}
                  placeholder="Enter None if none"
                  className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-light-primary"
                />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold">
                    Pregnancy / breastfeeding
                  </span>
                  <select
                    value={pregnancyStatus}
                    onChange={(e) => setPregnancyStatus(e.target.value)}
                    className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-light-primary"
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold">
                    Previous treatment reactions
                  </span>
                  <input
                    type="text"
                    value={prevReactions}
                    onChange={(e) => setPrevReactions(e.target.value)}
                    placeholder="Optional"
                    className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-light-primary"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-bold">
                  Recent procedures or treatments
                </span>
                <input
                  type="text"
                  value={recentProcedures}
                  onChange={(e) => setRecentProcedures(e.target.value)}
                  placeholder="Include approximate dates, if any"
                  className="rounded-xl border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm focus:outline-none focus:border-light-primary"
                />
              </label>

              <label className="flex items-start gap-3 rounded-xl bg-success/5 border border-success/30 p-3.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={reviewedInfo}
                  onChange={(e) => setReviewedInfo(e.target.checked)}
                  className="mt-0.5 accent-light-primary"
                />
                <span className="text-xs">
                  <strong className="block text-light-on-surface">
                    I reviewed this information
                  </strong>
                  <span className="text-light-on-surface-variant">
                    These answers are accurate and current for this appointment.
                  </span>
                </span>
              </label>
            </div>

            {/* Booking Acknowledgement */}
            <div className="rounded-2xl border border-light-outline-variant p-5 sm:p-6 flex flex-col gap-3">
              <h5 className="font-title text-base font-bold text-light-on-surface">
                Booking acknowledgement
              </h5>
              <label className="flex items-start gap-3 rounded-xl border border-light-outline-variant p-3.5 cursor-pointer text-xs">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="mt-0.5 accent-light-primary"
                />
                <span>
                  I agree to the{" "}
                  <span className="font-bold text-light-primary">
                    Terms &amp; Conditions
                  </span>{" "}
                  and{" "}
                  <span className="font-bold text-light-primary">
                    Cancellation Policy
                  </span>
                  .
                </span>
              </label>
              <label className="flex items-start gap-3 rounded-xl border border-light-outline-variant p-3.5 cursor-pointer text-xs">
                <input
                  type="checkbox"
                  checked={agreedProceed}
                  onChange={(e) => setAgreedProceed(e.target.checked)}
                  className="mt-0.5 accent-light-primary"
                />
                <span>
                  <strong className="block text-light-on-surface">
                    I agree to proceed with this booking
                  </strong>
                  <span className="text-light-on-surface-variant">
                    I understand that formal treatment consent will be reviewed
                    and signed in person at the clinic before my session.
                  </span>
                </span>
              </label>
            </div>

            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-5 py-2.5 rounded-xl border border-light-outline-variant font-label text-xs font-bold hover:border-light-primary"
              >
                ← Back
              </button>
              <button
                type="button"
                disabled={!step2Valid}
                onClick={goToDateTimeStep}
                className="px-7 py-3 rounded-xl bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-45 disabled:cursor-not-allowed transition-colors font-label text-xs font-bold"
              >
                Next: Date &amp; Time →
              </button>
            </div>
          </div>
        ) : step === 3 ? (
          /* STEP 3: DATE & TIME */
          <div className="flex flex-col gap-6">
            <div>
              <h4 className="font-display text-2xl sm:text-3xl font-semibold text-light-on-surface">
                Select Date &amp; Time
              </h4>
              <p className="font-body text-sm text-light-on-surface-variant">
                Choose your preferred appointment slot at Aracelle Quezon City.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-light-outline-variant p-3.5">
                <p className="font-label text-[10px] font-bold uppercase tracking-wider text-light-outline">
                  Clinic
                </p>
                <p className="font-title text-sm font-bold text-light-on-surface">
                  Aracelle Aesthetic Center
                </p>
              </div>
              <div className="rounded-xl border border-light-outline-variant p-3.5">
                <p className="font-label text-[10px] font-bold uppercase tracking-wider text-light-outline">
                  Slot interval
                </p>
                <p className="font-title text-sm font-bold text-light-on-surface">
                  Every 1 hour
                </p>
              </div>
              <div className="rounded-xl border border-light-outline-variant p-3.5">
                <p className="font-label text-[10px] font-bold uppercase tracking-wider text-light-outline">
                  Location
                </p>
                <p className="font-title text-sm font-bold text-light-on-surface">
                  Project 8, Quezon City
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Calendar */}
              <div className="rounded-2xl border border-light-outline-variant p-5 flex flex-col gap-4">
                <div>
                  <h5 className="font-title text-sm font-bold text-light-on-surface">
                    Choose a date
                  </h5>
                  <p className="font-body text-xs text-light-on-surface-variant">
                    Select an open clinic day
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-light-surface-container-low px-3 py-2">
                  <button
                    type="button"
                    onClick={() =>
                      setCalendarMonth(new Date(year, month - 1, 1))
                    }
                    aria-label="Previous month"
                    className="w-8 h-8 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-xs font-bold"
                  >
                    ‹
                  </button>
                  <span className="font-title text-sm font-bold text-light-on-surface">
                    {monthLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setCalendarMonth(new Date(year, month + 1, 1))
                    }
                    aria-label="Next month"
                    className="w-8 h-8 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-xs font-bold"
                  >
                    ›
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-2 text-center">
                  {WEEKDAYS.map((day) => (
                    <span
                      key={day}
                      className="font-label text-[11px] font-bold text-light-outline py-1"
                    >
                      {day}
                    </span>
                  ))}
                  {Array.from({ length: startDay }).map((_, idx) => (
                    <span key={`empty-${idx}`} />
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, idx) => {
                    const dayNum = idx + 1;
                    const dateObj = new Date(year, month, dayNum);
                    const isPast = today ? dateObj < today : false;
                    const iso = dateObj.toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    });
                    const isSelected = selectedDate === iso;

                    return (
                      <button
                        key={dayNum}
                        type="button"
                        disabled={isPast}
                        onClick={() => setSelectedDate(iso)}
                        className={`h-10 rounded-xl font-body text-xs font-bold border transition-colors ${
                          isSelected
                            ? "border-light-primary bg-light-primary text-light-on-primary"
                            : isPast
                              ? "border-transparent text-light-outline/40 cursor-not-allowed"
                              : "border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary text-light-on-surface"
                        }`}
                      >
                        {dayNum}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots */}
              <div className="rounded-2xl border border-light-outline-variant p-5 flex flex-col gap-4">
                <div>
                  <h5 className="font-title text-sm font-bold text-light-on-surface">
                    Choose a time
                  </h5>
                  <p className="font-body text-xs text-light-on-surface-variant">
                    Clinic hours: 10:00 AM – 8:00 PM
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xs text-light-on-surface-variant bg-light-surface-container-low rounded-xl px-4 py-2">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-success" />
                    Available
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-light-outline" />
                    Selected
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {TIME_SLOTS.map((slot) => {
                    const isSelected = selectedTime === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => setSelectedTime(slot.time)}
                        className={`p-3.5 rounded-xl border text-left transition-colors ${
                          isSelected
                            ? "border-light-primary bg-light-surface-container-low"
                            : "border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary"
                        }`}
                      >
                        <p className="font-title text-sm font-bold text-light-on-surface tabular-nums">
                          {slot.time}
                        </p>
                        <p
                          className={`font-label text-[11px] font-bold ${
                            isSelected ? "text-light-primary" : "text-success"
                          }`}
                        >
                          {isSelected ? "Selected" : "Available"}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-xl border border-light-outline-variant font-label text-xs font-bold hover:border-light-primary"
              >
                ← Back
              </button>
              <button
                type="button"
                disabled={!selectedDate || !selectedTime}
                onClick={() => setStep(4)}
                className="px-7 py-3 rounded-xl bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-45 disabled:cursor-not-allowed transition-colors font-label text-xs font-bold"
              >
                Review Booking →
              </button>
            </div>
          </div>
        ) : (
          /* STEP 4: REVIEW & CONFIRM */
          <div className="flex flex-col gap-6 max-w-3xl mx-auto">
            <div>
              <h4 className="font-display text-2xl sm:text-3xl font-semibold text-light-on-surface">
                Review &amp; Confirm
              </h4>
              <p className="font-body text-sm text-light-on-surface-variant">
                Double-check your appointment details before submitting.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-light-outline-variant p-5 flex flex-col gap-2">
                <p className="font-label text-[10px] font-bold uppercase tracking-wider text-light-primary">
                  Schedule &amp; Location
                </p>
                <p className="font-title text-base font-bold text-light-on-surface">
                  {selectedDate} · {selectedTime}
                </p>
                <p className="font-body text-xs text-light-on-surface-variant">
                  Mezzanine 4-7 Apo Building, General Avenue, Project 8, Quezon
                  City
                </p>
              </div>

              <div className="rounded-2xl border border-light-outline-variant p-5 flex flex-col gap-2">
                <p className="font-label text-[10px] font-bold uppercase tracking-wider text-light-primary">
                  Client Information
                </p>
                <p className="font-title text-base font-bold text-light-on-surface">
                  {firstName} {lastName}
                </p>
                <p className="font-body text-xs text-light-on-surface-variant tabular-nums">
                  {phone} · {email}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-light-outline-variant p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
                <span className="font-title text-sm font-bold text-light-on-surface">
                  Selected Treatments ({activeCart.length})
                </span>
                <span className="font-mono text-base font-bold text-light-primary tabular-nums">
                  Estimated Total: ₱{totalAmount.toLocaleString()}
                </span>
              </div>
              <ul className="divide-y divide-light-outline-variant text-sm">
                {activeCart.map((item) => (
                  <li
                    key={item.id}
                    className="py-2.5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-bold text-light-on-surface">
                        {item.name}
                      </p>
                      <p className="text-xs text-light-on-surface-variant">
                        {item.category}
                      </p>
                    </div>
                    <span className="font-mono font-bold text-light-primary">
                      {item.priceLabel}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-5 py-2.5 rounded-xl border border-light-outline-variant font-label text-xs font-bold hover:border-light-primary"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={handleConfirmBooking}
                className="px-8 py-3.5 rounded-xl bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors font-label text-xs font-bold shadow-sm"
              >
                Confirm Booking →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

