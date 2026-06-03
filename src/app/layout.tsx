import type { Metadata } from "next";
import { Source_Sans_3, Open_Sans, PT_Serif } from "next/font/google";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  weight: ["300", "400", "600", "700"],
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  weight: ["300", "400"],
});

const ptSerif = PT_Serif({
  subsets: ["latin"],
  variable: "--font-pt-serif",
  weight: ["400"],
  style: ["italic"],
});

export const metadata: Metadata = {
  title: "MediCenter – Health Medical Clinic",
  description:
    "Responsive medical health clinic website – Chicago's first choice hospital for compassionate care.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sourceSans.variable} ${openSans.variable} ${ptSerif.variable} min-h-screen w-full font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
