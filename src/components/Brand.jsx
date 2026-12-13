"use client";

import { Download, Smartphone } from "lucide-react";

/**
 * Rounded-square Jems app icon using public/Jems.jpg.
 */
export function JemsAppIcon({ sizeClass = "h-8 w-8", className = "" }) {
  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden rounded-xl border border-zinc-200/80 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900 ${sizeClass} ${className}`}
    >
      <img
        src="/Jems.jpg"
        alt="Jems app icon"
        className="h-full w-full object-cover"
      />
    </span>
  );
}

/**
 * Jems logo combining the Jems.jpg app icon and wordmark.
 */
export function JemsLogo({ className = "", showWordmark = true, invert = false }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <JemsAppIcon sizeClass="h-7 w-7 rounded-lg" />
      {showWordmark && (
        <span
          className={`text-lg font-bold tracking-tight ${
            invert ? "text-white" : "text-zinc-950 dark:text-white"
          }`}
        >
          Jems
        </span>
      )}
    </span>
  );
}

/**
 * Direct Android APK download pill button + quick explore link.
 */
export function AndroidDownloadButtons({ className = "", darkSurface = false }) {
  const primaryClasses = darkSurface
    ? "bg-white text-zinc-950 hover:bg-zinc-200 focus-visible:outline-white"
    : "bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 focus-visible:outline-zinc-950 dark:focus-visible:outline-white";

  const secondaryClasses = darkSurface
    ? "border border-zinc-700 bg-zinc-900/70 text-white hover:bg-zinc-800 focus-visible:outline-white"
    : "border border-zinc-200 bg-white text-zinc-950 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900 focus-visible:outline-zinc-950 dark:focus-visible:outline-white";

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href="https://github.com/itsJemsDev/JemsAppWebsite/releases/tag/v2.1.1"
        target="_blank"
        rel="noreferrer noopener"
        className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 ${primaryClasses}`}
      >
        <Download className="h-4 w-4" />
        <span>Download Jems v2.1.1</span>
      </a>
      <a
        href="#features"
        className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 ${secondaryClasses}`}
      >
        <Smartphone className="h-4 w-4 text-emerald-500" />
        <span>Android 9+</span>
      </a>
    </div>
  );
}
