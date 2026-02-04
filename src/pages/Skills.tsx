import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Palette,
  Terminal,
  GitBranch,
  Box,  
  FileCode,
  Cloud,
  Power
} from "lucide-react";

import { PageTransition } from "@/components/layout/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedSection } from "@/components/AnimatedSection";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Java", icon: Terminal },
      { name: "Python", icon: Code2 },
      { name: "JavaScript", icon: FileCode },
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML", icon: FileCode },
      { name: "CSS", icon: Palette },
      { name: "React.js", icon: Code2 },
      { name: "Tailwind CSS", icon: Palette },
      { name: "Bootstrap", icon: Box },
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "MySQL", icon: Database },
      { name: "REST APIs", icon: Cloud },
      { name: "Spring Boot", icon: Power },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git & GitHub", icon: GitBranch },
      { name: "Docker", icon: Box },
      { name: "Postman", icon: Cloud },
      { name: "Linux", icon: Terminal },
    ],
  },
];

const Skills = () => {
  return (
    <PageTransition>
      <main className="pt-24 pb-16">
        <div className="container">
          <SectionHeading
            title="Skills"
            subtitle="Technologies and tools I use to build real-world applications"
          />

          <div className="space-y-12 max-w-4xl mx-auto">
            {skillCategories.map((category, categoryIndex) => (
              <AnimatedSection key={category.title} delay={categoryIndex * 0.1}>
                <h3 className="text-xl font-semibold mb-6 text-center md:text-left">
                  {category.title}
                </h3>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02, translateY: -2 }}
                      className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-lg transition-all duration-300 group"
                    >
                      <div className="p-2.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                        <skill.icon className="h-5 w-5" />
                      </div>
                      <span className="font-medium">{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </main>
    </PageTransition>
  );
};

export default Skills;
