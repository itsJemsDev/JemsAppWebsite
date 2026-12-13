import { AndroidDownloadButtons, JemsAppIcon } from "./Brand";
import { HeroPhoneMockups } from "./PhoneMockups";
import { Reveal } from "./Reveal";

/**
 * Expo Go-inspired hero matching the mobile reference screenshot:
 * Rounded-square Jems.jpg icon inline with bold "Jems" + muted gray statement,
 * followed by direct Android APK download buttons and real Peso phone mockups.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-zinc-50/70 pt-10 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 dark:bg-[#09090b]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left column: Expo Go signature app-icon + headline layout */}
          <div className="lg:col-span-6 space-y-7">
            <Reveal>
              <h1
                id="hero-heading"
                className="text-[2rem] leading-[1.2] font-semibold tracking-[-0.03em] text-zinc-600 sm:text-5xl sm:leading-[1.12] lg:text-[3.35rem] dark:text-zinc-400"
              >
                <JemsAppIcon
                  sizeClass="h-10 w-10 sm:h-12 sm:w-12 rounded-xl mr-2.5 -mt-1.5 align-middle"
                />
                <span className="font-bold text-zinc-950 dark:text-white">
                  Jems
                </span>{" "}
                is a free Android Offline budget tracker for every peso you earn and spend
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
                Track income and expenses offline, set smart category limits, and grow your savings goals. Completely free with zero ads.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <AndroidDownloadButtons />
            </Reveal>
          </div>

          {/* Right column: Floating realistic Android phone mockups */}
          <div className="lg:col-span-6">
            <Reveal delay={140}>
              <HeroPhoneMockups />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
