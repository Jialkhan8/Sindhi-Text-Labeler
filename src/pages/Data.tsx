import { Navbar } from "@/components/Navbar";
import { SentenceTable } from "@/components/SentenceTable";
import { StatsCards } from "@/components/StatsCards";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Footer } from "@/components/Footer";

const Data = () => {
    return (
        <div className="min-h-screen bg-background relative flex flex-col">
            <AnimatedBackground />

            <Navbar />
            <main className="container mx-auto px-4 py-10 relative z-10 flex-1">
                <div className="text-center mb-8 opacity-0 animate-slide-up">
                    <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-2">
                        Labeled{" "}
                        <span className="bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent">
                            Data
                        </span>
                    </h1>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto">
                        View, manage, and export your labeled Sindhi sentences
                    </p>
                </div>

                <StatsCards />

                <div className="opacity-0 animate-slide-up delay-500">
                    <SentenceTable />
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Data;
