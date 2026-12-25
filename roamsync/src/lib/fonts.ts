
import { Arima, Mulish } from "next/font/google";

// Brand and display font
export const arima = Arima({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-arima-madurai",
  display: "swap",
});

// Body and interface font
export const mulish = Mulish({
  subsets: ["latin"],
  variable: "--font-mulish",
  display: "swap",
});
