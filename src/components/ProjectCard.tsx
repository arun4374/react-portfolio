import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Flame, Github, Lock, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ProjectCardProps {
  title: string;
  description: string;
  image?: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  index: number;
  lock?: boolean;
  featured?: boolean;
  tags?: string[];
  category?: string;
}

export function ProjectCard({
  title,
  description,
  image,
  techStack,
  githubUrl,
  liveUrl,
  index,
  lock = false,
  featured = false,
}: ProjectCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        onClick={() => setIsOpen(true)}
        className="group flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
      >
        <div className="relative h-48 overflow-hidden bg-muted">
          {featured && (
            <div className="absolute top-3 right-3 z-20">
              <Badge className="bg-primary text-primary-foreground hover:bg-primary font-semibold shadow-lg">Featured</Badge>
            </div>
          )}
          {image ? (
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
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
              <div className="relative flex flex-col items-center gap-2 text-primary">
                <div className="rounded-2xl border border-primary/25 bg-card/80 p-3.5 shadow-lg backdrop-blur-sm">
                  <Flame className="h-7 w-7" />
                </div>
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  Engineering Study
                </span>
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
            {lock ? (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="cursor-not-allowed" onClick={(e) => e.stopPropagation()}>
                      <Button variant="secondary" size="sm" className="gap-2 opacity-75 pointer-events-none" disabled>
                        <Lock className="h-4 w-4" />
                        <span>GitHub</span>
                      </Button>
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Private Repository</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            ) : (
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                <Button variant="secondary" size="sm" className="gap-2">
                  <Github className="h-4 w-4" />
                  GitHub
                </Button>
              </a>
            )}

            {liveUrl && (
              <a href={liveUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                <Button size="sm" className="gap-2 gradient-bg text-primary-foreground">
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </Button>
              </a>
            )}
          </div>
        </div>

        <div className="p-5 flex flex-col flex-grow">
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          <p className="text-muted-foreground text-sm mb-4 flex-grow line-clamp-3">
            {description}
          </p>

          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="font-medium bg-primary/10 text-primary hover:bg-primary/20 border-0"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </motion.div>

      {createPortal(
        <AnimatePresence>
          {isOpen && (
            <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              />
              <motion.div
                variants={{
                  hidden: { opacity: 0, scale: 0.95, y: 20 },
                  visible: { 
                    opacity: 1, 
                    scale: 1, 
                    y: 0,
                    transition: { 
                      duration: 0.3,
                      staggerChildren: 0.1,
                      delayChildren: 0.1
                    }
                  },
                  exit: { opacity: 0, scale: 0.95, y: 20 }
                }}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="relative w-full max-w-3xl bg-card border border-border rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 z-10 rounded-full bg-background/50 hover:bg-background/80 backdrop-blur-sm"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="h-5 w-5" />
                </Button>

                <div className="overflow-y-auto">
                  <motion.div 
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    className="relative h-56 sm:h-80 w-full bg-muted"
                  >
                    {image ? (
                      <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-primary/20 via-card to-primary/5">
                        <div className="relative flex flex-col items-center gap-3 text-primary">
                          <div className="rounded-2xl border border-primary/25 bg-card/80 p-5 shadow-lg backdrop-blur-sm">
                            <Flame className="h-10 w-10" />
                          </div>
                          <span className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Engineering Case Study
                          </span>
                        </div>
                      </div>
                    )}
                  </motion.div>

                  <div className="p-6">
                    <motion.h2 
                      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                      className="text-2xl font-bold mb-2"
                    >
                      {title}
                    </motion.h2>
                    <motion.div 
                      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                      className="flex flex-wrap gap-2 mb-6"
                    >
                    {techStack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="font-medium bg-primary/10 text-primary border-0"
                      >
                        {tech}
                      </Badge>
                    ))}
                    </motion.div>
                  
                    <motion.p 
                      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                      className="text-muted-foreground text-lg mb-8 leading-relaxed"
                    >
                      {description}
                    </motion.p>

                    <motion.div 
                      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                      className="flex items-center gap-4"
                    >
                    {lock ? (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="cursor-not-allowed">
                              <Button variant="secondary" className="gap-2 opacity-75 pointer-events-none" disabled>
                                <Lock className="h-4 w-4" />
                                <span>GitHub</span>
                              </Button>
                            </span>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Private Repository</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    ) : (
                      <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" className="gap-2">
                          <Github className="h-4 w-4" />
                          View Code
                        </Button>
                      </a>
                    )}

                    {liveUrl && (
                      <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                        <Button className="gap-2 gradient-bg text-primary-foreground">
                          <ExternalLink className="h-4 w-4" />
                          Live Demo
                        </Button>
                      </a>
                    )}
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
