import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import SmoothScroll from "@/components/Stuff/SmoothScroll";
import "./globals.css";

const font = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "800"],
  variable: "--font-main",
});

export const metadata: Metadata = {
  title: "Bứt Phá Academy",
  description: "Trung tâm luyện thi Bứt Phá Academy",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={font.variable}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}