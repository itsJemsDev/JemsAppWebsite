import "./globals.css";
import { ThemeProvider } from "../context/ThemeContext";

export const metadata = {
  title: "Jems — Free Android Budget Tracker (₱)",
  description:
    "Jems is a free, offline Android budget tracker. Track every peso you earn and spend, set smart budgets, and reach your savings goals without an internet connection.",
  keywords: [
    "Jems",
    "Android budget tracker",
    "peso expense tracker",
    "free personal finance app",
    "savings goals",
  ],
  openGraph: {
    title: "Jems — Track every peso you earn and spend",
    description:
      "A free, private Android budget tracker that works offline. Log income and expenses, set category limits, and track savings goals without internet.",
    type: "website",
    siteName: "Jems",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jems — Track every peso you earn and spend",
    description:
      "A free, private Android budget tracker that works offline. Log income and expenses, set category limits, and track savings goals without internet.",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('jems-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/jpeg" href="/Jems.jpg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-white text-zinc-950 antialiased selection:bg-emerald-500/20 selection:text-emerald-700 dark:bg-[#09090b] dark:text-zinc-50 dark:selection:text-emerald-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
