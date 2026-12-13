"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./Reveal";

const FAQS = [
  {
    q: "Is Jems really 100% free?",
    a: "Yes. Every feature—unlimited transactions, custom category budgets, savings vaults, charts, and CSV export—is completely free with zero ads or subscriptions.",
  },
  {
    q: "Which Android devices are supported?",
    a: "Jems runs fast and lightweight on any phone or tablet running Android 9.0 (Pie) or newer.",
  },
  {
    q: "Do I have to link my bank or e-wallet account?",
    a: "No. Jems is designed for quick 2-second manual logging and recurring bills, so you never have to share sensitive banking passwords.",
  },
  {
    q: "Is my financial data private?",
    a: "Yes. Your entries stay privately on your Android device with fingerprint lock protection. We never track you, sell data, or show ads.",
  },
  {
    q: "Does Jems support Philippine Peso (₱) and other currencies?",
    a: "Yes! Philippine Peso (₱) is built right in as a primary currency, alongside 150+ currencies for travel or international income.",
  },
  {
    q: "Does Jems work offline?",
    a: "Yes. You can log expenses anywhere—even without mobile data or Wi-Fi—and export your records to CSV anytime.",
  },
];

/**
 * Accessible keyboard-navigable FAQ accordion.
 */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-24 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                FAQ
              </p>
              <h2
                id="faq-heading"
                className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white"
              >
                Questions, answered simply.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                Still curious about how Jems works on Android or handles privacy? Reach out anytime at{" "}
                <a
                  href="mailto:jmlasterminguito@gmail.com"
                  className="font-medium text-emerald-600 underline-offset-4 hover:underline dark:text-emerald-400"
                >
                  jmlasterminguito@gmail.com
                </a>
                .
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={60}>
              <div className="divide-y divide-zinc-200 rounded-3xl border border-zinc-200 bg-white px-6 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950">
                {FAQS.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  const panelId = `faq-panel-${idx}`;
                  const buttonId = `faq-button-${idx}`;

                  return (
                    <div key={item.q} className="py-5">
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                          className="flex w-full items-center justify-between gap-4 text-left text-base font-semibold text-zinc-950 transition-colors hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400 cursor-pointer"
                        >
                          <span>{item.q}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-emerald-500" : ""
                            }`}
                          />
                        </button>
                      </h3>
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        hidden={!isOpen}
                        className="mt-3 pr-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                      >
                        {item.a}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
