export function Footer() {
    return (
        <footer className="relative z-10 border-t border-border/30 bg-card/30 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
                <p className="text-xs text-muted-foreground">
                    © {new Date().getFullYear()}{" "}
                    <span className="font-medium text-foreground/70">Sindhi Sentiment Labeler</span>
                    . Built for NLP research.
                </p>
                <div className="flex items-center gap-4">
                    <a
                        href="/keyman-setup.mbsindhi.exe"
                        download
                        className="text-xs text-muted-foreground hover:text-primary transition-colors"
                    >
                        Download Keyboard
                    </a>
                    <span className="text-border">|</span>
                    <span className="text-[10px] text-muted-foreground/60 font-mono">v1.0</span>
                </div>
            </div>
        </footer>
    );
}
