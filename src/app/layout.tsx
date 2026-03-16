import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import { Lato } from "next/font/google";
import "./globals.css";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";

const halant = Halant({
  variable: "--font-halant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
});

export const metadata: Metadata = {
  title: "Digital Agency | Marketing, Web Design & SEO Services | Root Access Media",
  description: "Root Access Media is your digital growth partner. We offer strategic marketing, stunning web design, and proven SEO services to accelerate your business online.",
  keywords: "digital agency, digital marketing, web design, SEO services, marketing agency, growth strategy",
  metadataBase: new URL("https://rootaccessmedia.com"),
  alternates: {
    canonical: "https://rootaccessmedia.com"
  },
  openGraph: {
    title: "Root Access Media - Digital Growth Simplified",
    description: "Strategic marketing, web design, and SEO services to unlock your business's full online potential.",
    url: "https://rootaccessmedia.com",
    siteName: "Root Access Media",
    type: "website",
    images: [
      {
        url: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B1oaUunv22rts8BXVe7TKW7Zmq/a-modern-digital-agency-dashboard-interf-1773666619246-c8e9270a.png",
        alt: "Root Access Media - Digital Agency Services"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Root Access Media - Digital Growth Agency",
    description: "We combine strategic marketing, stunning web design, and SEO mastery to deliver results.",
    images: ["https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B1oaUunv22rts8BXVe7TKW7Zmq/a-modern-digital-agency-dashboard-interf-1773666619246-c8e9270a.png"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body
          className={`${halant.variable} ${inter.variable} ${lato.variable} antialiased`}
        >
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
          }}
        />
        </body>
      </ServiceWrapper>
    </html>
  );
}