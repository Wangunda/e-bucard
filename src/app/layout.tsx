import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import SetupBanner from "@/components/SetupBanner";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import PWARegister from "@/components/PWARegister";
import { SITE_URL } from "@/lib/utils";
import { getDictionary } from "@/lib/i18n/server";
import { rtlLocales } from "@/lib/i18n/config";
import { I18nProvider } from "@/lib/i18n/I18nProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Free, open-source, QR-code-based virtual business cards. Create your digital card, scan others' cards at events, and keep your network forever.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "e-bucard — Free virtual business cards",
  description,
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "e-bucard",
  },
  icons: {
    icon: "/icons/icon.svg",
    apple: "/icons/icon.svg",
  },
  openGraph: {
    title: "e-bucard — Free virtual business cards",
    description,
    siteName: "e-bucard",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "e-bucard — Free virtual business cards",
    description,
  },
  verification: {
    google: "fPOJFEHeOvMXGCzHC9D78_l7ireq-nqIEteyw6jAkN0",
  },
};

export const viewport: Viewport = {
  themeColor: "#2f5dd4",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { locale, dict } = await getDictionary();
  const dir = rtlLocales.includes(locale) ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <I18nProvider locale={locale} dict={dict}>
          <NavBar />
          <SetupBanner />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
          <CookieConsent />
        </I18nProvider>
        <PWARegister />
      </body>
    </html>
  );
}
