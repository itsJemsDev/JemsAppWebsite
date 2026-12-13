"use client";

import { useState } from "react";

/**
 * Realistic Android smartphone bezel wrapping an actual Jems app screenshot
 * edge-to-edge (no duplicate status bar).
 */
export function ScreenshotPhoneFrame({ src, alt, className = "" }) {
  return (
    <div
      className={`relative mx-auto w-[256px] sm:w-[276px] rounded-[38px] border-[6px] border-zinc-900 bg-zinc-950 p-1.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.28)] dark:border-zinc-700 dark:shadow-[0_24px_70px_-15px_rgba(0,0,0,0.8)] ${className}`}
    >
      {/* Android side volume & power buttons */}
      <span
        aria-hidden="true"
        className="absolute -right-[9px] top-24 h-12 w-[3px] rounded-r bg-zinc-700"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[9px] top-40 h-8 w-[3px] rounded-r bg-zinc-700"
      />

      {/* Screen container */}
      <div className="overflow-hidden rounded-[30px] bg-[#0f1310]">
        <img
          src={src}
          alt={alt}
          className="block h-auto w-full select-none object-cover"
          loading="lazy"
        />
      </div>
    </div>
  );
}

/**
 * Dual-phone floating composition for the Hero using the updated Jems Home & Wallet screens.
 */
export function HeroPhoneMockups() {
  return (
    <div className="relative mx-auto flex max-w-[540px] items-center justify-center py-4 lg:py-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-8 bottom-4 rounded-full bg-gradient-to-tr from-emerald-500/20 via-emerald-400/10 to-zinc-300/20 blur-3xl dark:from-emerald-500/20 dark:via-emerald-500/5 dark:to-zinc-800/30"
      />

      {/* Secondary tilted phone (My Wallet: GCash & Cash) visible on sm+ */}
      <div className="hidden sm:block translate-x-6 translate-y-8 rotate-[5deg] scale-[0.88] opacity-95 transition-transform duration-500 hover:rotate-[3deg]">
        <ScreenshotPhoneFrame
          src="/screens/screen-wallet-accounts.jpg"
          alt="Jems My Wallet screen showing GCash and Cash accounts totaling ₱8,783.00"
        />
      </div>

      {/* Primary foreground phone (Home Dashboard + Jems AI) */}
      <div className="relative z-10 sm:-translate-x-8 -rotate-[2deg] transition-transform duration-500 hover:rotate-0">
        <ScreenshotPhoneFrame
          src="/screens/screen-home.jpg"
          alt="Jems Home screen showing Jems AI daily check-in, ₱150 daily budget, and Freelance +₱4,000 GCash activity"
        />
      </div>
    </div>
  );
}

/**
 * Real Android app screenshots for the 3-step "How it works" section.
 */
export function StepPhonePreview({ step }) {
  if (step === 1) {
    return (
      <ScreenshotPhoneFrame
        src="/screens/screen-plan-day.jpg"
        alt="Jems daily entry log showing Freelance +₱4,000.00 in GCash and Jollibee -₱119.00 in Cash"
        className="w-[228px] sm:w-[244px]"
      />
    );
  }

  if (step === 2) {
    return (
      <ScreenshotPhoneFrame
        src="/screens/screen-plan-budgets.jpg"
        alt="Jems Financial Plan showing daily spending limit of ₱150 and monthly envelopes"
        className="w-[228px] sm:w-[244px]"
      />
    );
  }

  return (
    <ScreenshotPhoneFrame
      src="/screens/screen-stashes.jpg"
      alt="Jems Stashes screen showing the Canada ₱80,000.00 savings goal"
      className="w-[228px] sm:w-[244px]"
    />
  );
}

