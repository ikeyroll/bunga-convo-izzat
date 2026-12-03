import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito, Caveat, Kalam } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const kalam = Kalam({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-kalam",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Congratulations - Izzat",
  description:
    "Graduation Gift for Khairol Izzat Firdaus Bin Khairol Hisam",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Diploma Gift",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#A5BBD4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${nunito.variable} ${caveat.variable} ${kalam.variable} h-full antialiased`}
    >
      <body className="h-full w-full overflow-hidden bg-[#A5BBD4] text-[#303A48] select-none">
        {children}
      </body>
    </html>
  );
}
