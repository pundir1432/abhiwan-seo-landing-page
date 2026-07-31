import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import AosInit from "@/components/common/AosInit";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Abhiwan Technology - 3D, VR & Game Development Studio",
    template: "%s | Abhiwan Technology",
  },
  description: "Abhiwan Technology is a premier 3D Virtual Showroom, VR, AR, Web3, and Telegram Game Development studio serving enterprise clients globally.",
  keywords: [
    "Virtual Showroom Development",
    "3D Game Development",
    "VR Studio Noida",
    "Telegram Game Development",
    "Augmented Reality Studio",
    "Abhiwan Technology"
  ],
  alternates: {
    canonical: "https://www.abhiwan.com",
  },
  openGraph: {
    title: "Abhiwan Technology - 3D, VR & Game Development Studio",
    description: "Abhiwan Technology is a premier 3D Virtual Showroom, VR, AR, Web3, and Telegram Game Development studio serving enterprise clients globally.",
    url: "https://www.abhiwan.com",
    siteName: "Abhiwan Technology",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://www.abhiwan.com/images/bannerimg.png",
        width: 1200,
        height: 630,
        alt: "Abhiwan Technology 3D Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhiwan Technology - 3D, VR & Game Development Studio",
    description: "Abhiwan Technology is a premier 3D Virtual Showroom, VR, AR, Web3, and Telegram Game Development studio serving enterprise clients globally.",
    images: ["https://www.abhiwan.com/images/bannerimg.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/images/headerlogo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} h-full antialiased`}
    >
      <body className={`${interTight.className} min-h-full flex flex-col`}>
        <AosInit />
        {children}
      </body>
    </html>
  );
}
