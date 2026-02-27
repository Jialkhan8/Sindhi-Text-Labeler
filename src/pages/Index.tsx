import { Navbar } from "@/components/Navbar";
import { LabelingForm } from "@/components/LabelingForm";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative flex flex-col">
      <AnimatedBackground />

      <Navbar />
      <main className="container mx-auto px-4 py-10 relative z-10 flex-1">
        <div className="text-center mb-10 opacity-0 animate-slide-up">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-2">
            Sentiment{" "}
            <span className="bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent">
              Labeler
            </span>
          </h1>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Enter a Sindhi sentence and assign hierarchical sentiment labels
          </p>
        </div>
        <div className="opacity-0 animate-slide-up delay-200">
          <LabelingForm />
        </div>

        {/* Quick link to data page */}
        <div className="text-center mt-8 opacity-0 animate-slide-up delay-400">
          <Link
            to="/data"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
          >
            View your labeled data
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
