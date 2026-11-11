import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import localFont from "next/font/local";
import ChannelIO from "@/components/ChannelIO";
import "./globals.css";

const gmarketSans = localFont({
  src: [
    {
      path: "../public/fonts/GmarketSansLight.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/GmarketSansMedium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/GmarketSansBold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-gmarket-sans",
  display: "swap",
  adjustFontFallback: false,
});


const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
});

const siteName = "레고티켓";
const title =
  process.env.NEXT_PUBLIC_TITLE ?? "소액결제 현금화 | 정보이용료·신용카드 현금화 레고티켓";
const description = process.env.NEXT_PUBLIC_DESCRIPTION ?? "";

export const metadata: Metadata = {
  title,
  description,
  keywords: process.env.NEXT_PUBLIC_KEYWORDS,
  applicationName: siteName,
  authors: [{ name: siteName }],
  creator: siteName,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    title,
    description,
    locale: "ko_KR",
    type: "website",
    siteName,
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    other: {
      "naver-site-verification": process.env.NEXT_PUBLIC_NAVER_VERIFICATION || "",
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteName,
  description,
  telephone: process.env.NEXT_PUBLIC_TEL,
  areaServed: "KR",
  knowsAbout: ["소액결제 현금화", "정보이용료 현금화", "콘텐츠이용료 현금화", "신용카드 현금화"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ko"
      suppressHydrationWarning
      className={`${gmarketSans.variable} ${notoSansKR.variable} h-full antialiased`}
    >
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <ChannelIO />
      </body>
    </html>
  );
}
