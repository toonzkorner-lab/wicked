import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { ToastProvider } from "@/context/ToastContext";
import FloatingLeaves from "@/components/FloatingLeaves";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AgeGate from "@/components/AgeGate";
import InstallPrompt from "@/components/InstallPrompt";
import ChatAssistant from "@/components/ChatAssistant";
import FomoPopup from "@/components/FomoPopup";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const brandFont = Outfit({ subsets: ["latin"], variable: "--font-brand" });

export const metadata: Metadata = {
  metadataBase: new URL('https://wicked-smokes.vercel.app'),
  title: "Wicked Smokes | Premium Glass & Vapes",
  description: "Your premier destination for high-quality glass, vapes, and smoking accessories.",
  keywords: ["smoke shop", "vapes", "glass pipes", "thca flower", "arlington"],
  openGraph: {
    title: "Wicked Smokes | Premium Glass & Vapes",
    description: "Your premier destination for high-quality glass, vapes, and smoking accessories.",
    url: "https://wicked-smokes.vercel.app",
    siteName: "Wicked Smokes",
    images: [
      {
        url: "/logo1.png",
        width: 800,
        height: 600,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wicked Smokes",
    description: "Premium Glass & Vapes",
    images: ["/logo1.png"],
  },
};

import { getAuthSession } from "@/actions/auth";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getAuthSession();

  return (
    <html lang="en">
      <body className={`${inter.variable} ${brandFont.variable}`}>
        <FloatingLeaves />
        <AuthProvider initialUser={session as any}>
          <CartProvider>
            <ToastProvider>
              <Navbar />
              <AgeGate />
              {children}
              <FomoPopup />
              <Footer />
              <ChatAssistant />
              <InstallPrompt />
              <Analytics />
            </ToastProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
