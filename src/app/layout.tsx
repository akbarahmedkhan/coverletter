import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "CoverLetterGen | Generate Viral Cover Letters in Seconds",
  description: "AI-powered career coach to help you land your dream job with compelling, unique cover letters.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className="dark">
        <body className={`${outfit.variable} ${inter.variable} font-sans antialiased bg-[#020617] text-white`}>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
