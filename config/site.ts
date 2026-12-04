export const siteConfig = {
  name: "Mohammad",
  role: "Full-Stack Software Developer & AI Engineer",
  identity: ["Full-Stack Software Developer", "AI Engineer"],
  positioning:
    "I build websites, business applications, and AI-powered tools that people can actually use.",
  intro:
    "Final-year Computer Science student at BINUS University, specializing in Artificial Intelligence. My work connects responsive interfaces, backend services, databases, and practical AI integration.",
  email: "mohishaaqq@gmail.com",
  githubUrl: "https://github.com/Hamooshaq",
  linkedinUrl:
    process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() ||
    "https://www.linkedin.com/in/mohammad-mohammad-96b035201/",
  resumeUrl: "/resume",
} as const;
export const navigation = [
  { label: "Work", href: "/#selected-work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/#about" },
  { label: "Resume", href: "/resume" },
  { label: "Let’s talk ↗", href: "/#contact" },
] as const;
