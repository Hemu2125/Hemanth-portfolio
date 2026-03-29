import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const PROJECTS = [
  {
    title: "AI Career Coach",
    description:
      "AI-driven career guidance platform delivering personalized dashboards for skills, salary trends, and industry insights. Implemented AI-based resume generation, mock assessments, and cover letter creation, improving content relevance and reducing user preparation time by 60% for 50+ users.",
    tags: ["React.js", "Next.js", "PostgreSQL", "Prisma ORM", "Gemini API"],
    github: "https://github.com/hemu2125",
    color: "from-blue-500 to-cyan-400",
    live: "https://your-ai-career-coach-demo.vercel.app",
    gradient: "from-blue-500 to-cyan-400",
    tagStyle: {
      bg: "rgba(59,130,246,0.12)",
      text: "#60a5fa",
      border: "rgba(59,130,246,0.35)",
    },
  },
  {
    title: "DealDrop",
    description:
      "Price tracking application allowing users to monitor 10+ product URLs, automating price checks and reducing manual monitoring by 80%. Integrated web scraping and backend persistence to store and refresh product data, achieving 90% successful extraction accuracy.",
    tags: ["React.js", "Next.js", "Tailwind CSS", "Supabase", "Firecrawl API"],
    github: "https://github.com/hemu2125",
    color: "from-purple-500 to-pink-500",
    live: "https://your-dealdrop-demo.vercel.app",
    gradient: "from-purple-500 to-pink-500",
    tagStyle: {
      bg: "rgba(168,85,247,0.12)",
      text: "#c084fc",
      border: "rgba(168,85,247,0.35)",
    },
  },
  {
    title: "Real-Time Chat Application",
    description:
      "Responsive one-on-one chat platform delivering instant message updates and supporting 50+ users. Designed and implemented RESTful APIs with optimized data models, reducing message retrieval latency by 35%.",
    tags: ["React.js", "Node.js", "Express.js", "Socket.IO", "MongoDB"],
    github: "https://github.com/hemu2125",
    color: "from-emerald-400 to-teal-500",
    live: "https://your-chat-app-demo.vercel.app",
    gradient: "from-emerald-400 to-teal-500",
    tagStyle: {
      bg: "rgba(52,211,153,0.12)",
      text: "#34d399",
      border: "rgba(52,211,153,0.35)",
    },
  },
  {
    title: "Dear Diary",
    description:
      "A personal journaling platform that recreates the feel of writing in a real diary with a paper-textured interface, handwriting-style editor, and voice-to-text input for natural entry writing. Added AI-powered writing assistance (text improvement, summarization, to-do extraction, growth suggestions) and an analytics dashboard.",
    tags: ["React.js", "FastAPI", "GroqAPI", "MongoDB"],
    github: "https://github.com/Hemu2125/DearDairy",
    color: "from-orange-400 to-rose-400",
    live: "https://dear-dairy.vercel.app/",
    gradient: "from-orange-400 to-rose-400",
    tagStyle: {
      bg: "rgba(251,146,60,0.12)",
      text: "#fb923c",
      border: "rgba(251,146,60,0.35)",
    },
  },
  {
    title: "CineVerse",
    description:
      "A full-stack movie review and ticket-booking platform. Users can browse movies, read curated reviews, like/comment, get personalized recommendations, and reserve seats in real time, while admins manage movies, showtimes, and platform insights through a dedicated dashboard.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "PostgreSQL"],
    github: "https://github.com/hemu2125",
    color: "from-indigo-500 to-blue-600",
    live: "https://your-cineverse-demo.vercel.app",
    gradient: "from-indigo-500 to-blue-600",
    tagStyle: {
      bg: "rgba(99,102,241,0.12)",
      text: "#818cf8",
      border: "rgba(99,102,241,0.35)",
    },
  },
  {
    title: "Hemanth Portfolio",
    description:
      "My personal portfolio website where I showcase the projects I have built, the skills I work with, and the experience I have gained. It features smooth animations, interactive 3D elements, and a clean responsive design for both desktop and mobile.",
    tags: ["React.js", "Tailwind CSS", "Framer Motion", "Three.js"],
    github: "https://github.com/Hemu2125/Hemanth-portfolio",
    color: "from-amber-400 to-lime-500",
    live: "https://hemanth-portfolio-alpha.vercel.app/",
    gradient: "from-amber-400 to-lime-500",
    tagStyle: {
      bg: "rgba(251,191,36,0.12)",
      text: "#fbbf24",
      border: "rgba(251,191,36,0.35)",
    },
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute top-1/3 right-0 w-125 h-125 bg-accent-purple/5 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading title="Featured Projects" subtitle="A selection of my recent technical work" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.title} delay={idx * 0.1}>
              <motion.div
                whileHover={{ y: -10 }}
                className="glass-card rounded-3xl h-full flex flex-col overflow-hidden group relative"
              >
                <div className={`h-2 w-full bg-linear-to-r ${project.color}`} />
                <div className="p-8 flex flex-col grow">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold group-hover:text-accent-blue transition-colors">
                      {project.title}
                    </h3>
                     <div className="flex items-center gap-2 shrink-0">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 bg-secondary rounded-full hover:text-white transition-colors"
                          style={{ "--hover-bg": project.tagStyle.text }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = project.tagStyle.bg;
                            e.currentTarget.style.color = project.tagStyle.text;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "";
                            e.currentTarget.style.color = "";
                          }}
                          aria-label="Live Demo"
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 bg-secondary rounded-full hover:bg-accent-blue hover:text-white transition-colors"
                        aria-label="View Source Code"
                      >
                        <Github size={18} />
                      </a>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 grow">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto pt-5 border-t border-border/50">                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-semibold px-2.5 py-1 rounded-md"
                        style={{
                          background: project.tagStyle.bg,
                          color: project.tagStyle.text,
                          border: `1px solid ${project.tagStyle.border}`,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
