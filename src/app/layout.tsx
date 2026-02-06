import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import AccessibilityWrapper from "@/components/AccessibilityWrapper";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://karolinakedzior.pl"),
  title: {
    default: "Fundacja Przygoda i Rozwój",
    template: "%s | Fundacja Przygoda i Rozwój",
  },
  description:
    "Profesjonalne warsztaty i terapia dla dzieci z wyzwaniami rozwojowymi. Trening Umiejętności Społecznych, Terapia Ręki, Integracja Sensoryczna i obozy kajakowe.",
  keywords: [
    "fundacja przygoda i rozwój",
    "karolina kędzior",
    "terapia dzieci",
    "warsztaty tza",
    "trening umiejętności społecznych",
    "integracja sensoryczna",
    "obozy kajakowe",
    "świętokrzyskie",
    "wolica",
  ],
  authors: [{ name: "Karolina Kędzior" }],
  creator: "Fundacja Przygoda i Rozwój",
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "https://karolinakedzior.pl",
    siteName: "Fundacja Przygoda i Rozwój",
    title: "Karolina Kędzior | Akademia Mocy",
    description:
      "Wspieramy rozwój dzieci i młodzieży poprzez przygodę, terapię i sport. Dołącz do naszej Akademii Mocy!",
    images: [
      {
        url: "/hero-image.jpeg",
        width: 1200,
        height: 630,
        alt: "Młodzież podczas spływu kajakowego - Fundacja Przygoda i Rozwój",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karolina Kędzior | Fundacja Przygoda i Rozwój",
    description:
      "Terapia, warsztaty i kajaki. Budujemy siłę i pewność siebie u młodych ludzi.",
    images: ["/hero-image.jpeg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <body
        className={`${montserrat.variable} antialiased bg-background text-foreground font-sans`}
      >
        <SmoothScroll>
          <ScrollProgress />
          <AccessibilityWrapper />
          <div id="content-wrapper">
            <Navbar />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
