
import type { Metadata } from "next";

import { arima, mulish } from "@/lib/fonts";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "RoamSync — Smart Collaborative Trip Planner",
    template: "%s | RoamSync",
  },
  description:
    "Discover destinations, create personalized itineraries, manage travel budgets, and plan unforgettable trips together.",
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
      className={`${arima.variable} ${mulish.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
