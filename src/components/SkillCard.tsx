import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface SkillCardProps {
  name: string;
  icon: LucideIcon;
  level: number;
  index: number;
}

export function SkillCard({ name, icon: Icon, index }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col items-center justify-center gap-4 p-6 bg-card border border-border rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 ease-in-out"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-50 transition-opacity duration-300 rounded-xl"></div>
      
      <div className="relative z-10 p-4 rounded-full bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
        <Icon className="h-8 w-8 transition-transform duration-300 group-hover:scale-110" />
      </div>
      
      <span className="relative z-10 font-semibold text-center text-sm">{name}</span>
    </motion.div>
  );
}
