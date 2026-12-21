import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Plug — Database-Agnostic Query Language & Runtime",
  description:
    "Plug is a database-agnostic query language and runtime for Java 17+. Write one chained .plug script and run it against the in-memory mock, PostgreSQL, or MongoDB through adapters.",
  keywords: [
    "Plug",
    "query language",
    "database-agnostic",
    "PostgreSQL",
    "MongoDB",
    "Java",
    "developer tools",
  ],
  icons: {
    icon: "/assets/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Plug",
    title: "Plug — Database-Agnostic Query Language & Runtime",
    description:
      "One chained .plug script, any supported database. Explore the language, adapters, CLI, and the Windows preview release.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Plug — Database-Agnostic Query Language & Runtime",
    description:
      "One chained .plug script, any supported database. Explore the language, adapters, CLI, and the Windows preview release.",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('plug-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = (stored === 'light' || stored === 'dark') ? stored : (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-full flex-col bg-[#F8FAFC] text-[#171717] selection:bg-[#A3E635] selection:text-[#171717] dark:bg-[#171717] dark:text-[#F8FAFC]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
