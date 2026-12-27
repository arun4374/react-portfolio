import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Sparkles,
  User,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageTransition } from "@/components/layout/PageTransition";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useDomain } from "@/context/DomainContext";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const About = () => {
  const { domain } = useDomain();
  const domainData = PORTFOLIO_DATA[domain];
  const data = domainData.about;

  const quickFacts = [
    { label: "Location", value: "Cuddalore, Tamil Nadu, India", icon: MapPin },
    { label: "Role", value: data.snapshotRole, icon: User },
    { label: "Focus", value: data.snapshotFocus, icon: Sparkles },
    { label: "Email", value: "arunkumar2003128@gmail.com", icon: Mail },
  ];

  return (
    <PageTransition>
      <div className="pt-28 pb-20">
        <div key={domain} className="container">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-16 max-w-3xl text-center"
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

          {/* Intro + Quick Facts */}
          <AnimatedSection className="mb-20">
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="rounded-2xl border border-border bg-card p-6 card-shadow sm:p-8 lg:col-span-7">
                <h2 className="mb-5 text-xl font-semibold tracking-tight sm:text-2xl">
                  Background
                </h2>
                <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                  {data.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-border/70 pt-6">
                  <Link to="/projects">
                    <Button className="gradient-bg gap-2 text-primary-foreground">
                      Explore Projects
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <a href={domainData.resumeUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="gap-2">
                      <Download className="h-4 w-4" />
                      Download Resume
                    </Button>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 card-shadow sm:p-8 lg:col-span-5">
                <div className="mb-5 flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Snapshot</h2>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Open to work
                  </span>
                </div>

                <div className="space-y-4">
                  {quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-start gap-3.5 rounded-xl border border-border/70 bg-muted/25 p-3.5"
                    >
                      <div className="rounded-lg bg-primary/10 p-2 text-primary">
                        <fact.icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          {fact.label}
                        </p>
                        <p className="truncate text-sm font-medium text-foreground">
                          {fact.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Interests */}
          <AnimatedSection className="mb-20" delay={0.1}>
            <div className="mb-10 text-center">
              <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-primary">
                {"// Focus Areas"}
              </p>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {data.interestsTitle}
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data.interests.map((interest, index) => (
                <motion.div
                  key={interest.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <SpotlightCard className="h-full p-6 hover:card-shadow">
                    <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary transition-transform duration-300 group-hover:scale-110">
                      <interest.icon className="h-5 w-5" />
                    </div>
                    <h3 className="mb-2 font-semibold">{interest.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {interest.description}
                    </p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>

          {/* Timeline */}
          <AnimatedSection className="mb-20" delay={0.12}>
            <div className="mb-10 text-center">
              <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-primary">
                {"// Milestones"}
              </p>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {data.timelineTitle}
              </h2>
            </div>

            <div className="relative mx-auto max-w-3xl space-y-6 border-l-2 border-border pl-6 sm:pl-8">
              {data.timeline.map((item, idx) => (
                <motion.div
                  key={`${domain}-${item.title}`}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.08, duration: 0.4 }}
                  className="relative rounded-2xl border border-border bg-card p-5 card-shadow transition-colors hover:border-primary/40 sm:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="gradient-bg absolute -left-[33px] top-6 h-3.5 w-3.5 rounded-full ring-4 ring-background sm:-left-[41px]"
                  />
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-primary">
                      {item.period}
                    </span>
                    <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mb-2 text-sm font-medium text-muted-foreground">
                    {item.organization}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>

          {/* Tech Stack */}
          <AnimatedSection delay={0.15}>
            <div className="rounded-3xl border border-border bg-card p-6 card-shadow sm:p-10">
              <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-primary">
                    {"// Toolbox"}
                  </p>
                  <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {data.toolboxTitle}
                  </h2>
                </div>
                <Link to="/skills">
                  <Button
                    variant="ghost"
                    className="gap-1.5 px-0 text-primary hover:bg-transparent hover:text-primary/80"
                  >
                    See all skills
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {data.stackGroups.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-2xl border border-border/70 bg-muted/20 p-5"
                  >
                    <h3 className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {group.label}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((tech) => (
                        <span
                          key={tech.name}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-transform hover:scale-105 ${tech.color}`}
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </PageTransition>
  );
};

export default About;
