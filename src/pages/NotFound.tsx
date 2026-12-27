import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, FolderGit2 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageTransition } from "@/components/layout/PageTransition";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <PageTransition>
      <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-6 pt-20 pb-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.12),transparent_50%)]" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 max-w-lg text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 font-mono text-xs font-medium text-primary">
            Error 404
          </span>
          <h1 className="mb-3 text-7xl font-bold tracking-tight sm:text-8xl">
            <span className="gradient-text">404</span>
          </h1>
          <h2 className="mb-3 text-2xl font-semibold tracking-tight">
            Page not found
          </h2>
          <p className="mb-8 text-muted-foreground">
            The route{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
              {location.pathname}
            </code>{" "}
            doesn't exist or may have been moved.
          </p>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="gradient-bg w-full gap-2 text-primary-foreground sm:w-auto"
              >
                <ArrowLeft className="h-4 w-4" />
                Return Home
              </Button>
            </Link>
            <Link to="/projects" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="w-full gap-2 sm:w-auto"
              >
                <FolderGit2 className="h-4 w-4" />
                View Projects
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default NotFound;
