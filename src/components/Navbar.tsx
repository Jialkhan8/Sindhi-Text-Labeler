import { useSentenceCounts } from "@/hooks/useSentenceCounts";
import { useAuth } from "@/hooks/useAuth";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { LogOut, Download, PenLine, Database } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export function Navbar() {
  const { data: counts } = useSentenceCounts();
  const { signOut } = useAuth();
  const location = useLocation();

  const stats = [
    { label: "Total", value: counts?.total ?? 0 },
    { label: "Positive", value: counts?.positive ?? 0, className: "text-success" },
    { label: "Negative", value: counts?.negative ?? 0, className: "text-destructive" },
    { label: "Neutral", value: counts?.neutral ?? 0, className: "text-info" },
  ];

  const navLinks = [
    { to: "/", label: "Label", icon: PenLine },
    { to: "/data", label: "Data", icon: Database },
  ];

  return (
    <nav className="border-b border-border/50 bg-card/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        {/* Left: Brand + Nav Links */}
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-bold tracking-tight">
            <span className="bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent">
              Sindhi Text Labeler
            </span>
          </h1>

          <div className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`
                    flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200
                    ${isActive
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                    }
                  `}
                >
                  <link.icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{link.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1">
          <a
            href="/keyman-setup.mbsindhi.exe"
            download="keyman-setup.mbsindhi.exe"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-all duration-200 border border-transparent hover:border-border/30"
            title="Download Sindhi Keyboard"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Download Sindhi Keyboard</span>
          </a>
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={signOut}
            aria-label="Sign out"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Mobile stats */}
      <div className="md:hidden flex justify-around border-t border-border/30 px-4 py-2 bg-muted/20">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className={`text-sm font-bold tabular-nums ${s.className ?? "text-foreground"}`}>
              {s.value}
            </p>
            <p className="text-[9px] font-medium text-muted-foreground uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>
    </nav>
  );
}
