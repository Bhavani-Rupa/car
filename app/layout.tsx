import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Car Scroll Animation",
  description: "Smooth scroll-based hero animation using GSAP",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#d9d9d9] overflow-hidden">
        {children}
      </body>
    </html>
  );
}