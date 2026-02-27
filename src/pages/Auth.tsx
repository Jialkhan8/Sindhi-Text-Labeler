import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Spinner } from "@/components/Spinner";
import { LogIn, UserPlus, Languages, Tag, Download as DownloadIcon } from "lucide-react";

export default function Auth() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        toast.success("Check your email to confirm your account!");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      }
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: Languages,
      title: "Sindhi NLP",
      desc: "Purpose-built for Sindhi language sentiment analysis",
    },
    {
      icon: Tag,
      title: "Hierarchical Labels",
      desc: "Three-tier emotion taxonomy: sentiment → primary → advanced",
    },
    {
      icon: DownloadIcon,
      title: "Export Anywhere",
      desc: "Download labeled data in CSV or JSON format",
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      <AnimatedBackground />

      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-4xl relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Left: Branding & Features */}
        <div className="opacity-0 animate-slide-up hidden lg:block">
          <h1 className="text-4xl font-bold mb-3 leading-tight">
            <span className="bg-gradient-to-r from-primary via-accent-foreground to-secondary bg-clip-text text-transparent">
              Sindhi Sentiment
            </span>
            <br />
            <span className="text-foreground">Labeler</span>
          </h1>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            A research tool for labeling Sindhi text with hierarchical sentiment and emotion categories.
            Build high-quality NLP datasets for the Sindhi language.
          </p>

          <div className="space-y-4">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="flex items-start gap-3 opacity-0 animate-slide-up"
                style={{ animationDelay: `${200 + i * 150}ms` }}
              >
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/10 mt-0.5">
                  <f.icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{f.title}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Auth Card */}
        <div className="opacity-0 animate-scale-in delay-100">
          {/* Mobile-only header */}
          <div className="text-center mb-8 lg:hidden">
            <h1 className="text-2xl font-bold mb-1">
              <span className="bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent">
                Sindhi Sentiment Labeler
              </span>
            </h1>
            <p className="text-sm text-muted-foreground">Label Sindhi text with hierarchical emotions</p>
          </div>

          <div className="glass-card glow-border rounded-2xl p-8">
            <p className="text-sm text-muted-foreground text-center mb-6">
              {isSignUp ? "Create your account to get started" : "Welcome back — sign in to continue"}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="h-11 bg-muted/30 border-border/50 focus:border-primary/50 transition-colors"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="h-11 bg-muted/30 border-border/50 focus:border-primary/50 transition-colors"
                />
              </div>
              <Button
                type="submit"
                className="w-full h-11 text-sm font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-primary/20"
                disabled={loading}
              >
                {loading ? (
                  <Spinner size="sm" />
                ) : isSignUp ? (
                  <UserPlus className="mr-2 h-4 w-4" />
                ) : (
                  <LogIn className="mr-2 h-4 w-4" />
                )}
                {loading ? "" : isSignUp ? "Create Account" : "Sign In"}
              </Button>
            </form>

            <div className="mt-5 pt-5 border-t border-border/50 text-center">
              <p className="text-sm text-muted-foreground">
                {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
                <button
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-primary font-semibold hover:underline transition-colors"
                >
                  {isSignUp ? "Sign In" : "Sign Up"}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
