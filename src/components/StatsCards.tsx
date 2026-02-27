import { useSentenceCounts } from "@/hooks/useSentenceCounts";
import { TrendingUp, TrendingDown, Minus, BarChart3 } from "lucide-react";

export function StatsCards() {
    const { data: counts, isLoading } = useSentenceCounts();

    const cards = [
        {
            label: "Total Sentences",
            value: counts?.total ?? 0,
            icon: BarChart3,
            color: "from-primary/20 to-primary/5",
            iconColor: "text-primary",
            borderColor: "border-primary/20",
        },
        {
            label: "Positive",
            value: counts?.positive ?? 0,
            icon: TrendingUp,
            color: "from-success/20 to-success/5",
            iconColor: "text-success",
            borderColor: "border-success/20",
        },
        {
            label: "Negative",
            value: counts?.negative ?? 0,
            icon: TrendingDown,
            color: "from-destructive/20 to-destructive/5",
            iconColor: "text-destructive",
            borderColor: "border-destructive/20",
        },
        {
            label: "Neutral",
            value: counts?.neutral ?? 0,
            icon: Minus,
            color: "from-info/20 to-info/5",
            iconColor: "text-info",
            borderColor: "border-info/20",
        },
    ];

    const total = counts?.total ?? 0;

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl mx-auto mb-8">
            {cards.map((card, i) => (
                <div
                    key={card.label}
                    className={`
            glass-card rounded-xl p-4 sm:p-5 border ${card.borderColor}
            opacity-0 animate-slide-up
            transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5
          `}
                    style={{ animationDelay: `${i * 100}ms` }}
                >
                    <div className="flex items-start justify-between mb-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${card.color}`}>
                            <card.icon className={`h-4 w-4 ${card.iconColor}`} />
                        </div>
                        {total > 0 && card.label !== "Total Sentences" && (
                            <span className="text-[10px] font-mono text-muted-foreground bg-muted/50 px-1.5 py-0.5 rounded">
                                {Math.round((card.value / total) * 100)}%
                            </span>
                        )}
                    </div>
                    {isLoading ? (
                        <div className="space-y-2">
                            <div className="h-7 bg-muted/60 rounded-md w-12 animate-pulse" />
                            <div className="h-3 bg-muted/40 rounded w-20 animate-pulse" />
                        </div>
                    ) : (
                        <>
                            <p className="text-2xl sm:text-3xl font-bold tabular-nums text-foreground">
                                {card.value}
                            </p>
                            <p className="text-[11px] font-medium text-muted-foreground mt-0.5">{card.label}</p>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}
