import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AccountProvider } from "./account/AccountContext";
import Session from "./account/Session";
import Link from "next/link";
import Header from "./Header";
import PrivacyBanner from "./PrivacyBanner";
import { ToastProvider } from "./Toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Simmer",
  description: "Find recipes, review them, and follow the chefs who make them.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AccountProvider>
          <ToastProvider>
          <Session>
            <Header />
            <div className="flex-1">{children}</div>
            <footer className="border-t p-3 text-sm">
              <Link href="/privacy" className="underline">
                Privacy policy
              </Link>
              {" · "}Recipes from{" "}
              <a href="https://www.themealdb.com" target="_blank" rel="noreferrer" className="underline">
                TheMealDB
              </a>
            </footer>
            <PrivacyBanner />
          </Session>
          </ToastProvider>
        </AccountProvider>
      </body>
    </html>
  );
}
