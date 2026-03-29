import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import {
  SiCplusplus, SiPython, SiPostgresql, SiHtml5,
  SiReact, SiExpress, SiMongodb, SiGit, SiGithub
} from "react-icons/si";
import {
  FaCss3Alt,
  FaNodeJs,
  FaCode,
  FaDatabase,
  FaNetworkWired,
  FaTools,
  FaObjectGroup,
  FaDesktop,
  FaRobot,
} from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

const SKILL_CATEGORIES = [
  {
    title: "Languages",
    skills: [
      { name: "C/C++", icon: SiCplusplus, color: "#00599C" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "SQL (PostgreSQL)", icon: SiPostgresql, color: "#4169E1" },
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: FaCss3Alt, color: "#1572B6" },
    ],
  },
  {
    title: "Frameworks & Tech",
    skills: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Node.js", icon: FaNodeJs, color: "#339933" },
      { name: "Express.js", icon: SiExpress, color: "#888888" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "REST APIs", icon: FaNetworkWired, color: "#FF6C37" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#888888" },
      { name: "VS Code", icon: VscVscode, color: "#007ACC" },
      { name: "Postman", icon: FaTools, color: "#FF6C37" },
    ],
  },
  {
    title: "Core CS Concepts",
    skills: [
      { name: "Data Structures & Algorithms", icon: FaCode, color: "#4f9cf9" },
      { name: "Object-Oriented Programming", icon: FaObjectGroup, color: "#7c3aed" },
      { name: "Database Management", icon: FaDatabase, color: "#7c3aed" },
      { name: "Operating Systems", icon: FaDesktop, color: "#4f9cf9" },
      { name: "Computer Networks", icon: FaNetworkWired, color: "#4f9cf9" },
      { name: "AI/ML", icon: FaRobot, color: "#7c3aed" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading title="Tech Stack" subtitle="Technologies and concepts I work with" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal key={category.title} delay={idx * 0.1}>
              <div className="glass-card p-8 rounded-3xl h-full border-t-2 border-t-accent-blue/20">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <span className="w-8 h-1 bg-linear-to-r from-accent-blue to-accent-purple rounded-full" />
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-background border border-border hover:border-accent-blue hover:shadow-[0_0_15px_-3px_rgba(79,156,249,0.3)] hover:-translate-y-1 transition-all duration-300 cursor-default"
                    >
                      {skill.icon && <skill.icon className="text-lg" style={{ color: skill.color }} />}
                      <span className="font-medium text-sm">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
