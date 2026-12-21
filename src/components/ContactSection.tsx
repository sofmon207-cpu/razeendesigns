import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
const email = "syedshahrazeen18@gmail.com";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get("subject")).trim();
    const body = [data.get("message"), "", data.get("name"), data.get("email")].join("\r\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="section-padding bg-secondary/20" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-body text-primary text-sm tracking-widest uppercase">Get In Touch</span>
          <h2 className="font-display text-4xl md:text-6xl font-bold mt-4">
            Let's Create <span className="text-gradient">Together</span>
          </h2>
          <p className="font-body text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Have a project in mind? I'd love to hear about it. Let's discuss how we can bring your vision to life.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="font-body text-sm text-muted-foreground">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    required
                    className="bg-card border-border focus:border-primary h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="font-body text-sm text-muted-foreground">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    className="bg-card border-border focus:border-primary h-12"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="font-body text-sm text-muted-foreground">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject" maxLength={120}
                  placeholder="Project Inquiry"
                  required
                  className="bg-card border-border focus:border-primary h-12"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="font-body text-sm text-muted-foreground">
                  Your Message
                </label>
                <Textarea
                  id="message"
                  name="message" maxLength={1200}
                  placeholder="Tell me about your project..."
                  required
                  rows={6}
                  className="bg-card border-border focus:border-primary resize-y"
                />
              </div>
              
              <Button
                type="submit"
                variant="hero"
                size="xl"
                className="w-full px-4 md:w-auto"
                aria-describedby="email-help"
              >
                Open email draft
                <Send className="w-4 h-4 ml-2" />
              </Button>
              <p id="email-help" className="text-muted-foreground text-sm">
                Send the draft in your email app. If it doesn’t open, email me directly at <a className="text-primary break-all" href={`mailto:${email}`}>{email}</a>.
              </p>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="card-glow p-4 sm:p-8 rounded-2xl">
              <h3 className="font-display text-2xl font-bold mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-body text-sm text-muted-foreground">Email</p>
                    <a href={`mailto:${email}`} className="font-body break-all text-foreground hover:text-primary transition-colors">
                      {email}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-body text-sm text-muted-foreground">Location</p>
                    <p className="font-body text-foreground">Available Worldwide</p>
                  </div>
                </div>
              </div>

            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

