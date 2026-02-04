import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { motion } from "framer-motion";

const socialLinks = [
  { icon: Github, href: "https://github.com/arun4374", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/arunkumars4374", label: "LinkedIn" },
  { icon: Mail, href: "mailto:arunkumar2003128@gmail.com", label: "Email" },
];

export function Footer() {
  return (
    <footer className="bg-secondary/10">
      <div className="container py-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm text-muted-foreground flex items-center gap-1"
          >
            Built with <Heart className="h-4 w-4 text-primary fill-primary" /> using React & Tailwind
          </motion.p>

          {/* <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-full bg-secondary hover:bg-primary/10 hover:text-primary transition-colors"
                aria-label={link.label}
              >
                <link.icon className="h-5 w-5" />
              </motion.a>
            ))}
          </div> */}

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm text-muted-foreground"
          >
            © {new Date().getFullYear()} All rights reserved.
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
