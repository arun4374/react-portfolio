import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageTransition } from "@/components/layout/PageTransition";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useDomain } from "@/context/DomainContext";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const Skills = () => {
  const { domain, isPower, setDomain } = useDomain();
  const data = PORTFOLIO_DATA[domain].skills;

  const totalSkills = data.categories.reduce(
    (sum, category) => sum + category.skills.length,
    0
  );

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
              {totalSkills} competencies across {data.categories.length} core
              areas. {data.subtitle}
            </p>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {data.categories.map((category, categoryIndex) => (
              <AnimatedSection key={category.title} delay={categoryIndex * 0.08}>
                <SpotlightCard
                  hoverY={-3}
                  className="flex h-full flex-col p-6 card-shadow sm:p-8"
                >
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="rounded-xl bg-primary/10 p-3 text-primary transition-transform duration-300 group-hover:scale-105">
                        <category.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
                          {category.title}
                        </h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {category.description}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-border bg-muted/40 px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                      {category.skills.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {category.skills.map((skill) => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ y: -2, scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 360, damping: 24 }}
                        className="group/skill flex items-center gap-3 rounded-xl border border-border/80 bg-muted/20 p-3.5 transition-colors duration-200 hover:border-primary/40 hover:bg-primary/5"
                      >
                        <div className="rounded-lg bg-primary/10 p-2 text-primary transition-colors duration-200 group-hover/skill:bg-primary group-hover/skill:text-primary-foreground">
                          <skill.icon className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-medium">{skill.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </SpotlightCard>
              </AnimatedSection>
            ))}
          </div>

          {/* Bottom Banner */}
          <AnimatedSection className="mt-14" delay={0.15}>
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-primary/20 bg-card p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="max-w-xl">
                <p className="mb-1.5 font-mono text-xs font-medium uppercase tracking-wider text-primary">
                  {data.bannerEyebrow}
                </p>
                <h2 className="mb-2 text-xl font-semibold">
                  {data.bannerTitle}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {data.bannerSubtitle}
                </p>
              </div>
              {isPower ? (
                <Button
                  className="gradient-bg shrink-0 gap-2 text-primary-foreground"
                  onClick={() => setDomain("it")}
                >
                  View IT Skills
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Link to="/projects" className="shrink-0">
                  <Button className="gradient-bg gap-2 text-primary-foreground">
                    Browse Projects
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </PageTransition>
  );
};

export default Skills;
