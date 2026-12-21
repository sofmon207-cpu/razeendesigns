import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
const email = "syedshahrazeen18@gmail.com";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey")) return;
    const field = (key: string) => String(data.get(key) ?? "").trim();
    if (!["name", "email", "subject", "message"].every(field)) {
      const missing = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[required],textarea[required]")).find(input => !input.value.trim());
      missing?.setCustomValidity("Please enter more than spaces.");
      missing?.reportValidity();
      return;
    }
    setStatus("sending");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 90000);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          name: field("name"),
          email: field("email"),
          _subject: "Razeen Designs | " + field("subject"),
          message: field("message"),
        }),
        signal: controller.signal,
      });
      const result = await response.json();
      if (!response.ok || ![true, "true"].includes(result.success) || /activat|confirm your/i.test(result.message ?? "")) {
        throw new Error("Submission not confirmed");
      }
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
    }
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
            Tell me what you need, when you need it and where to see your channel or brand.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onInput={event => {
              const target = event.target;
              if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) target.setCustomValidity("");
            }} onSubmit={handleSubmit} onChange={() => { if (status !== "sending") setStatus("idle"); }}>
              <fieldset className="space-y-6 min-w-0" disabled={status === "sending"}>
              <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="font-body text-sm text-muted-foreground">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    name="name" autoComplete="name" maxLength={100}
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
                    type="email" autoComplete="email"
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
                  placeholder="Minecraft thumbnail for Friday"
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
                  placeholder="Video idea, channel link, references and deadline…"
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
                {status === "sending" ? "Sending…" : "Send Message"}
                <Send className="w-4 h-4 ml-2" />
              </Button>
              </fieldset>
              <p id="email-help" role="status" className="mt-4 text-sm text-muted-foreground">
                {status === "success" && <span className="text-primary">Thank you! Your message was submitted.</span>}
                {status === "error" && <>Submission couldn’t be confirmed. Your message is still here. Copy it and email <a className="break-all text-primary" href={`mailto:${email}`}>{email}</a>.</>}
                {status === "idle" && "FormSubmit sends your details and message to my inbox."}
                {status === "sending" && "Please keep this page open. Confirmation can take up to 90 seconds."}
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

