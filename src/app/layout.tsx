import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { ScrollControls } from "@/components/ui/scroll-controls";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anusha HM | AI Developer & Product Architect",
  description: "Portfolio of Anusha HM - Building scalable AI Engines and GTM Platforms. Promoted from Intern to Lead Developer in 12 months.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-[#050505]`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <DottedSurface className="fixed inset-0 z-0 pointer-events-none" />
          <div className="relative z-10">
            <Navbar />
            {children}
            <Footer />
            <ScrollControls />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
