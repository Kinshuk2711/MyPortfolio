import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create mailto link with form data
    const emailBody = `Name: ${formData.name}%0AEmail: ${formData.email}%0A%0AMessage:%0A${formData.message}`;
    const mailtoLink = `mailto:kinshuk7938@gmail.com?subject=Portfolio Contact&body=${emailBody}`;

    // Open email client
    window.location.href = mailtoLink;

    // Reset form
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-32 px-6 md:px-16 lg:px-32 relative backdrop-blur-xl bg-white/5 border border-white/20 shadow-2xl shadow-white/10 rounded-2xl mx-4 md:mx-8 lg:mx-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto"
      >
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="h-[1px] w-12 bg-primary" />
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wider">04. Contact</h2>
          <div className="h-[1px] w-12 bg-primary" />
        </div>

        <h3 className="text-4xl md:text-5xl font-bold mb-12 text-center">What's Next?</h3>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form - Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-mono text-primary mb-2">
                  NAME
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 backdrop-blur-sm bg-background/50 border border-border rounded text-foreground font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                  placeholder="Your name"
                  data-interactive="true"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-mono text-primary mb-2">
                  EMAIL
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 backdrop-blur-sm bg-background/50 border border-border rounded text-foreground font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                  placeholder="your.email@example.com"
                  data-interactive="true"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-mono text-primary mb-2">
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 backdrop-blur-sm bg-background/50 border border-border rounded text-foreground font-mono text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Tell me about your project or opportunity..."
                  data-interactive="true"
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-primary text-primary-foreground font-semibold uppercase tracking-widest hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 rounded"
                data-interactive="true"
              >
                <Send size={18} />
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Info - Right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground mb-8">
              I'm actively seeking software development opportunities where I can contribute strong problem-solving skills and a growth-oriented mindset. If you think we'd be a good fit, let's talk.
            </p>

            {/* Contact Info Tiles */}
            <div className="space-y-3">
              <a
                href="mailto:kinshuk7938@gmail.com"
                className="flex items-center gap-3 p-3 border border-border rounded hover:border-primary hover:bg-primary/5 transition-all"
                data-interactive="true"
              >
                <Mail size={20} className="text-primary flex-shrink-0" />
                <div className="text-sm">
                  <div className="font-mono text-xs text-primary">EMAIL</div>
                  <div className="text-foreground">kinshuk7938@gmail.com</div>
                </div>
              </a>

              <a
                href="tel:+919354358465"
                className="flex items-center gap-3 p-3 border border-border rounded hover:border-primary hover:bg-primary/5 transition-all"
                data-interactive="true"
              >
                <Phone size={20} className="text-primary flex-shrink-0" />
                <div className="text-sm">
                  <div className="font-mono text-xs text-primary">PHONE</div>
                  <div className="text-foreground">+91 93543 58465</div>
                </div>
              </a>

              <div className="flex items-center gap-3 p-3 border border-border rounded">
                <MapPin size={20} className="text-primary flex-shrink-0" />
                <div className="text-sm">
                  <div className="font-mono text-xs text-primary">LOCATION</div>
                  <div className="text-foreground">Gurugram, India</div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4 border-t border-border">
              <p className="text-sm font-mono text-primary mb-4 uppercase tracking-wider">Follow</p>
              <div className="flex gap-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 border border-border rounded hover:border-primary hover:text-primary transition-all"
                  data-interactive="true"
                  title="GitHub"
                >
                  <Github size={18} />
                </a>
                <a
                  href="https://linkedin.com/in/kinshuk-srivastava"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 border border-border rounded hover:border-primary hover:text-primary transition-all"
                  data-interactive="true"
                  title="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="mailto:kinshuk7938@gmail.com"
                  className="flex items-center justify-center w-10 h-10 border border-border rounded hover:border-primary hover:text-primary transition-all"
                  data-interactive="true"
                  title="Email"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
