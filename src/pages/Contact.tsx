import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { PageTransition } from "@/components/layout/PageTransition";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useDomain } from "@/context/DomainContext";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/arun4374",
    label: "GitHub",
    handle: "@arun4374",
  },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/arunkumars4374",
    label: "LinkedIn",
    handle: "in/arunkumars4374",
  },
];

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "arunkumar2003128@gmail.com",
    href: "mailto:arunkumar2003128@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Cuddalore, Tamil Nadu, India",
    href: "",
  },
];

const Contact = () => {
  const { domain } = useDomain();
  const data = PORTFOLIO_DATA[domain].contact;
  const { toast } = useToast();
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 15) {
      newErrors.message = "Message must be at least 15 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || !form.current) return;

    setIsSubmitting(true);
    const service_id = import.meta.env.VITE_SERVICE_ID;
    const template_id = import.meta.env.VITE_TEMPLATE_ID;
    const public_id = import.meta.env.VITE_PUBLIC_ID;

    if (!service_id || !template_id || !public_id) {
      toast({
        variant: "destructive",
        title: "Configuration error",
        description:
          "Email service is not configured. Please reach out directly by email.",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      await emailjs.sendForm(service_id, template_id, form.current, public_id);

      toast({
        title: "Message sent!",
        description:
          "Thanks for reaching out, " +
          formData.name +
          ". I'll get back to you soon.",
      });

      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Submission failed",
        description: "Something went wrong. Please try again later.",
      });
      console.error("EmailJS Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    const email = "arunkumar2003128@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      toast({
        title: "Email copied",
        description: email + " copied to clipboard.",
      });
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast({
        variant: "destructive",
        title: "Copy failed",
        description: "Please copy manually: " + email,
      });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <PageTransition>
      <div className="pt-28 pb-20">
        <div key={domain} className="container">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-14 max-w-3xl text-center"
          >
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-primary">
              {data.eyebrow}
            </p>
            <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
              {data.headlinePrefix}
              <span className="gradient-text">{data.headlineHighlight}</span>
            </h1>
            <p className="text-base text-muted-foreground sm:text-lg">
              {data.subtitle}
            </p>
          </motion.div>

          <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-12">
            {/* Form Card */}
            <AnimatedSection className="lg:col-span-7">
              <div className="rounded-2xl border border-border bg-card p-6 card-shadow sm:p-8">
                <h2 className="mb-1 text-xl font-semibold">Send a message</h2>
                <p className="mb-6 text-sm text-muted-foreground">
                  Fill out the form below and I'll reply as soon as I can.
                </p>

                <form ref={form} onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        className={errors.name ? "border-destructive" : ""}
                      />
                      {errors.name && (
                        <p className="text-xs text-destructive">{errors.name}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? "border-destructive" : ""}
                      />
                      {errors.email && (
                        <p className="text-xs text-destructive">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject (Optional)</Label>
                    <Input
                      id="subject"
                      name="subject"
                      placeholder="What's this about?"
                      value={formData.subject}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder={data.messagePlaceholder}
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className={errors.message ? "border-destructive" : ""}
                    />
                    {errors.message && (
                      <p className="text-xs text-destructive">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="gradient-bg w-full gap-2 text-primary-foreground shadow-lg shadow-primary/15"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="h-4 w-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </AnimatedSection>

            {/* Info Column */}
            <AnimatedSection delay={0.15} className="space-y-6 lg:col-span-5">
              {/* Direct Contact */}
              <div className="rounded-2xl border border-border bg-card p-6 card-shadow">
                <h2 className="mb-4 text-lg font-semibold">Contact Details</h2>
                <div className="space-y-3">
                  {contactInfo.map((info) => {
                    const content = (
                      <div className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-muted/25 p-3.5 transition-colors hover:border-primary/40">
                        <div className="flex min-w-0 items-center gap-3.5">
                          <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                            <info.icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                              {info.label}
                            </p>
                            <p className="truncate text-sm font-medium text-foreground">
                              {info.value}
                            </p>
                          </div>
                        </div>
                        {info.label === "Email" && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 shrink-0 rounded-lg text-muted-foreground hover:text-primary"
                            aria-label="Copy email address"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleCopyEmail();
                            }}
                          >
                            {copiedEmail ? (
                              <Check className="h-4 w-4 text-primary" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </Button>
                        )}
                      </div>
                    );

                    return info.href ? (
                      <a key={info.label} href={info.href} className="block">
                        {content}
                      </a>
                    ) : (
                      <div key={info.label}>{content}</div>
                    );
                  })}
                </div>
              </div>

              {/* Social Links */}
              <div className="rounded-2xl border border-border bg-card p-6 card-shadow">
                <h2 className="mb-4 text-lg font-semibold">Social Profiles</h2>
                <div className="space-y-3">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-border/70 bg-muted/25 p-3.5 transition-all hover:border-primary/40 hover:bg-primary/5"
                    >
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-primary/10 p-2 text-primary">
                          <link.icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {link.label}
                          </p>
                          <p className="font-mono text-xs text-muted-foreground">
                            {link.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Availability Note */}
              <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-card p-6">
                <div className="pointer-events-none absolute inset-0 gradient-hero-bg opacity-80" />
                <div className="relative z-10">
                  <p className="mb-2 inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                    {data.availabilityTitle}
                  </p>
                  <h3 className="mb-2 font-semibold">
                    {data.availabilityHeading}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {data.availabilityBody}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Contact;
