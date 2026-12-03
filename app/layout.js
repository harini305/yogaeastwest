import { Marcellus, Work_Sans } from "next/font/google";
import "./globals.css";

const display = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const body = Work_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "East+West Yoga | The Sacred Heart of Yoga",
  description:
    "Yoga Alliance accredited 200-hour and 300-hour teacher trainings in Bali, Costa Rica and Thailand, led by master teachers from India and the West.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
