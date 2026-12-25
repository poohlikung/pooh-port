export const TECH_STACK = [
  { id: "java", name: "Java", icon: "/images/tech/java.svg" },
  { id: "javascript", name: "JavaScript", icon: "/images/tech/javascript.svg" },
  { id: "typescript", name: "TypeScript", icon: "/images/tech/typescript.svg" },
  { id: "cplusplus", name: "C++", icon: "/images/tech/cplusplus.svg" },
  { id: "go", name: "Go", icon: "/images/tech/go.svg" },
  { id: "python", name: "Python", icon: "/images/tech/python.svg" },
  { id: "nextjs", name: "Next.js", icon: "/images/tech/nextjs.svg" },
  { id: "react", name: "React", icon: "/images/tech/react.svg" },
  { id: "tailwindcss", name: "Tailwind CSS", icon: "/images/tech/tailwindcss.svg" },
  { id: "html5", name: "HTML5", icon: "/images/tech/html5.svg" },
  { id: "css3", name: "CSS3", icon: "/images/tech/css3.svg" },
  { id: "nodejs", name: "Node.js", icon: "/images/tech/nodejs.svg" },
  { id: "express", name: "Express.js", icon: "/images/tech/express.svg" },
  { id: "fiber", name: "Fiber (Go)", icon: "/images/tech/fiber.svg" },
  { id: "fastapi", name: "FastAPI", icon: "/images/tech/fastapi.svg" },
  { id: "supabase", name: "Supabase", icon: "/images/tech/supabase.svg" },
  { id: "prisma", name: "Prisma", icon: "/images/tech/prisma.svg" },
  { id: "mysql", name: "MySQL", icon: "/images/tech/mysql.svg" },
  { id: "postgresql", name: "PostgreSQL", icon: "/images/tech/postgresql.svg" },
  { id: "mongodb", name: "MongoDB", icon: "/images/tech/mongodb.svg" },
  { id: "git", name: "Git", icon: "/images/tech/git.svg" },
  { id: "github", name: "GitHub", icon: "/images/tech/github.svg" },
  { id: "docker", name: "Docker", icon: "/images/tech/docker.svg" },
  { id: "postman", name: "Postman", icon: "/images/tech/postman.svg" },
  { id: "arduino", name: "Arduino", icon: "/images/tech/arduino.svg" },
  { id: "raspberrypi", name: "Raspberry Pi", icon: "/images/tech/raspberrypi.svg" },
  { id: "chatgpt", name: "ChatGPT", icon: "/images/tech/chatgpt.svg" },
];

const TECH_BY_ID = Object.fromEntries(TECH_STACK.map((item) => [item.id, item]));

export const TECH_STACK_CATEGORIES = [
  {
    id: "languages",
    title: "ภาษาโปรแกรมมิ่ง",
    span: "lg:col-span-2",
    items: ["java", "javascript", "typescript", "cplusplus", "go", "python"].map(
      (id) => TECH_BY_ID[id]
    ),
  },
  {
    id: "frontend",
    title: "Frontend & UI",
    span: "lg:col-span-2",
    items: ["nextjs", "react", "tailwindcss", "html5", "css3"].map(
      (id) => TECH_BY_ID[id]
    ),
  },
  {
    id: "backend",
    title: "Backend & API",
    span: "lg:col-span-2",
    items: ["nodejs", "express", "fiber", "fastapi"].map((id) => TECH_BY_ID[id]),
  },
  {
    id: "database",
    title: "ฐานข้อมูล & ORM",
    span: "lg:col-span-3",
    items: ["supabase", "prisma", "mysql", "postgresql", "mongodb"].map(
      (id) => TECH_BY_ID[id]
    ),
  },
  {
    id: "hardware-tools",
    title: "Hardware, DevOps & เครื่องมือ",
    span: "lg:col-span-3",
    items: [
      "git",
      "github",
      "docker",
      "postman",
      "arduino",
      "raspberrypi",
      "chatgpt",
    ].map((id) => TECH_BY_ID[id]),
  },
];
