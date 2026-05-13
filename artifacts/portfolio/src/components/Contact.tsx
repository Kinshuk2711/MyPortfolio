import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";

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
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-[1px] w-12 bg-primary" />
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wider">04. Contact</h2>
          <div className="h-[1px] w-12 bg-primary" />
        </div>

        <h3 className="text-4xl md:text-5xl font-bold mb-6">What's Next?</h3>
        <p className="text-lg text-muted-foreground mb-12">
          I'm actively seeking software development opportunities where I can contribute strong problem-solving skills and a growth-oriented mindset. If you think we'd be a good fit, let's talk.
        </p>

        <a
          href="mailto:kinshuk7938@gmail.com"
          data-testid="button-contact-email"
          className="inline-block px-10 py-4 bg-primary text-primary-foreground font-semibold uppercase tracking-widest hover:bg-primary/90 transition-colors mb-16"
          data-interactive="true"
        >
          Say Hello
        </a>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16 text-sm font-mono text-muted-foreground">
          <a
            href="mailto:kinshuk7938@gmail.com"
            className="flex items-center gap-2 hover:text-primary transition-colors"
            data-testid="link-email-text"
            data-interactive="true"
          >
            <Mail size={14} />
            kinshuk7938@gmail.com
          </a>
          <span className="text-border hidden sm:block">|</span>
          <a
            href="tel:+919354358465"
            className="flex items-center gap-2 hover:text-primary transition-colors"
            data-testid="link-phone"
            data-interactive="true"
          >
            <Phone size={14} />
            +91 93543 58465
          </a>
          <span className="text-border hidden sm:block">|</span>
          <span className="flex items-center gap-2">
            <MapPin size={14} />
            Gurugram, India
          </span>
        </div>

        <div className="flex justify-center gap-8">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            data-interactive="true"
            data-testid="link-social-github"
          >
            <Github size={28} />
          </a>
          <a
            href="https://linkedin.com/in/kinshuk-srivastava"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            data-interactive="true"
            data-testid="link-social-linkedin"
          >
            <Linkedin size={28} />
          </a>
          <a
            href="mailto:kinshuk7938@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors"
            data-interactive="true"
            data-testid="link-social-mail"
          >
            <Mail size={28} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