const SHOWCASE_TABS = [
  {
    id: "overview",
    label: "Breakdown",
    isWidget: false,
    src: "/screens/screen-wallet-overview.jpg",
    alt: "Jems Wallet Overview showing ₱8,783.00 balance and ₱1,498.00 expense breakdown chart",
    eyebrow: "Expense Breakdown",
    title: "See every peso by category.",
    description:
      "Track total income, total expenses, and clean category donut charts across Items, Foods, and daily essentials.",
    stats: [
      { label: "Wallet Balance", value: "₱8,783.00" },
      { label: "Total Income", value: "+₱4,365.00", accent: true },
      { label: "Total Expense", value: "₱1,498.00" },
    ],
  },
  {
    id: "widget",
    label: "Home Widget",
    isWidget: true,
    src: "/screens/screen-widget.jpg",
    alt: "Jems Android Home Screen Widget displaying ₱8,783.00 total balance with quick Add, Wallets, and Stashes buttons",
    eyebrow: "Android Home Screen Widget",
    title: "Check your balance without opening the app.",
    description:
      "Pin the Jems widget to your Android home screen to view Total Balance, monthly Income & Expenses, and jump straight to + Add, Wallets, or Stashes.",
    stats: [
      { label: "Total Balance", value: "₱8,783.00" },
      { label: "Month Income", value: "₱4,000.00", accent: true },
      { label: "Quick Actions", value: "Add · Wallets · Stashes" },
    ],
  },
  {
    id: "wallets",
    label: "GCash & Cash",
    isWidget: false,
    src: "/screens/screen-wallet-accounts.jpg",
    alt: "Jems My Wallet showing GCash ₱8,511.00 and Cash ₱272.00 cards",
    eyebrow: "Multi-Wallet Accounts",
    title: "GCash, Cash, and cards in one place.",
    description:
      "See portfolio share, inflow, outflow, and recent activity per wallet—and log top-ups, spends, or transfers in one tap.",
    stats: [
      { label: "GCash Balance", value: "₱8,511.00" },
      { label: "Cash Balance", value: "₱272.00" },
      { label: "Portfolio Split", value: "97% / 3%", accent: true },
    ],
  },
  {
    id: "calendar",
    label: "Calendar",
    isWidget: false,
    src: "/screens/screen-plan-calendar.jpg",
    alt: "Jems Financial Plan monthly calendar with color-coded income, expense, bill, and IOU dots",
    eyebrow: "Financial Calendar",
    title: "Every payday and bill on one grid.",
    description:
      "Spot Income, Expense, Bill Due, and IOU Due dots across the month and tap any date to review its exact entries.",
    stats: [
      { label: "Month Income", value: "+₱4,000", accent: true },
      { label: "Month Spent", value: "-₱119" },
      { label: "Due Bills", value: "₱0" },
    ],
  },
  {
    id: "bills",
    label: "Bills",
    isWidget: false,
    src: "/screens/screen-plan-bills.jpg",
    alt: "Jems Recurring Schedule screen for tracking fixed monthly bills",
    eyebrow: "Recurring Bills",
    title: "Never miss a fixed due date.",
    description:
      "Keep Internet, Rent, Electricity, and subscriptions organized in one recurring schedule.",
    stats: [
      { label: "Fixed Bills", value: "Auto-scheduled" },
      { label: "Reminders", value: "Before due date", accent: true },
      { label: "Plan Tab", value: "Bills & Calendar" },
    ],
  },
  {
    id: "ious",
    label: "IOUs",
    isWidget: false,
    src: "/screens/screen-ious.jpg",
    alt: "Jems Debts and IOUs screen tracking owed to you and balances you owe",
    eyebrow: "Debts & IOUs",
    title: "Keep track of money lent or owed.",
    description:
      "Log friendly IOUs with due dates and payment history so nothing slips through the cracks.",
    stats: [
      { label: "Owed to You", value: "Tracked live", accent: true },
      { label: "You Owe", value: "Clear balance" },
      { label: "Status", value: "All settled up" },
    ],
  },
  {
    id: "stashes",
    label: "Stashes",
    isWidget: false,
    src: "/screens/screen-stashes.jpg",
    alt: "Jems Savings Goals Stashes screen showing Canada ₱80,000.00 goal",
    eyebrow: "Savings Stashes",
    title: "Build toward travel, gadgets, or safety nets.",
    description:
      "Create dedicated Stashes like your ₱80,000.00 Canada goal, add contributions anytime, and track progress with full history.",
    stats: [
      { label: "Active Stash", value: "Canada" },
      { label: "Goal Target", value: "₱80,000.00", accent: true },
      { label: "Actions", value: "+ Add & History" },
    ],
  },
];

/**
 * Interactive dark-surface showcase pairing real Jems Android screenshots & Home Widget
 * with tab controls so visitors can explore every screen of the app.
 */
export function ShowcaseInteractive() {
  const [activeId, setActiveId] = useState("overview");
  const current = SHOWCASE_TABS.find((t) => t.id === activeId) || SHOWCASE_TABS[0];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Large real Jems Android screenshot or Home Screen Widget */}
      <div className="relative flex justify-center lg:col-span-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 rounded-full bg-emerald-500/20 blur-3xl"
        />
        {current.isWidget ? (
          <div className="w-full max-w-[380px] overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-3 shadow-2xl">
            <img
              src={current.src}
              alt={current.alt}
              className="block h-auto w-full rounded-2xl object-contain"
            />
          </div>
        ) : (
          <ScreenshotPhoneFrame
            src={current.src}
            alt={current.alt}
            className="w-[272px] sm:w-[292px]"
          />
        )}
      </div>

      {/* Interactive screen switcher & insights panel */}
      <div className="lg:col-span-7">
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-wrap gap-2 border-b border-zinc-800 pb-5">
            {SHOWCASE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  activeId === tab.id
                    ? "bg-white text-zinc-950"
                    : "border border-zinc-800 bg-zinc-950/60 text-zinc-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              {current.eyebrow}
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {current.title}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
              {current.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {current.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4"
              >
                <p className="text-xs text-zinc-400">{stat.label}</p>
                <p
                  className={`mt-1 text-base font-bold ${
                    stat.accent ? "text-emerald-400" : "text-white"
                  }`}
                >
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-950/50 px-4 py-3 text-xs text-zinc-400">
            <span>Tap any tab above to inspect real screens from the Jems Android app.</span>
            <span className="shrink-0 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-semibold text-emerald-400">
              Live UI
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
