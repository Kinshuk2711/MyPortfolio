import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Languages",
    skills: [
      { name: "Java", proficiency: 95 },
      { name: "Python", proficiency: 85 },
      { name: "C++", proficiency: 80 },
      { name: "TypeScript", proficiency: 90 },
    ],
  },
  {
    title: "DSA",
    skills: [
      { name: "Data Structures", proficiency: 92 },
      { name: "Algorithms", proficiency: 90 },
      { name: "Competitive Programming", proficiency: 85 },
      { name: "Problem Solving", proficiency: 93 },
    ],
  },
  {
    title: "Web & Frameworks",
    skills: [
      { name: "React", proficiency: 88 },
      { name: "Node.js", proficiency: 82 },
      { name: "Tailwind CSS", proficiency: 90 },
      { name: "REST APIs", proficiency: 88 },
    ],
  },
  {
    title: "ML & Data",
    skills: [
      { name: "Machine Learning", proficiency: 78 },
      { name: "Pandas/NumPy", proficiency: 80 },
      { name: "Data Analysis", proficiency: 82 },
      { name: "Scikit-learn", proficiency: 79 },
    ],
  },
  {
    title: "Blockchain",
    skills: [
      { name: "Smart Contracts", proficiency: 85 },
      { name: "Distributed Systems", proficiency: 83 },
      { name: "Consensus Mechanisms", proficiency: 82 },
      { name: "DLT Protocols", proficiency: 80 },
    ],
  },
  {
    title: "Tools & Ecosystem",
    skills: [
      { name: "Git/GitHub", proficiency: 92 },
      { name: "Docker", proficiency: 75 },
      { name: "AWS", proficiency: 72 },
      { name: "SQL/Databases", proficiency: 87 },
    ],
  },
];

function SkillBar({ name, proficiency, delay }: { name: string; proficiency: number; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div ref={ref} className="mb-4">
      <div className="flex justify-between mb-2">
        <span className="font-mono text-sm text-foreground">{name}</span>
        <span className="font-mono text-xs text-primary">{proficiency}%</span>
      </div>
      <div className="h-2 bg-background/50 rounded-full overflow-hidden border border-border/30">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full relative"
          initial={{ width: 0 }}
          animate={inView ? { width: `${proficiency}%` } : { width: 0 }}
          transition={{ duration: 0.8, delay, ease: "easeOut" }}
          style={{
            boxShadow: "0 0 20px rgba(59, 130, 246, 0.6)",
          }}
        >
          {/* Glowing tip */}
          <motion.div
            className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-blue-300 rounded-full"
            animate={inView ? { boxShadow: ["0 0 0px rgba(147, 197, 253, 0.5)", "0 0 15px rgba(147, 197, 253, 0.8)", "0 0 0px rgba(147, 197, 253, 0.5)"] } : {}}
            transition={{ duration: 2, repeat: Infinity, delay }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-32 px-6 md:px-16 lg:px-32 relative">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <div className="flex items-center gap-4 mb-16">
          <div className="h-[1px] w-12 bg-primary" />
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wider">02. Skills & Expertise</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: categoryIdx * 0.1 }}
              className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6 hover:border-primary/30 transition-colors duration-300"
            >
              <h3 className="text-lg font-mono text-primary mb-6 uppercase tracking-wider">{category.title}</h3>
              <div>
                {category.skills.map((skill, skillIdx) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    proficiency={skill.proficiency}
                    delay={categoryIdx * 0.1 + skillIdx * 0.08}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}