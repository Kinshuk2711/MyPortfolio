import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-16 lg:px-32 relative bg-secondary/20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6">What's Next?</h2>
        <p className="text-lg text-muted-foreground mb-12">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open.
        </p>

        <a
          href="mailto:hello@example.com"
          data-testid="button-contact-email"
          className="inline-block px-8 py-4 bg-primary text-primary-foreground font-semibold uppercase tracking-widest hover:bg-primary/90 transition-colors mb-20"
          data-interactive="true"
        >
          Say Hello
        </a>

        <div className="flex justify-center gap-8">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-interactive="true" data-testid="link-social-github">
            <Github size={28} />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-interactive="true" data-testid="link-social-linkedin">
            <Linkedin size={28} />
          </a>
          <a href="mailto:hello@example.com" className="text-muted-foreground hover:text-primary transition-colors" data-interactive="true" data-testid="link-social-mail">
            <Mail size={28} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
