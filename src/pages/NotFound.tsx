import { Link } from "react-router-dom";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background relative overflow-hidden">
      <AnimatedBackground />
      <div className="text-center relative z-10 opacity-0 animate-scale-in px-4">
        <h1 className="mb-2 text-8xl sm:text-9xl font-bold bg-gradient-to-r from-primary via-accent-foreground to-secondary bg-clip-text text-transparent">
          404
        </h1>
        <p className="mb-2 text-xl font-semibold text-foreground">Page not found</p>
        <p className="mb-8 text-sm text-muted-foreground max-w-xs mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 group"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
