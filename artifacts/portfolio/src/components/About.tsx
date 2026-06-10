import { motion } from "framer-motion";

const skills = [
  "Java", "C", "C++", "Python", "SQL", "Git / GitHub",
  "DSA", "OOP", "OS", "DBMS", "Blockchain",
  "Machine Learning", "Scikit-learn", "Data Analysis",
  "Graphic Design", "Adobe Photoshop", "Video Editing",
];

const softSkills = [
  "Leadership", "Team Management", "Public Speaking",
  "Problem Solving", "Communication", "Event Management",
];

export function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-16 lg:px-32 relative">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <div className="flex items-center gap-4 mb-12">
          <div className="h-[1px] w-12 bg-primary" />
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wider">01. About Me</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I'm a results-driven Computer Science professional currently pursuing my MCA at Amity University Online, with a BCA from Maharshi Dayanand University. My foundation is built on Java, Data Structures & Algorithms, and core CS concepts.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I've dived deep into blockchain technology — leading a team that earned the Best Paper Award at RISEM-2022 for research on decentralized systems. I've also completed certified training in Machine Learning and Data Science through IIT Roorkee.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Beyond code, I've tutored 50+ students at Chegg India, organized large-scale tech events, and produced educational DSA video content — because the best engineers also know how to communicate and lead.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-mono text-primary mb-6">TECHNICAL_SKILLS</h3>
            <div className="flex flex-wrap gap-3 mb-10">
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04, type: "spring" }}
                  className="px-4 py-2 backdrop-blur-sm bg-white/10 border border-white/20 text-foreground font-mono text-sm hover:bg-white/20 hover:shadow-lg hover:shadow-white/20 transition-all duration-300 rounded-md"
                  data-interactive="true"
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            <h3 className="text-xl font-mono text-primary mb-4">SOFT_SKILLS</h3>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, type: "spring" }}
                  className="px-4 py-2 backdrop-blur-sm bg-white/5 border border-white/10 text-muted-foreground font-mono text-sm hover:bg-white/15 hover:shadow-lg hover:shadow-white/10 transition-all duration-300 rounded-md"
                  data-interactive="true"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
