import { Reveal } from "./Reveal";
import { ShowcaseInteractive } from "./PhoneMockups";

/**
 * High-contrast dark showcase section pairing real Jems Android screens & widget
 * with interactive screen tabs.
 */
export function ShowcaseSection() {
  return (
    <section
      id="showcase"
      aria-labelledby="showcase-heading"
      className="border-y border-zinc-800/80 bg-[#09090b] py-24 sm:py-32 text-white"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Clarity in real time
            </p>
            <h2
              id="showcase-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              See your whole month in a single glance.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              No clutter, no noisy feeds. Explore Jems&apos; real screens—from wallet breakdowns and home widgets to recurring bills and stashes.
            </p>
          </div>
        </Reveal>

        <div className="mt-14">
          <Reveal delay={80}>
            <ShowcaseInteractive />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
