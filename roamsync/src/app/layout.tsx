
import type { Metadata } from "next";

import { arima, mulish } from "@/lib/fonts";
import { ThemeProvider } from "@/providers/theme-provider";
import { Toaster } from "@/components/shared/toaster";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "RoamSync — Smart Collaborative Trip Planner",
    template: "%s | RoamSync",
  },
  description:
    "Discover destinations, create personalized itineraries, manage travel budgets, and plan unforgettable trips together with RoamSync.",
  applicationName: "RoamSync",
  keywords: [
    "RoamSync",
    "Trip Planner",
    "Collaborative Trip Planner",
    "Travel Planner",
    "Itinerary Planner",
    "Travel Budget Planner",
    "Smart Travel Planning",
    "Group Travel",
  ],
  robots: {
    index: true,
    follow: true,
  },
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
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          storageKey="roamsync-theme"
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
