import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
export const metadata: Metadata = {
  title: "Prayas | IIT Kanpur",
  description: "Prayas IIT Kanpur volunteer workspace",
};
export const viewport: Viewport = {
  themeColor: "#4f46e5",
  viewportFit: "cover",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={geist.variable}>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
