import { JemsLogo } from "./Brand";

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Showcase", href: "#showcase" },
      { label: "Download Jems.apk", href: "/Jems.apk", download: true },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#features" },
      { label: "Changelog", href: "#how-it-works" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "mailto:hello@jemsapp.com" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#faq" },
      { label: "Terms of Service", href: "#faq" },
      { label: "Security", href: "#features" },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "X / Twitter", href: "https://x.com", external: true },
      { label: "GitHub", href: "https://github.com", external: true },
      { label: "Instagram", href: "https://instagram.com", external: true },
    ],
  },
];

/**
 * Minimal multi-column footer matching Expo's clean layout.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200/80 bg-white py-16 dark:border-zinc-800/80 dark:bg-[#09090b]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <JemsLogo />
            <p className="max-w-xs text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Track every peso you earn and spend. Built for Android clarity, privacy, and everyday peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-white">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        download={link.download ? "Jems.apk" : undefined}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noreferrer noopener" : undefined}
                        className="text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-zinc-200/80 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center dark:border-zinc-800/80 dark:text-zinc-400">
          <p>© {year} Jems App. All rights reserved.</p>
          <p>Made with calm precision for everyday money.</p>
        </div>
      </div>
    </footer>
  );
}
