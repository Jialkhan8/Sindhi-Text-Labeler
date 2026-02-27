export function AnimatedBackground() {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
            {/* Primary floating orbs */}
            <div className="absolute top-[8%] right-[-8%] w-[420px] h-[420px] rounded-full bg-primary/8 blur-[100px] animate-float" />
            <div className="absolute bottom-[12%] left-[-6%] w-[350px] h-[350px] rounded-full bg-accent/15 blur-[90px] animate-float-delayed" />
            <div className="absolute top-[50%] left-[30%] w-[280px] h-[280px] rounded-full bg-secondary/6 blur-[80px] animate-drift" />

            {/* Subtle accent orbs */}
            <div className="absolute top-[25%] left-[60%] w-[200px] h-[200px] rounded-full bg-info/5 blur-[70px] animate-pulse-glow" />
            <div className="absolute bottom-[30%] right-[20%] w-[240px] h-[240px] rounded-full bg-success/5 blur-[80px] animate-float-slow" />

            {/* Dot grid overlay */}
            <div
                className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
                style={{
                    backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                }}
            />
        </div>
    );
}
