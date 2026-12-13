import { Reveal } from "./Reveal";
import { StepPhonePreview } from "./PhoneMockups";

const STEPS = [
  {
    number: "01",
    title: "Log daily spends & income",
    description:
      "Tap the + button to record a Freelance payout in GCash or a Jollibee meal in Cash in seconds—keeping your daily streak alive.",
    step: 1,
  },
  {
    number: "02",
    title: "Set daily limits & envelopes",
    description:
      "Choose a daily spending limit like ₱150 and set monthly category envelopes for Groceries, Coffee & Drinks, and more.",
    step: 2,
  },
  {
    number: "03",
    title: "Grow your Stashes",
    description:
      "Create dedicated Stashes like your Canada goal, add contributions anytime, and watch your saved pesos grow steadily.",
    step: 3,
  },
];

/**
 * 3-step "How it works" workflow pairing numbered cards with real Jems Android screenshots.
 */
export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="border-t border-zinc-200/80 bg-zinc-50/40 py-24 sm:py-28 dark:border-zinc-800/80 dark:bg-zinc-900/15"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              How it works
            </p>
            <h2
              id="how-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white"
            >
              Three quiet steps to financial calm.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Start in under a minute on Android—no bank login required.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {STEPS.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 70}>
              <article className="flex h-full flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 sm:p-7 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900/60">
                <div>
                  <span className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-bold tracking-wide text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-emerald-400">
                    Step {item.number}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 flex justify-center">
                  <StepPhonePreview step={item.step} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
