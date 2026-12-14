import { Plus_Jakarta_Sans, Outfit, Amiri } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import { Footer, Fab } from "./components/ui";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--sans" });
const display = Outfit({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--display" });
const arabic = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--arabic" });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "Al-Najm Quran Academy | Learn Quran Online", template: "%s | Al-Najm Quran Academy" },
  description: "Live one-on-one online Quran classes with certified male and female tutors: Noorani Qaida, Nazra, Tajweed, Hifz, Arabic and Islamic Studies for kids and adults.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${arabic.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Fab />
      </body>
    </html>
  );
}
