import { motion, Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Flame,
  Github,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageTransition } from "@/components/layout/PageTransition";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SpotlightCard } from "@/components/SpotlightCard";
import { PowerCalculator } from "@/components/PowerCalculator";
import { useDomain } from "@/context/DomainContext";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const socialLinks = [
  { icon: Github, href: "https://github.com/arun4374", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/arunkumars4374",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:arunkumar2003128@gmail.com", label: "Email" },
];

const Home = () => {
  const { domain, setDomain, isPower } = useDomain();
  const data = PORTFOLIO_DATA[domain];
  const featuredProjects = data.projects.items
    .filter((item) => item.featured)
    .slice(0, 3);

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20">
        {/* Lightweight Static Gradient & Grid Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,hsl(var(--primary)/0.14),transparent_42%),radial-gradient(circle_at_85%_75%,hsl(var(--primary)/0.1),transparent_40%)]" />
          <div
            className="absolute inset-0 opacity-[0.28] dark:opacity-[0.16]"
            style={{
              backgroundImage:
                "linear-gradient(to right, hsl(var(--border)/0.45) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)/0.45) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage:
                "radial-gradient(ellipse 80% 70% at 50% 40%, black 35%, transparent 100%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent" />
        </div>

        <div className="container relative z-10">
          <div
            key={domain}
            className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10"
          >
            {/* Left Content */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-center lg:col-span-7 lg:text-left"
            >
              <motion.div
                variants={itemVariants}
                className="mb-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary sm:text-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                  </span>
                  {data.home.availability}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur-sm sm:text-sm">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  {data.home.location}
                </span>
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="mb-3 font-mono text-sm font-medium text-primary"
              >
                {data.home.eyebrow}
              </motion.p>

              <motion.h1
                variants={itemVariants}
                className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-[4.15rem] lg:leading-[1.08]"
              >
                {data.home.headlinePrefix}
                <span className="gradient-text">
                  {data.home.headlineHighlight}
                </span>
                {data.home.headlineSuffix}
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0"
              >
                {data.home.bio}
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
              >
                <Link to="/projects" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="gradient-bg w-full gap-2 px-7 text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5 sm:w-auto"
                  >
                    {isPower ? "View Plant Studies" : "View Projects"}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>

                <a
                  href={data.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full gap-2 border-border bg-card/60 px-7 backdrop-blur-sm transition-transform hover:-translate-y-0.5 sm:w-auto"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume
                  </Button>
                </a>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
              >
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Connect
                </span>
                <span className="h-px w-8 bg-border" />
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
                    className="rounded-lg border border-border bg-card/70 p-2 text-muted-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                  >
                    <link.icon className="h-4 w-4" />
                  </a>
                ))}

                <button
                  type="button"
                  onClick={() => setDomain(isPower ? "it" : "power")}
                  className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                >
                  {isPower ? "Switch to IT view" : "Switch to Power Plant view"}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            </motion.div>

            {/* Right Interactive-Style Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
            >
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-xl card-shadow transition-shadow duration-300 hover:glow-shadow">
                {/* Window Header */}
                <div className="flex items-center justify-between border-b border-border/80 bg-muted/40 px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                    <Terminal className="h-3.5 w-3.5 text-primary" />
                    {data.home.cardFilename}
                  </span>
                  <span className="h-2.5 w-10" aria-hidden="true" />
                </div>

                {/* Staggered Code Snippet */}
                <div className="p-5 font-mono text-[13px] leading-6 sm:p-6 sm:text-sm sm:leading-7">
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.35 }}
                    className="text-muted-foreground"
                  >
                    <span className="text-primary">const</span>{" "}
                    <span className="text-foreground">
                      {data.home.cardObjectName}
                    </span>{" "}
                    = {"{"}
                  </motion.div>
                  {data.home.codeLines.map((line, idx) => (
                    <motion.div
                      key={line.key}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.38 + idx * 0.07,
                        duration: 0.35,
                        ease: "easeOut",
                      }}
                      className="pl-4"
                    >
                      <span className="text-muted-foreground">{line.key}:</span>{" "}
                      <span
                        className={
                          line.highlight
                            ? "font-semibold text-primary"
                            : isPower
                              ? "text-amber-600 dark:text-amber-400"
                              : "text-emerald-600 dark:text-emerald-400"
                        }
                      >
                        {line.value}
                      </span>
                      ,
                    </motion.div>
                  ))}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.85, duration: 0.35 }}
                    className="text-muted-foreground"
                  >
                    {"};"}
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-primary align-baseline"
                    />
                  </motion.div>
                </div>

                {/* Card Footer Metrics */}
                <div className="grid grid-cols-3 divide-x divide-border border-t border-border/80 bg-muted/25 text-center">
                  {data.home.metrics.map((metric) => (
                    <div key={metric.label} className="px-3 py-3.5">
                      <p
                        className={`text-lg font-bold ${
                          metric.accent ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {metric.value}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Infinite Core Tech Marquee */}
      <section className="overflow-hidden border-y border-border/70 bg-muted/20 py-5">
        <div
          className="relative flex"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div className="animate-marquee flex w-max shrink-0 items-center gap-3 pr-3">
            {[...data.home.marqueeStack, ...data.home.marqueeStack].map(
              (item, idx) => (
                <span
                  key={`${domain}-${item}-${idx}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-foreground/90 transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <AnimatedSection className="py-20 lg:py-24">
        <div className="container">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                {data.home.featuredSubtitle}
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {data.home.featuredTitle}
              </h2>
            </div>
            <Link to="/projects">
              <Button
                variant="ghost"
                className="gap-1.5 px-0 text-primary hover:bg-transparent hover:text-primary/80"
              >
                View all
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={`${domain}-${project.title}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <SpotlightCard className="flex h-full flex-col card-shadow hover:glow-shadow">
                  <article className="flex h-full flex-col">
                    <div className="relative h-48 overflow-hidden bg-muted">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-primary/20 via-card to-primary/5">
                          <div
                            className="absolute inset-0 opacity-30"
                            style={{
                              backgroundImage:
                                "linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)",
                              backgroundSize: "28px 28px",
                            }}
                          />
                          <div className="relative rounded-2xl border border-primary/25 bg-card/80 p-3.5 text-primary shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                            <Flame className="h-7 w-7" />
                          </div>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-background/75 via-transparent to-transparent" />
                      {project.category && (
                        <Badge className="absolute left-3 top-3 border-0 bg-background/85 text-foreground backdrop-blur-sm hover:bg-background/90">
                          {project.category}
                        </Badge>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="mb-2 text-lg font-semibold tracking-tight transition-colors group-hover:text-primary">
                        {project.title}
                      </h3>
                      <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>

                      <div className="mb-5 flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 4).map((item) => (
                          <Badge
                            key={item}
                            variant="secondary"
                            className="border-0 bg-primary/10 text-[11px] font-medium text-primary hover:bg-primary/15"
                          >
                            {item}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center justify-between border-t border-border/70 pt-4 text-sm">
                        {project.lock ? (
                          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Lock className="h-3.5 w-3.5" />
                            {isPower ? "Internal Study" : "Private repo"}
                          </span>
                        ) : (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <Github className="h-3.5 w-3.5" />
                            Source code
                          </a>
                        )}

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-primary transition-colors hover:text-primary/80"
                          >
                            Live demo
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </a>
                        ) : (
                          <Link
                            to="/projects"
                            className="inline-flex items-center gap-1 font-medium text-primary transition-colors hover:text-primary/80"
                          >
                            Details
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* What I Focus On */}
      <AnimatedSection className="border-t border-border/70 bg-muted/15 py-20 lg:py-24">
        <div className="container">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-primary">
              {data.home.focusEyebrow}
            </p>
            <h2 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
              {data.home.focusTitle}
            </h2>
            <p className="text-muted-foreground">{data.home.focusSubtitle}</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.home.focusAreas.map((area, index) => (
              <motion.div
                key={`${domain}-${area.title}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
              >
                <SpotlightCard className="h-full p-6 hover:card-shadow">
                  <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary transition-transform duration-300 group-hover:scale-110">
                    <area.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 font-semibold">{area.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {area.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Interactive Power Plant Calculator (Power mode only) */}
      {isPower && (
        <AnimatedSection className="pb-20">
          <div className="container">
            <PowerCalculator />
          </div>
        </AnimatedSection>
      )}

      {/* Bottom CTA */}
      <AnimatedSection className="py-20">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card p-8 text-center sm:p-12 lg:p-16">
            <div className="pointer-events-none absolute inset-0 gradient-hero-bg opacity-80" />
            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-primary">
                {data.home.ctaEyebrow}
              </p>
              <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {data.home.ctaTitle}
              </h2>
              <p className="mb-8 text-muted-foreground sm:text-lg">
                {data.home.ctaSubtitle}
              </p>
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="gradient-bg w-full gap-2 px-8 text-primary-foreground sm:w-auto"
                  >
                    Get in Touch
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a
                  href="mailto:arunkumar2003128@gmail.com"
                  className="w-full sm:w-auto"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full gap-2 px-8 sm:w-auto"
                  >
                    <Mail className="h-4 w-4" />
                    Email Me
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </PageTransition>
  );
};

export default Home;
