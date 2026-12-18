import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"] });

const description =
  "Software engineer building React and Next.js applications from initial setup to release since 2014, with AI-assisted development at the centre of the workflow. Available for remote B2B contracts.";

export const metadata: Metadata = {
  title: "Dragos Ilie | Software Engineer, Frontend & Full-Stack",
  description,
  openGraph: {
    title: "Dragos Ilie | Software Engineer, Frontend & Full-Stack",
    description,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} antialiased`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
