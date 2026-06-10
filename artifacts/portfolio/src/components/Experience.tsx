import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Award } from "lucide-react";

const experience = [
  {
    role: "Computer Science Tutor (Remote)",
    company: "Chegg India",
    period: "Aug 2023 – Present",
    type: "work",
    description:
      "Deliver one-on-one online tutoring sessions in Java, DSA, DBMS, and Operating Systems to undergraduate students across India. Simplify complex algorithmic and theoretical concepts, resulting in measurable improvement in student comprehension. Consistently maintain high satisfaction ratings — supported 50+ students with coursework, exam prep, and problem-solving.",
  },
];

const education = [
  {
    degree: "Master of Computer Application (MCA)",
    institution: "Amity University Online",
    period: "2024 – 2026",
    type: "edu",
  },
  {
    degree: "Bachelor of Computer Application (BCA)",
    institution: "Maharshi Dayanand University (MDU), Rohtak",
    period: "Aug 2019 – Dec 2022",
    type: "edu",
  },
  {
    degree: "Senior Secondary (Class XII) — CBSE",
    institution: "Oxford Model Sr. Secondary School, Kanpur",
    period: "2018",
    type: "edu",
  },
];

const certifications = [
  { title: "Alpha – DSA with Java", issuer: "Apna College (Shradha Khapra)", year: "2024" },
  { title: "Data Science & Machine Learning using Python", issuer: "iHUB DivyaSampark, IIT Roorkee (Govt. of India, DST)", year: "Oct–Nov 2021" },
  { title: "Certificate in Professional and Life Skills", issuer: "Amity University Online", year: "Apr 2024" },
  { title: "Certificate in Leadership and Motivation in Organization", issuer: "Amity University Online", year: "Dec 2024" },
  { title: "Diploma in C & C++ (Grade: A – Excellent)", issuer: "Universal School of Computer Technology", year: "Apr 2019" },
];

const achievements = [
  {
    title: "Best Paper Award — RISEM-2022",
    detail:
      "Presented research on 'Decentralized Blockchain Technology and the Rise of Cryptocurrency' at the National Seminar on Recent Innovation in Science, Engineering & Management, DPG Institute of Technology and Management. Co-authored with a team of 4.",
  },
  {
    title: "Team Leader — MDU Blockchain Research",
    detail:
      "Led a 4-member academic research team at MDU, coordinating tasks, deliverables, and final presentation before faculty and peers.",
  },
  {
    title: "Event Organizer — IT Ripplets Quiz Competition",
    detail:
      "Planned and executed the IT Ripplets Quiz Competition at MDU (Nov 2019), engaging 100+ participants. Collaborated with faculty and sponsors for a successful large-scale tech event.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-32 px-6 md:px-16 lg:px-32 relative">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <div className="flex items-center gap-4 mb-16">
          <div className="h-[1px] w-12 bg-primary" />
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wider">03. Experience</h2>
        </div>

        {/* Work Experience */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-10">
            <Briefcase size={18} className="text-primary" />
            <h3 className="font-mono text-primary text-sm uppercase tracking-widest">Work</h3>
          </div>
          <div className="space-y-10">
            {experience.map((job, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="md:grid md:grid-cols-4 md:gap-8 items-start"
              >
                <div className="mb-2 md:mb-0 text-primary font-mono text-sm mt-1">{job.period}</div>
                <div className="md:col-span-3">
                  <h4 className="text-xl font-bold text-foreground">
                    {job.role} <span className="text-primary">@ {job.company}</span>
                  </h4>
                  <p className="mt-3 text-muted-foreground leading-relaxed text-sm">{job.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-10">
            <GraduationCap size={18} className="text-primary" />
            <h3 className="font-mono text-primary text-sm uppercase tracking-widest">Education</h3>
          </div>
          <div className="space-y-8">
            {education.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="md:grid md:grid-cols-4 md:gap-8 items-start"
              >
                <div className="mb-2 md:mb-0 text-primary font-mono text-sm mt-1">{edu.period}</div>
                <div className="md:col-span-3">
                  <h4 className="text-lg font-bold text-foreground">{edu.degree}</h4>
                  <p className="text-muted-foreground text-sm mt-1">{edu.institution}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-10">
            <Award size={18} className="text-primary" />
            <h3 className="font-mono text-primary text-sm uppercase tracking-widest">Certifications</h3>
          </div>
          <div className="space-y-6">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="md:grid md:grid-cols-4 md:gap-8 items-start"
              >
                <div className="mb-2 md:mb-0 text-primary font-mono text-sm mt-1">{cert.year}</div>
                <div className="md:col-span-3">
                  <h4 className="text-base font-semibold text-foreground">{cert.title}</h4>
                  <p className="text-muted-foreground text-sm mt-1">{cert.issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <div className="flex items-center gap-3 mb-10">
            <span className="font-mono text-primary text-lg">★</span>
            <h3 className="font-mono text-primary text-sm uppercase tracking-widest">Achievements & Leadership</h3>
          </div>
          <div className="space-y-8">
            {achievements.map((ach, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="border-l-2 border-primary/30 pl-6 hover:border-primary hover:backdrop-blur-sm hover:bg-white/5 hover:shadow-lg hover:shadow-white/10 transition-all duration-300 rounded-r-lg p-4 -ml-4"
              >
                <h4 className="text-base font-bold text-foreground mb-2">{ach.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{ach.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
