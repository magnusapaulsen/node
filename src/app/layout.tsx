import type { Metadata } from "next";
import { Tektur } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Snow from "@/components/snow";
import NevraleNils from "@components/nils/NevraleNils";

const tektur = Tektur({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-geist-tektur',
  display: 'swap'
});

export const metadata: Metadata = {
  title: "NODE | Linjeforeningen for Kunstig Intelligens",
  description: "NODE er linjeforeningen for Kunstig Intelligens (KI) ved Universitetet i Bergen, (UiB). NODE is the student organization for Artificial Intelligence at the University of Bergen, (UiB)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="no" >
      <body>
        <main>
          <NevraleNils />
          <Snow />
          {children}
        </main>
      </body>
    </html>
  );
}
