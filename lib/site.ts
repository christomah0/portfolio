// Public site URL, used for canonical links, sitemap, robots and structured data.
// NEXT_PUBLIC_SITE_URL wins, then Netlify's built-in URL, then the production domain.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  "https://christophemahalomba.netlify.app"
).replace(/\/+$/, "");

export const siteConfig = {
  name: "Jean Christophe Mahalomba",
  jobTitle: "Software Developer & IT Support Technician",
  jobTitles: ["Software Developer", "IT Support Technician"],
  description:
    "Jean Christophe Mahalomba is a software developer and IT support technician, building fast, responsive web applications with Next.js, React, TypeScript, Node.js and PostgreSQL. Explore projects, skills and experience.",
  email: "christophemahalomba@gmail.com",
  image: "/my-photo.png",
  skills: [
    "Next.js",
    "React",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "Tailwind CSS",
    "Full-stack web development",
    "IT support",
  ],
  sameAs: [
    "https://github.com/christomah0",
    "https://www.linkedin.com/in/jean-christophe-mahalomba-45989b2a3",
    "https://x.com/JeanMahalomba",
    "https://www.facebook.com/Mahalomba",
  ],
};
