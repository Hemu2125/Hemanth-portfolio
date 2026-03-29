import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-secondary/30">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <SectionHeading title="Experience" subtitle="My professional journey" />
        <div className="relative">
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-linear-to-b from-accent-blue via-accent-purple to-transparent" />
          <Reveal>
            <div className="relative pl-8 md:pl-24 mb-12">
              <div className="absolute -left-1.25 md:left-6.75 top-6 w-3 h-3 rounded-full bg-accent-blue shadow-[0_0_10px_rgba(79,156,249,0.8)] ring-4 ring-background" />
              <div className="glass-card p-8 rounded-3xl relative overflow-hidden group hover:border-accent-blue/50 transition-colors duration-500">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-blue/5 rounded-full blur-3xl group-hover:bg-accent-blue/10 transition-colors" />
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                  <div>
                    <h3 className="text-2xl font-bold flex items-center gap-2">
                      <Briefcase className="text-accent-blue" size={24} />
                      Software Engineering Intern
                    </h3>
                    <p className="text-xl font-medium text-accent-purple mt-1">Microsoft</p>
                  </div>
                  <div className="flex flex-col gap-1 text-sm font-medium text-muted-foreground bg-background/50 p-3 rounded-xl border border-border/50">
                    <span className="flex items-center gap-2">
                      <Calendar size={16} className="text-accent-blue" />
                      May 2025 – Jun 2025
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin size={16} className="text-accent-purple" />
                      Bangalore, India
                    </span>
                  </div>
                </div>
                <ul className="space-y-3 mt-6 text-muted-foreground list-none">
                  {[
                    "Designed and implemented prioritized geo replication in Azure Cosmos DB (distributed storage system) by introducing stream level flagging, bandwidth allocation, and a dedicated replication queue.",
                    "Ensured critical streams received up to 99% replication bandwidth, reducing customer unblock time and manual on-call interventions.",
                    "Validated and tested solution for reliability, improving system throughput and efficiency.",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-blue shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 pt-6 border-t border-border flex flex-wrap gap-2">
                  <span className="text-sm font-semibold text-foreground mr-2 py-1">Skills:</span>
                  {["C++", "Distributed Systems", "Debugging", "Unit Testing", "Team Collaboration"].map(
                    (skill) => (
                      <span
                        key={skill}
                        className="text-xs font-medium px-3 py-1 rounded-full bg-accent-blue/10 text-accent-blue border border-accent-blue/20"
                      >
                        {skill}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
