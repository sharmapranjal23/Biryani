import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DUM & SAFFRON — Hyderabadi Fine Dining & Royal Hearth",
  description:
    "An editorial Indian fine-dining experience honoring slow-sealed dum biryani, twenty-four-hour charcoal lentils, and eleven morning-toasted spices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} dark bg-[#050505] text-[#F5EFE6]`}
    >
      <body className="bg-[#050505] text-[#F5EFE6] antialiased selection:bg-[#D4A359]/30 selection:text-[#F5EFE6]">
        {children}
      </body>
    </html>
  );
}
