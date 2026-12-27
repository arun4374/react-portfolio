import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FolderGit2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTransition } from "@/components/layout/PageTransition";
import { ProjectCard } from "@/components/ProjectCard";
import { useDomain } from "@/context/DomainContext";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const Projects = () => {
  const { domain } = useDomain();
  const data = PORTFOLIO_DATA[domain].projects;
  const [filter, setFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    setFilter("All");
    setVisibleCount(6);
  }, [domain]);

  const filteredProjects = data.items.filter((project) => {
    if (filter === "All") return true;
    if (filter === "Featured") return project.featured;
    if (filter === "React") {
      return (
        project.techStack.some((t) => t.toLowerCase() === "react") ||
        project.tags?.includes("React")
      );
    }
    return project.tags?.includes(filter);
  });

  const visibleProjects = filteredProjects.slice(0, visibleCount);

  const handleFilterChange = (category: string) => {
    setFilter(category);
    setVisibleCount(6);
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
            className="mx-auto mb-12 max-w-3xl text-center"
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

          {/* Filter Bar */}
          <div className="mb-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-card/70 p-4 backdrop-blur-sm md:flex-row">
            <div className="flex flex-wrap justify-center gap-1.5 md:justify-start">
              {data.categories.map((category) => {
                const isActive = filter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleFilterChange(category)}
                    className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeProjectFilter"
                        className="gradient-bg absolute inset-0 rounded-full shadow-sm"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1 font-mono text-xs text-muted-foreground">
              <FolderGit2 className="h-3.5 w-3.5 text-primary" />
              {filteredProjects.length}{" "}
              {filteredProjects.length === 1 ? "item" : "items"}
            </span>
          </div>

          {/* Animated Grid */}
          {visibleProjects.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project, index) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.25,
                      delay: Math.min(index * 0.03, 0.15),
                    }}
                  >
                    <ProjectCard {...project} index={index} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-card p-12 text-center">
              <p className="mb-3 text-muted-foreground">{data.emptyText}</p>
              <Button variant="outline" onClick={() => handleFilterChange("All")}>
                Show all
              </Button>
            </div>
          )}

          {/* Load More */}
          {visibleCount < filteredProjects.length && (
            <div className="mt-12 flex justify-center">
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8"
                onClick={() => setVisibleCount((prev) => prev + 6)}
              >
                Load More ({filteredProjects.length - visibleCount} remaining)
              </Button>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default Projects;
