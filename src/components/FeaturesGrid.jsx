"use client";

import { useState } from "react";
import {
  BarChart3,
  CalendarDays,
  Handshake,
  LayoutGrid,
  PiggyBank,
  Sparkles,
  Wallet,
} from "lucide-react";
import { Reveal } from "./Reveal";

const WALLETS = [
  { name: "GCash", balance: "₱8,511.00", share: "97%" },
  { name: "Cash", balance: "₱272.00", share: "3%" },
  { name: "Total", balance: "₱8,783.00", share: "100%" },
];

/**
 * Bento-style features grid aligned with the real Jems Android app screens & widget.
 */
export function FeaturesGrid() {
  const [walletIdx, setWalletIdx] = useState(0);
  const activeWallet = WALLETS[walletIdx];

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="border-t border-zinc-200/80 py-24 sm:py-28 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Features
            </p>
            <h2
              id="features-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white"
            >
              Built for how you actually spend in pesos.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              From daily limits, Android home screen widgets, and Jems AI check-ins to GCash &amp; Cash wallets, stashes, and IOUs—everything stays clear and effortless.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-6">
          {/* 1. Jems AI & Daily Budget */}
          <Reveal className="md:col-span-3">
            <article className="group flex h-full flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 sm:p-7 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900/60">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-emerald-400">
                  <Sparkles className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                  Jems AI &amp; daily budget pacing
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Set a daily spending cap and get instant calm updates on how much is left for the rest of your day.
                </p>
              </div>

              <div className="mt-6 space-y-2.5 rounded-2xl border border-zinc-200/80 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/80">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/Jems.jpg"
                      alt="Jems AI"
                      className="h-8 w-8 rounded-lg object-cover"
                    />
                    <div>
                      <p className="text-xs font-semibold text-zinc-950 dark:text-white">
                        You&apos;ve spent ₱119 today
                      </p>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                        ₱31 left in your ₱150 daily budget
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    On Track
                  </span>
                </div>
              </div>
            </article>
          </Reveal>

          {/* 2. GCash & Cash Multi-Wallet */}
          <Reveal delay={50} className="md:col-span-3">
            <article className="group flex h-full flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 sm:p-7 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900/60">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-emerald-400">
                  <Wallet className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                  GCash, Maya &amp; Cash wallets
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Track every account balance, top-up, spend, and wallet-to-wallet transfer in one clean view.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/80">
                <div className="flex gap-1.5">
                  {WALLETS.map((w, idx) => (
                    <button
                      key={w.name}
                      type="button"
                      onClick={() => setWalletIdx(idx)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                        walletIdx === idx
                          ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                          : "border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                      }`}
                    >
                      {w.name}
                    </button>
                  ))}
                </div>
                <div className="text-right">
                  <span className="text-base font-bold tabular-nums text-zinc-950 dark:text-white">
                    {activeWallet.balance}
                  </span>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
                    {activeWallet.share} of portfolio
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          {/* 3. Expense Breakdown */}
          <Reveal delay={80} className="md:col-span-2">
            <article className="group flex h-full flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900/60">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-emerald-400">
                  <BarChart3 className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                  Expense breakdown
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Clear donut and Morn / Noon / Eve charts show when and where you spend.
                </p>
              </div>

              <div className="mt-6 flex h-24 items-end gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/80">
                {[78, 35, 52, 86, 44, 65, 38].map((h, idx) => (
                  <div
                    key={idx}
                    className={`flex-1 rounded-md transition-all ${
                      idx === 3
                        ? "bg-emerald-500"
                        : "bg-zinc-300 dark:bg-zinc-700"
                    }`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </article>
          </Reveal>

          {/* 4. Stashes (Savings Goals) */}
          <Reveal delay={110} className="md:col-span-2">
            <article className="group flex h-full flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900/60">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-emerald-400">
                  <PiggyBank className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                  Stashes &amp; savings goals
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Save toward travel, gadgets, or an emergency fund with dedicated Stashes.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl border border-zinc-200/80 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/80">
                <div>
                  <p className="text-xs font-semibold text-zinc-950 dark:text-white">
                    Canada Goal
                  </p>
                  <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                    Target ₱80,000.00
                  </p>
                </div>
                <svg viewBox="0 0 36 36" className="h-11 w-11 -rotate-90" aria-hidden="true">
                  <circle
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    className="text-zinc-200 dark:text-zinc-800"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3.5"
                    strokeDasharray="94.2"
                    strokeDashoffset="28"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </article>
          </Reveal>

          {/* 5. Debts & IOUs */}
          <Reveal delay={140} className="md:col-span-2">
            <article className="group flex h-full flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900/60">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-emerald-400">
                  <Handshake className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                  Debts &amp; IOUs
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Track money you lent to friends or balances you owe with clear due dates.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50 p-3.5 text-xs dark:border-zinc-800 dark:bg-zinc-900/80">
                <div>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Owed to you</p>
                  <p className="mt-0.5 font-bold text-emerald-600 dark:text-emerald-400">
                    ₱1,500.00
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">You owe</p>
                  <p className="mt-0.5 font-bold text-zinc-950 dark:text-white">
                    ₱0.00
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          {/* 6. Android Home Screen Widget (real screenshot!) */}
          <Reveal delay={160} className="md:col-span-3">
            <article className="group flex h-full flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 sm:p-7 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900/60">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-emerald-400">
                  <LayoutGrid className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                  Android home screen widget
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Check your total balance, monthly income, and expenses right from your home screen with one-tap shortcuts to Add, Wallets, and Stashes.
                </p>
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200/80 bg-[#0d110e] p-2 dark:border-zinc-800">
                <img
                  src="/screens/screen-widget.jpg"
                  alt="Jems Android home screen widget showing ₱8,783.00 total balance and quick actions"
                  className="block h-auto w-full rounded-xl object-contain"
                  loading="lazy"
                />
              </div>
            </article>
          </Reveal>

          {/* 7. Monthly Envelopes & Calendar */}
          <Reveal delay={180} className="md:col-span-3">
            <article className="group flex h-full flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 sm:p-7 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900/60">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-emerald-400">
                  <CalendarDays className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                  Monthly envelopes, bills &amp; calendar
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Plan category caps for Groceries or Coffee &amp; Drinks, schedule fixed bills, and browse your entire month on an interactive calendar.
                </p>
              </div>

              <div className="mt-6 space-y-3 rounded-2xl border border-zinc-200/80 bg-zinc-50 p-4 text-xs dark:border-zinc-800 dark:bg-zinc-900/80">
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      Income
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-rose-400" />
                      Expense
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-amber-400" />
                      Bill Due
                    </span>
                  </div>
                  <span className="font-semibold text-zinc-950 dark:text-white">
                    Daily Streak
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2 dark:bg-zinc-950">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    Daily Spending Limit
                  </span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    ₱150.00
                  </span>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
