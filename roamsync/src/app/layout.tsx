
import type { Metadata } from "next";

import { arima, mulish } from "@/lib/fonts";
import { ThemeProvider } from "@/providers/theme-provider";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "RoamSync — Smart Collaborative Trip Planner",
    template: "%s | RoamSync",
  },
  description:
    "Discover destinations, create personalized itineraries, manage travel budgets, and plan unforgettable trips together with RoamSync.",
  applicationName: "RoamSync",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${arima.variable} ${mulish.variable}`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          storageKey="roamsync-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
