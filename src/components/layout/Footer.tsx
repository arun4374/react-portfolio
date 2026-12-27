import { Github, Heart, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { useDomain } from "@/context/DomainContext";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/skills", label: "Skills" },
  { to: "/contact", label: "Contact" },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/arun4374", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/arunkumars4374",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:arunkumar2003128@gmail.com", label: "Email" },
];

export function Footer() {
  const { domain } = useDomain();
  const content = PORTFOLIO_DATA[domain];

  return (
    <footer className="border-t border-border/70 bg-card/40">
      <div className="container py-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="gradient-bg flex h-7 w-7 items-center justify-center rounded-md font-mono text-xs font-bold text-primary-foreground">
              A
            </div>
            <div className="text-sm">
              <span className="font-semibold text-foreground">
                Arunkumar S
              </span>
              <span className="mx-2 text-border">|</span>
              <span className="text-muted-foreground">{content.roleTitle}</span>
            </div>
          </div>

          {/* Quick Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-2">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                aria-label={link.label}
                className="rounded-lg border border-border bg-card p-2 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <link.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-border/60 pt-5 text-xs text-muted-foreground sm:flex-row">
          <p className="flex items-center gap-1">
            Built with <Heart className="h-3.5 w-3.5 fill-primary text-primary" />{" "}
            using React, TypeScript & Tailwind CSS
          </p>
          <p>© {new Date().getFullYear()} Arunkumar S. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
