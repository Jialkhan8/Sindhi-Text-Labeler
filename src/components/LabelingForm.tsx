import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import {
  Sentiment,
  getPrimaryEmotions,
  getAdvancedEmotions,
  hasAdvancedEmotions,
} from "@/lib/emotions";
import { Send, ChevronRight, CheckCircle2 } from "lucide-react";
import { Spinner } from "@/components/Spinner";

export function LabelingForm() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [sentence, setSentence] = useState("");
  const [sentiment, setSentiment] = useState<Sentiment | "">("");
  const [primaryEmotion, setPrimaryEmotion] = useState("");
  const [advancedEmotion, setAdvancedEmotion] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const primaryOptions = sentiment ? getPrimaryEmotions(sentiment as Sentiment) : [];
  const advancedOptions = primaryEmotion ? getAdvancedEmotions(primaryEmotion) : [];
  const showAdvanced = primaryEmotion && hasAdvancedEmotions(primaryEmotion);

  const mutation = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error("Not authenticated");
      if (!sentence.trim() || !sentiment || !primaryEmotion) {
        throw new Error("Please fill all required fields");
      }
      if (showAdvanced && !advancedEmotion) {
        throw new Error("Please select an advanced emotion");
      }

      const { error } = await supabase.from("labeled_sentences").insert({
        user_id: user.id,
        sentence: sentence.trim(),
        sentiment,
        primary_emotion: primaryEmotion,
        advanced_emotion: showAdvanced ? advancedEmotion : null,
      });

      if (error) throw error;
    },
    onSuccess: () => {
      setShowSuccess(true);
      toast.success("Sentence labeled successfully!");
      setSentence("");
      setSentiment("");
      setPrimaryEmotion("");
      setAdvancedEmotion("");
      queryClient.invalidateQueries({ queryKey: ["sentence-counts"] });
      queryClient.invalidateQueries({ queryKey: ["labeled-sentences"] });
      setTimeout(() => setShowSuccess(false), 2000);
    },
    onError: (err: Error) => {
      toast.error(err.message);
    },
  });

  const handleSentimentChange = (val: string) => {
    setSentiment(val as Sentiment);
    setPrimaryEmotion("");
    setAdvancedEmotion("");
  };

  const handlePrimaryChange = (val: string) => {
    setPrimaryEmotion(val);
    setAdvancedEmotion("");
  };

  const sentimentColors: Record<string, string> = {
    Positive: "text-success",
    Negative: "text-destructive",
    Neutral: "text-info",
  };

  const sentimentDotColors: Record<string, string> = {
    Positive: "bg-success",
    Negative: "bg-destructive",
    Neutral: "bg-info",
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="glass-card glow-border glass-card-hover rounded-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
        {/* Success overlay */}
        {showSuccess && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-fade-in">
            <div className="flex flex-col items-center gap-2">
              <CheckCircle2 className="h-12 w-12 text-success animate-scale-in" />
              <p className="text-sm font-medium text-success">Labeled Successfully!</p>
            </div>
          </div>
        )}

        {/* Sentence input */}
        <div className="space-y-2">
          <Label htmlFor="sentence" className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Sindhi Sentence
          </Label>
          <Textarea
            id="sentence"
            value={sentence}
            onChange={(e) => setSentence(e.target.value)}
            placeholder="هتي سنڌي جملو لکو..."
            className="sindhi-text min-h-[120px] text-xl resize-none rounded-xl border-border/50 bg-muted/20 focus:bg-muted/10 focus:border-primary/40 transition-all duration-200"
            dir="rtl"
          />
        </div>

        {/* Label flow breadcrumb */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wide flex-wrap">
            <span>Label Flow</span>
            {sentiment && (
              <>
                <ChevronRight className="h-3 w-3" />
                <span className="inline-flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${sentimentDotColors[sentiment]}`} />
                  <span className={`${sentimentColors[sentiment]} transition-colors`}>{sentiment}</span>
                </span>
              </>
            )}
            {primaryEmotion && (
              <>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground">{primaryEmotion}</span>
              </>
            )}
            {advancedEmotion && (
              <>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground">{advancedEmotion}</span>
              </>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Select value={sentiment} onValueChange={handleSentimentChange}>
              <SelectTrigger className="h-11 rounded-xl border-border/50 bg-muted/20 transition-colors hover:border-border">
                <SelectValue placeholder="Sentiment" />
              </SelectTrigger>
              <SelectContent>
                {(["Positive", "Neutral", "Negative"] as Sentiment[]).map((s) => (
                  <SelectItem key={s} value={s}>
                    <span className="inline-flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${sentimentDotColors[s]}`} />
                      {s}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={primaryEmotion}
              onValueChange={handlePrimaryChange}
              disabled={!sentiment}
            >
              <SelectTrigger className="h-11 rounded-xl border-border/50 bg-muted/20 transition-colors hover:border-border">
                <SelectValue placeholder="Primary Emotion" />
              </SelectTrigger>
              <SelectContent>
                {primaryOptions.map((e) => (
                  <SelectItem key={e} value={e}>
                    {e}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={advancedEmotion}
              onValueChange={setAdvancedEmotion}
              disabled={!showAdvanced}
            >
              <SelectTrigger className="h-11 rounded-xl border-border/50 bg-muted/20 transition-colors hover:border-border">
                <SelectValue placeholder={showAdvanced ? "Advanced Emotion" : "N/A"} />
              </SelectTrigger>
              <SelectContent>
                {advancedOptions.map((e) => (
                  <SelectItem key={e} value={e}>
                    {e}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          onClick={() => mutation.mutate()}
          disabled={mutation.isPending}
          className="w-full h-12 text-sm font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-primary/20"
          size="lg"
        >
          {mutation.isPending ? (
            <Spinner size="sm" />
          ) : (
            <Send className="mr-2 h-4 w-4" />
          )}
          {mutation.isPending ? "Submitting..." : "Submit Label"}
        </Button>
      </div>
    </div>
  );
}
