import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/ui/MotionPrimitives";
import { IntroTransitionProvider } from "@/components/ui/IntroScreenTransition";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: {
    default: "GKPB MDC Jakarta | Keluarga Masa Depan Cerah",
    template: "%s | GKPB MDC Jakarta",
  },
  description:
    "Selamat datang di Keluarga Masa Depan Cerah (GKPB Fajar Kemuliaan) Jakarta. Bertumbuh bersama dalam kasih Kristus di Satelit Wisma 76 Slipi, Bekasi Timur, dan BSD Serpong.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${lora.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-[#0A0A0A]">
        <SmoothScrollProvider>
          <MotionProvider>
            <IntroTransitionProvider>
              <a
                href="#konten-utama"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0A0A0A] focus:outline-2 focus:outline-[#0A0A0A]"
              >
                Langsung ke konten utama
              </a>
              <Navbar />
              <main id="konten-utama" className="flex-1">
                {children}
              </main>
              <Footer />
            </IntroTransitionProvider>
          </MotionProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
