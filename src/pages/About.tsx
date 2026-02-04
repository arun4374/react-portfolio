import { motion } from "framer-motion";
import { Code2, Database, Cloud, Brain } from "lucide-react";
import { PageTransition } from "@/components/layout/PageTransition";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionHeading } from "@/components/SectionHeading";

const techStack = [
  { name: "Java", color: "bg-orange-500/10 text-orange-600 dark:text-orange-400" },
  { name: "Python", color: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400" },
  { name: "JavaScript", color: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
  { name: "React.js", color: "bg-sky-500/10 text-sky-600 dark:text-sky-400" },
  { name: "Tailwind CSS", color: "bg-teal-500/10 text-teal-600 dark:text-teal-400" },
  { name: "Bootstrap", color: "bg-purple-500/10 text-purple-600 dark:text-purple-400" },
  { name: "MySQL", color: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
  { name: "Docker", color: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400" },
  { name: "Git & GitHub", color: "bg-foreground/10 text-foreground" },
];

const interests = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description: "Building complete web applications from frontend to backend",
  },
  {
    icon: Database,
    title: "API & Backend Systems",
    description: "Designing secure and optimized REST APIs",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Exploring deployment, Docker, and cloud-based systems",
  },
  {
    icon: Brain,
    title: "AI Tools & Automation",
    description: "Using GenAI APIs to solve real-world problems",
  },
];

const About = () => {
  return (
    <PageTransition>
      <main className="pt-24 pb-16">
        <div className="container">
          <SectionHeading
            title="About Me"
            subtitle="A full stack developer focused on building practical and scalable solutions"
          />

          {/* Introduction */}
          <AnimatedSection className="max-w-3xl mx-auto mb-16">
            <div className="prose prose-lg dark:prose-invert mx-auto">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-lg text-muted-foreground leading-relaxed"
              >
                I'm Arunkumar S, a Full Stack Web Developer from Tamil Nadu, India.
                I have hands-on experience building real-world web applications
                using React.js, JavaScript, MySQL, and modern UI frameworks.
                I enjoy converting ideas into functional, user-friendly products.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-muted-foreground leading-relaxed mt-4"
              >
                I have worked on projects like a Student Management System and an
                AI-based Career Assistant Platform, where I applied full stack
                development, REST APIs, and GenAI tools to improve efficiency and
                user engagement. I constantly explore new technologies and enjoy
                learning through building.
              </motion.p>
            </div>
          </AnimatedSection>

          {/* Journey / Interests */}
          <AnimatedSection className="mb-16" delay={0.1}>
            <h3 className="text-2xl font-bold text-center mb-8">What I’m Interested In</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {interests.map((interest, index) => (
                <motion.div
                  key={interest.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="p-6 bg-card border border-border rounded-xl text-center card-shadow hover:glow-shadow transition-all duration-300"
                >
                  <div className="inline-flex p-3 rounded-xl bg-primary/10 text-primary mb-4">
                    <interest.icon className="h-6 w-6" />
                  </div>
                  <h4 className="font-semibold mb-2">{interest.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {interest.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>

          {/* Tech Stack */}
          <AnimatedSection delay={0.2}>
            <h3 className="text-2xl font-bold text-center mb-8">Tech Stack</h3>
            <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
              {techStack.map((tech, index) => (
                <motion.span
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className={`px-4 py-2 rounded-full font-medium text-sm ${tech.color} transition-transform cursor-default`}
                >
                  {tech.name}
                </motion.span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </main>
    </PageTransition>
  );
};

export default About;
