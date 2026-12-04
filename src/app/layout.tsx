import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DotGridBackground } from "@/components/DotGridBackground";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: {
    default: "Adam Hafidz",
    template: "%s | Adam Hafidz",
  },
  icons: {
    icon: "/images/title-logo.png",
    shortcut: "/images/title-logo.png",
    apple: "/images/title-logo.png",
  },
  description:
    "Software Engineer building accessible public digital services with React, Next.js, TypeScript, and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("font-sans", inter.variable)}
    >
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div
            className="pointer-events-none fixed inset-x-0 top-0 z-0 h-lvh"
            aria-hidden="true"
          >
            <DotGridBackground />
          </div>
          <div className="relative z-10 min-h-screen">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
