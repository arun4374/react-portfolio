import {
  ArrowUp,
  Code2,
  Flame,
  Github,
  Heart,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useDomain } from "@/context/DomainContext";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import avatarLogo from "@/assets/avatar-logo.jpg";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/skills", label: "Skills" },
  { to: "/contact", label: "Contact" },
];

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

export function Footer() {
  const { domain, setDomain, isPower } = useDomain();
  const content = PORTFOLIO_DATA[domain];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border/80 bg-card/50">
      <div className="gradient-bg h-[2px] w-full opacity-70" />

      <div className="container px-4 py-12 sm:px-6 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link to="/" className="mb-4 inline-flex items-center gap-3">
              <div className="h-10 w-10 overflow-hidden rounded-full bg-white ring-2 ring-primary/40">
                <img
                  src={avatarLogo}
                  alt="Arunkumar logo"
                  className="h-full w-full object-cover object-[42%_22%]"
                />
              </div>
              <div>
                <p className="text-base font-bold leading-tight tracking-tight">
                  Arunkumar S<span className="text-primary">.</span>
                </p>
                <p className="text-xs font-medium text-primary">
                  {content.roleTitle}
                </p>
              </div>
            </Link>

            <p className="mb-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {isPower
                ? "B.E. Mechanical Engineering graduate pursuing PGDC in Power Plant Engineering at NPTI SR, Neyveli. Open to power plant & mechanical roles."
                : "Full Stack Developer building clean, responsive web applications with React, Java, Python, MySQL, and GenAI APIs."}
            </p>

            {/* Quick Domain Switch */}
            <button
              type="button"
              onClick={() => setDomain(isPower ? "it" : "power")}
              className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
            >
              {isPower ? (
                <>
                  <Code2 className="h-3.5 w-3.5" />
                  Switch to IT / Software View
                </>
              ) : (
                <>
                  <Flame className="h-3.5 w-3.5" />
                  Switch to Power Plant View
                </>
              )}
            </button>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Pages
            </h3>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="w-fit text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href="mailto:arunkumar2003128@gmail.com"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <span className="break-all">arunkumar2003128@gmail.com</span>
                </a>
              </li>
              {isPower && (
                <li>
                  <a
                    href="tel:+919363619476"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-primary"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-primary" />
                    <span>+91 9363619476</span>
                  </a>
                </li>
              )}
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <span>Cuddalore, Tamil Nadu, India</span>
              </li>
            </ul>
          </div>

          {/* Social Column */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Connect
            </h3>
            <div className="flex flex-col gap-2.5">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  <span className="rounded-lg border border-border bg-background p-1.5 transition-colors group-hover:border-primary/40">
                    <link.icon className="h-3.5 w-3.5" />
                  </span>
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p className="flex items-center gap-1">
            © {new Date().getFullYear()} Arunkumar S · Built with{" "}
            <Heart className="h-3.5 w-3.5 fill-primary text-primary" /> React &
            Tailwind
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
