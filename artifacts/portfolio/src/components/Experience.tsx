import { motion } from "framer-motion";

const experience = [
  {
    role: "Senior Frontend Engineer",
    company: "Vanguard Tech",
    period: "2022 - Present",
    description: "Led the migration of a legacy monolithic dashboard to a highly optimized React micro-frontend architecture. Improved load times by 400% and established the company's internal design system."
  },
  {
    role: "Full Stack Developer",
    company: "Nebula Systems",
    period: "2019 - 2022",
    description: "Built and scaled real-time collaborative tools using React, Node.js, and WebSockets. Handled architecture planning and database optimization for over 50k concurrent users."
  },
  {
    role: "UI/UX Designer & Dev",
    company: "Creative Agency X",
    period: "2017 - 2019",
    description: "Bridged the gap between design and engineering. Created interactive prototypes and implemented them into pixel-perfect, responsive web applications."
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-32 px-6 md:px-16 lg:px-32 relative">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <div className="flex items-center gap-4 mb-16">
          <div className="h-[1px] w-12 bg-primary" />
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wider">03. Experience</h2>
        </div>

        <div className="space-y-12">
          {experience.map((job, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-4 md:gap-8 items-start">
                <div className="mb-2 md:mb-0 text-primary font-mono mt-1">
                  {job.period}
                </div>
                <div className="md:col-span-3">
                  <h3 className="text-xl font-bold text-foreground">
                    {job.role} <span className="text-primary">@ {job.company}</span>
                  </h3>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    {job.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
