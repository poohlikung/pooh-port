import { GALLERY_ITEMS, TA_PHOTOS } from "./gallery";

export const EXPERIENCES = [
  {
    id: "cybersecurity-clinic",
    year: "2026",
    badge: "หัวหน้าทีม",
    title: "Cybersecurity Clinic — มหาวิทยาลัยขอนแก่น",
    role: "หัวหน้าทีม (Team Leader) • ผ่านเข้าสู่รอบ Pre-Pitching",
    description:
      "เข้าร่วมโครงการอบรมและแข่งขันนำเสนอแนวทางแก้ปัญหาด้านความปลอดภัยไซเบอร์ เรียนรู้ปัญหาจริงจากผู้เชี่ยวชาญ ได้รับเลือกให้เป็นหัวหน้าทีมและพาทีมผ่านเข้าสู่รอบ Pre-Pitching บนเวที",
    tags: ["Leadership", "Cybersecurity", "Pitching", "Teamwork"],
    photos: GALLERY_ITEMS,
  },
  {
    id: "ta-abcd",
    year: "2026",
    badge: "ผู้ช่วยสอน",
    title: "ผู้ช่วยสอน (TA) — รายวิชา ABCD for All Professions",
    role: "Teaching Assistant • ดูแลการเรียนและช่วยเตรียมการสอน",
    description:
      "ช่วยอธิบายเนื้อหาบทเรียนที่ซับซ้อนให้เข้าใจง่ายขึ้น ให้คำแนะนำด้านการเรียนแก่นักศึกษา ดูแลคลาสออนไลน์ (Zoom Co-host กว่า 100 คน), จัดกิจกรรม Kahoot และจัดการ Google Classroom หลายเซกชันร่วมกับอาจารย์ผู้สอน",
    tags: ["Teaching Assistant", "Google Classroom", "Zoom Co-host", "Communication"],
    photos: TA_PHOTOS,
  },
  {
    id: "tiktok-creator",
    year: "2026",
    badge: "ครีเอเตอร์",
    title: "ครีเอเตอร์สายเทคโนโลยี — TikTok PoohSamurai (@otyyyh)",
    role: "เล่าเรื่องเทคโนโลยีและชีวิตเด็กคอมแบบสนุกและเข้าใจง่าย",
    description:
      "ผลิตคอนเทนต์สั้นเกี่ยวกับเทคโนโลยี การเขียนโปรแกรม และชีวิตนักศึกษาคอมพิวเตอร์ โดยผสมผสานอารมณ์ขันกับภาษาที่เข้าใจง่าย มีผู้ติดตามและยอดเข้าชมคลิปสูงสุดกว่า 61K วิว",
    tags: ["Tech Education", "Storytelling", "Content Creation", "11.8K+ Likes"],
    link: "https://www.tiktok.com/@otyyyh",
    tiktokShowcase: {
      profile: {
        id: "tiktok-profile",
        src: "/images/tiktok-profile.jpg",
        tag: "หน้าโปรไฟล์ช่อง",
        title: "ช่อง TikTok: PoohSamurai (@otyyyh)",
        caption:
          "หน้าโปรไฟล์ช่อง TikTok PoohSamurai (@otyyyh) • 407 ผู้ติดตาม • 11.8K ถูกใจ คอนเทนต์สายเทคและเรื่องราวเด็กคอม มข.",
        stats: "407 ผู้ติดตาม • 11.8K ถูกใจ",
      },
      clips: [
        {
          id: "tiktok-clip-1",
          title: "Lookmax สำหรับเด็กคอม ep.2",
          views: "61K",
          likes: "6.4K",
          url: "https://vt.tiktok.com/ZSGvJB9Gb/",
          thumbnail: "/images/tiktok-clip-1.jpg",
        },
        {
          id: "tiktok-clip-2",
          title: "Green flag เด็กคอม",
          views: "15.5K",
          likes: "1K",
          url: "https://vt.tiktok.com/ZSGv1EDGY/",
          thumbnail: "/images/tiktok-clip-2.jpg",
        },
        {
          id: "tiktok-clip-3",
          title: "Lookmax สำหรับเด็กคอม",
          views: "38K",
          likes: "3.8K",
          url: "https://vt.tiktok.com/ZSGvJRPh6/",
          thumbnail: "/images/tiktok-clip-3.jpg",
        },
      ],
    },
  },
  {
    id: "freelance-fastwork",
    year: "2025",
    badge: "ฟรีแลนซ์",
    title: "นักพัฒนาเว็บไซต์อิสระ — Fastwork",
    role: "พัฒนาเว็บตามความต้องการของลูกค้าจริง",
    description:
      "ออกแบบและพัฒนาเว็บไซต์วงล้อสุ่มของรางวัลให้ธุรกิจร้านค้าปลีกเพื่อสนับสนุนโปรโมชันด้วย HTML, CSS, JavaScript รวมถึงรับงานแก้โจทย์เขียนโปรแกรมภาษา C และสร้างเว็บไซต์เพื่อการศึกษาเกี่ยวกับการอนุรักษ์พะยูนด้วย Canva",
    tags: ["HTML/CSS/JS", "C Programming", "Client Work", "Canva"],
    photos: [
      {
        id: "fastwork-dugong",
        src: "/images/fastwork-dugong.jpg",
        objectPosition: "object-top",
        tag: "เว็บอนุรักษ์พะยูน",
        title: "เว็บไซต์เพื่อการศึกษา — เรียนรู้และร่วมอนุรักษ์พะยูน",
        caption:
          "ผลงานรับออกแบบและจัดทำเว็บไซต์เพื่อการศึกษาเกี่ยวกับการอนุรักษ์พะยูนด้วย Canva ผ่านแพลตฟอร์ม Fastwork",
      },
    ],
  },
];
