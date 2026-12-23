import "./globals.css";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { RedesignShell } from "@/components/portfolio-redesign";
import { portfolioRedesign } from "@/lib/portfolio-redesign";
import { ThemeProvider } from "@/components/theme-provider";

const themeInitScript = `
  (function() {
    try {
      var themeStorageKey = 'pk-theme';
      var accentStorageKey = 'pk-accent';
      var storedTheme = window.localStorage.getItem(themeStorageKey);
      var storedAccent = window.localStorage.getItem(accentStorageKey);
      var theme = storedTheme === 'light' || storedTheme === 'dark' ? storedTheme : 'dark';
      var accent = storedAccent === 'sky' || storedAccent === 'emerald' || storedAccent === 'amber' || storedAccent === 'rose' ? storedAccent : 'sky';
      var root = document.documentElement;
      root.classList.remove('light', 'dark');
      root.classList.add(theme);
      root.dataset.theme = theme;
      root.dataset.accent = accent;
    } catch (err) {
      document.documentElement.classList.add('dark');
      document.documentElement.dataset.accent = 'sky';
    }
  })();
`;

const redesignThemeInitScript = `
  try {
    if (window.localStorage.getItem("pk-redesign-theme") === "dark") {
      document.documentElement.dataset.portfolioTheme = "dark";
    }
  } catch {}
`;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Pratyush Kumar | Portfolio",
  description: "MSCS @ Penn State · Backend Systems · Performance Engineering · Distributed Systems",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable}`}
      data-scroll-behavior={portfolioRedesign ? undefined : "smooth"}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-50">
        {portfolioRedesign ? (
          <>
            <script dangerouslySetInnerHTML={{ __html: redesignThemeInitScript }} />
            <RedesignShell>{children}</RedesignShell>
          </>
        ) : (
          <>
            <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
            <ThemeProvider>{children}</ThemeProvider>
          </>
        )}
      </body>
    </html>
  );
}
