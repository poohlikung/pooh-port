import {
  Exo_2,
  Orbitron,
  IBM_Plex_Sans_Thai,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/providers/MotionProvider";

const exo2 = Exo_2({
  variable: "--font-exo2",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["500", "700", "800", "900"],
  display: "swap",
});

const ibmPlexThai = IBM_Plex_Sans_Thai({
  variable: "--font-thai",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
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
      className={`${exo2.variable} ${orbitron.variable} ${ibmPlexThai.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-neutral-950 font-sans selection:bg-maroon-800/15 selection:text-maroon-900">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
