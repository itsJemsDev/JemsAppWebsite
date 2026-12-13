import { AndroidDownloadButtons } from "./Brand";
import { Reveal } from "./Reveal";

/**
 * Closing call-to-action banner for Android download.
 */
export function FinalCta() {
  return (
    <section
      id="download"
      aria-labelledby="cta-heading"
      className="pb-24 pt-6 sm:pb-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 px-6 py-16 text-center sm:px-12 sm:py-20 dark:border-zinc-800 dark:bg-zinc-900/50">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-56 w-96 -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl"
            />

            <div className="relative mx-auto max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                Get Jems for Android
              </p>
              <h2
                id="cta-heading"
                className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-white"
              >
                Start tracking with Jems today.
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                100% free on Android. Build calm, confident habits around every peso you earn and save.
              </p>

              <AndroidDownloadButtons className="mt-8 justify-center" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
