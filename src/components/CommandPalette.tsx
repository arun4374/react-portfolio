import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "next-themes";
import {
  Code2,
  Copy,
  FileText,
  Flame,
  FolderGit2,
  Github,
  Home,
  Linkedin,
  Mail,
  Moon,
  Sun,
  User,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { useToast } from "@/hooks/use-toast";
import { useDomain } from "@/context/DomainContext";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

interface CommandPaletteProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const EMAIL = "arunkumar2003128@gmail.com";

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = open ?? internalOpen;
  const setIsOpen = onOpenChange ?? setInternalOpen;

  const navigate = useNavigate();
  const { resolvedTheme, setTheme } = useTheme();
  const { domain, setDomain } = useDomain();
  const { toast } = useToast();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen(!isOpen);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [isOpen, setIsOpen]);

  const runAction = (action: () => void) => {
    setIsOpen(false);
    action();
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      toast({
        title: "Email copied",
        description: EMAIL + " copied to clipboard.",
      });
    } catch {
      toast({
        variant: "destructive",
        title: "Copy failed",
        description: "Please copy manually: " + EMAIL,
      });
    }
  };

  return (
    <CommandDialog open={isOpen} onOpenChange={setIsOpen}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => runAction(() => navigate("/"))}>
            <Home className="mr-2 h-4 w-4 text-primary" />
            <span>Home</span>
          </CommandItem>
          <CommandItem onSelect={() => runAction(() => navigate("/about"))}>
            <User className="mr-2 h-4 w-4 text-primary" />
            <span>About</span>
          </CommandItem>
          <CommandItem onSelect={() => runAction(() => navigate("/projects"))}>
            <FolderGit2 className="mr-2 h-4 w-4 text-primary" />
            <span>Projects</span>
          </CommandItem>
          <CommandItem onSelect={() => runAction(() => navigate("/skills"))}>
            <Code2 className="mr-2 h-4 w-4 text-primary" />
            <span>Skills</span>
          </CommandItem>
          <CommandItem onSelect={() => runAction(() => navigate("/contact"))}>
            <Mail className="mr-2 h-4 w-4 text-primary" />
            <span>Contact</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Quick Actions">
          <CommandItem
            onSelect={() =>
              runAction(() => setDomain(domain === "it" ? "power" : "it"))
            }
          >
            {domain === "it" ? (
              <Flame className="mr-2 h-4 w-4 text-primary" />
            ) : (
              <Code2 className="mr-2 h-4 w-4 text-primary" />
            )}
            <span>
              Switch to{" "}
              {domain === "it"
                ? "Power Plant Engineer"
                : "IT / Software Developer"}{" "}
              View
            </span>
          </CommandItem>
          <CommandItem onSelect={() => runAction(copyEmail)}>
            <Copy className="mr-2 h-4 w-4" />
            <span>Copy Email Address</span>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runAction(() =>
                window.open(
                  PORTFOLIO_DATA[domain].resumeUrl,
                  "_blank",
                  "noopener,noreferrer"
                )
              )
            }
          >
            <FileText className="mr-2 h-4 w-4" />
            <span>Open Resume (PDF)</span>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runAction(() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              )
            }
          >
            {resolvedTheme === "dark" ? (
              <Sun className="mr-2 h-4 w-4" />
            ) : (
              <Moon className="mr-2 h-4 w-4" />
            )}
            <span>Toggle {resolvedTheme === "dark" ? "Light" : "Dark"} Theme</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Social">
          <CommandItem
            onSelect={() =>
              runAction(() =>
                window.open(
                  "https://github.com/arun4374",
                  "_blank",
                  "noopener,noreferrer"
                )
              )
            }
          >
            <Github className="mr-2 h-4 w-4" />
            <span>GitHub (@arun4374)</span>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runAction(() =>
                window.open(
                  "https://linkedin.com/in/arunkumars4374",
                  "_blank",
                  "noopener,noreferrer"
                )
              )
            }
          >
            <Linkedin className="mr-2 h-4 w-4" />
            <span>LinkedIn (in/arunkumars4374)</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
