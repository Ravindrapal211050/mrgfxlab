import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import GalaxyBackground from "./components/GalaxyBackground";
import CustomCursor from "./components/CustomCursor";
import PageLoader from "./components/PageLoader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MrGFXLab - Your Trusted Partner for Digital Marketing Solutions",
  description: "MrGFXLab is a futuristic AI-powered digital agency specializing in web development, software solutions, video editing, graphic design, branding, SEO, automation, and performance marketing — crafting immersive digital experiences that help modern brands grow faster.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
          <PageLoader />
          <GalaxyBackground />
          <CustomCursor />
          {children}
        </body>
    </html>
  );
}
