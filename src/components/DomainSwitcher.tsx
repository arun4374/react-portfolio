import { motion } from "framer-motion";
import { Code2, Flame } from "lucide-react";
import { useDomain, type PortfolioDomain } from "@/context/DomainContext";
import { cn } from "@/lib/utils";

const options: {
  id: PortfolioDomain;
  label: string;
  icon: typeof Code2;
}[] = [
  { id: "power", label: "Power", icon: Flame },
  { id: "it", label: "IT", icon: Code2 },
];

export function DomainSwitcher({ compact = false }: { compact?: boolean }) {
  const { domain, setDomain } = useDomain();

  return (
    <div
      role="group"
      aria-label="Switch portfolio domain"
      className={cn(
        "relative inline-flex items-center rounded-full border border-border bg-card/80 p-0.5 backdrop-blur-md",
        compact ? "h-9" : "h-9"
      )}
    >
      {options.map((option) => {
        const isActive = domain === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => setDomain(option.id)}
            aria-pressed={isActive}
            title={`Switch to ${option.id === "it" ? "IT / Software Developer" : "Power Plant Engineer"} portfolio`}
            className={cn(
              "relative inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold transition-colors",
              !compact && "px-3",
              isActive
                ? "text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {isActive && (
              <motion.span
                layoutId={compact ? "activeDomainMobile" : "activeDomainDesktop"}
                className="gradient-bg absolute inset-0 rounded-full shadow-sm"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <option.icon className="relative z-10 h-3.5 w-3.5" />
            <span className={cn("relative z-10", compact && "hidden sm:inline")}>
              {option.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
