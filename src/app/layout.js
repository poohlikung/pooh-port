import { Inter, Google_Sans } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/providers/MotionProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["thai", "latin"],
  display: "swap",
  adjustFontFallback: false,
});

export const metadata = {
  title: "ภู (Sorawit Wansen) — Portfolio",
  description:
    "เว็บ Portfolio รวมผลงานของ ภู (Sorawit Wansen) นักศึกษาวิทยาการคอมพิวเตอร์ ปี 3 มหาวิทยาลัยขอนแก่น ด้านพัฒนาเว็บ ระบบหลังบ้าน หุ่นยนต์ และผู้ช่วยสอน",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="th"
      className={`${inter.variable} ${googleSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-ink font-sans selection:bg-brand-500/20 selection:text-brand-900">
        <a
          href="#intro"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:border focus:border-brand-600 focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink focus:shadow-lg"
        >
          ข้ามไปยังเนื้อหาหลัก
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
