import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Mail, FolderOpen, FileText } from "lucide-react";
import ThreeBackground from "./ThreeBackground";

const ROLES = [
  "Software Engineer",
  "Backend Developer",
  "Full Stack Developer",
];

const RESUME_LINK = "https://drive.google.com/file/d/1yMelwpso7WmdZejL1gxKpdkYJReeolnk/view?usp=sharing";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let typingSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && displayText === currentRole) {
      typingSpeed = 2000;
    } else if (isDeleting && displayText === "") {
      typingSpeed = 500;
    }

    const timeout = setTimeout(() => {
      setDisplayText(
        currentRole.substring(0, displayText.length + (isDeleting ? -1 : 1))
      );
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    if (!isDeleting && displayText === currentRole) {
      setIsDeleting(true);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <ThreeBackground />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xl md:text-2xl text-accent-blue font-medium mb-4">Hi, I'm</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight mb-6">
            Hemanth Sai Krishna
            <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-accent-blue to-accent-purple">
              Chinta
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="h-12 mb-10"
        >
          <p className="text-2xl md:text-3xl text-muted-foreground font-medium">
            A passionate{" "}
            <span className="text-foreground font-semibold">{displayText}</span>
            <span className="animate-pulse text-accent-purple">|</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#projects"
            className="px-8 py-4 rounded-full bg-linear-to-r from-accent-blue to-accent-purple text-white font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-accent-blue/25 hover:-translate-y-1 transition-all duration-300"
          >
            <FolderOpen size={20} />
            View Projects
          </a>
          <a
            href={RESUME_LINK}
            target="_blank"
            rel="noreferrer"
            className="px-8 py-4 rounded-full bg-card border-2 border-accent-blue text-accent-blue font-semibold flex items-center gap-2 hover:bg-accent-blue hover:text-white transition-all duration-300"
          >
            <FileText size={20} />
            View Resume
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-full bg-card border border-border text-foreground font-semibold flex items-center gap-2 hover:bg-secondary transition-all duration-300"
          >
            <Mail size={20} />
            Contact Me
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown className="text-accent-blue" size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
