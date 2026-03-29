import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Trophy, Code2, Award, Users, Star } from "lucide-react";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading title="Achievements & Leadership" subtitle="Milestones and community involvement" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold flex items-center gap-3 mb-6">
              <Trophy className="text-accent-purple" size={28} />
              Key Milestones
            </h3>
            <Reveal delay={0.1}>
              <div className="glass-card p-5 rounded-2xl flex items-start gap-4">
                <div className="p-3 rounded-full bg-accent-blue/10 text-accent-blue shrink-0">
                  <Code2 size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Competitive Programming</h4>
                  <p className="text-muted-foreground mt-1 text-sm">
                    Solved 1000+ coding problems on LeetCode and GfG. Achieved rating of 1543 on CodeChef and 1251 on Codeforces. Qualified for Round 2 of Adobe GenSolve.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="glass-card p-5 rounded-2xl flex items-start gap-4">
                <div className="p-3 rounded-full bg-orange-500/10 text-orange-500 shrink-0">
                  <Award size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Academic Excellence</h4>
                  <p className="text-muted-foreground mt-1 text-sm">
                    Ranked 14th (Top 1%) in the CSE department by CGPA at NIT Durgapur. Qualified GATE 2026 (Computer Science) with AIR 9417 and score 476.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="glass-card p-5 rounded-2xl flex items-start gap-4">
                <div className="p-3 rounded-full bg-accent-purple/10 text-accent-purple shrink-0">
                  <Star size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Nationwide Exams & Challenges</h4>
                  <p className="text-muted-foreground mt-1 text-sm">
                    Top 1% nationwide in JEE Mains 2022 (AIR 11,105) and AIR 18,625 in JEE Advanced 2022.Secured rank 1208 in AP EAMCET 2022 and rank 674 in TS EAMCET 2022.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold flex items-center gap-3 mb-6">
              <Users className="text-accent-blue" size={28} />
              Leadership Roles
            </h3>
            <Reveal delay={0.2}>
              <div className="glass-card p-6 rounded-3xl border-l-4 border-l-accent-blue relative overflow-hidden group hover:-translate-y-1 transition-transform">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-xl">Executive Member</h4>
                  <span className="text-xs font-semibold px-2 py-1 rounded bg-secondary text-muted-foreground">
                    Jan '24 – Jun '26
                  </span>
                </div>
                <p className="text-accent-blue font-medium text-sm mb-4">
                  Computer Science Students' Society, NIT Durgapur
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-accent-blue shrink-0" />
                    Organized and coordinated 4+ academic guidance sessions and department events, impacting 200+ CS students.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-accent-blue shrink-0" />
                    Led the "Burn Brain" hackathon with 50+ participants from 5 colleges, evaluating projects with faculty.
                  </li>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="glass-card p-6 rounded-3xl border-l-4 border-l-accent-purple relative overflow-hidden group hover:-translate-y-1 transition-transform">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-xl">Executive Member</h4>
                  <span className="text-xs font-semibold px-2 py-1 rounded bg-secondary text-muted-foreground">
                    May '23 – Jun '26
                  </span>
                </div>
                <p className="text-accent-purple font-medium text-sm mb-4">
                  Bihari More Education Project (BMEP), NIT Durgapur
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-accent-purple shrink-0" />
                    Taught and mentored 100+ underprivileged students, supporting academic learning, life skills, and community education awareness.
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
