export function Spinner({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
    const sizeClasses = {
        sm: "h-4 w-4 border-2",
        md: "h-8 w-8 border-[3px]",
        lg: "h-12 w-12 border-4",
    };

    return (
        <div className="flex items-center justify-center" role="status" aria-label="Loading">
            <div
                className={`${sizeClasses[size]} rounded-full border-muted-foreground/20 border-t-primary animate-spin`}
            />
        </div>
    );
}
