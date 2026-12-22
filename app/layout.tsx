import type { Metadata, Viewport } from "next";
import { Caveat, JetBrains_Mono, Nunito, Young_Serif } from "next/font/google";
import "./globals.css";

const youngSerif = Young_Serif({
  variable: "--font-young-serif",
  subsets: ["latin"],
  weight: "400",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hi Eileen, Happy Birthdayyy! 🦋",
  description:
    "Tutorial merakit flapping butterfly hair clip: Raspberry Pi Pico RP2040-Zero, servo SG90, dan sedikit sihir ungu.",
};

export const viewport: Viewport = {
  themeColor: "#683d91",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${youngSerif.variable} ${nunito.variable} ${caveat.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
