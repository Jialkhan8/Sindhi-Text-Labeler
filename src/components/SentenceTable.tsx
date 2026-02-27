import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useLabeledSentences } from "@/hooks/useLabeledSentences";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, FileJson, FileSpreadsheet, Inbox } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { Link } from "react-router-dom";

function sentimentVariant(sentiment: string) {
  switch (sentiment) {
    case "Positive": return "bg-success/15 text-success border-success/20";
    case "Negative": return "bg-destructive/15 text-destructive border-destructive/20";
    default: return "bg-info/15 text-info border-info/20";
  }
}

function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function SentenceTable() {
  const { data: sentences = [], isLoading } = useLabeledSentences();
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("labeled_sentences")
        .delete()
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Sentence deleted");
      queryClient.invalidateQueries({ queryKey: ["labeled-sentences"] });
      queryClient.invalidateQueries({ queryKey: ["sentence-counts"] });
    },
    onError: () => toast.error("Failed to delete"),
  });

  const exportCSV = () => {
    if (!sentences.length) return;
    const headers = "Sentence,Sentiment,Primary Emotion,Advanced Emotion,Date\n";
    const rows = sentences.map((s) =>
      `"${s.sentence.replace(/"/g, '""')}","${s.sentiment}","${s.primary_emotion}","${s.advanced_emotion || ""}","${format(new Date(s.created_at), "yyyy-MM-dd HH:mm")}"`
    ).join("\n");
    downloadFile("\uFEFF" + headers + rows, "sindhi_labels.csv", "text/csv;charset=utf-8");
    toast.success("CSV downloaded");
  };

  const exportJSON = () => {
    if (!sentences.length) return;
    const data = sentences.map((s) => ({
      sentence: s.sentence,
      sentiment: s.sentiment,
      primary_emotion: s.primary_emotion,
      advanced_emotion: s.advanced_emotion,
      created_at: s.created_at,
    }));
    downloadFile(JSON.stringify(data, null, 2), "sindhi_labels.json", "application/json");
    toast.success("JSON downloaded");
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-4xl mx-auto">
        <div className="glass-card rounded-2xl p-8">
          <div className="h-6 bg-muted/60 rounded-lg w-48 mb-4 animate-pulse" />
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 bg-muted/40 rounded-lg animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="glass-card glow-border rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border/40">
          <div>
            <h3 className="text-base font-semibold text-foreground">
              Labeled Sentences
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {sentences.length} sentence{sentences.length !== 1 ? "s" : ""} in your dataset
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={exportCSV}
              disabled={!sentences.length}
              className="text-xs border-border/50 hover:border-border hover:bg-muted/40 transition-all"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 mr-1.5" />
              CSV
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={exportJSON}
              disabled={!sentences.length}
              className="text-xs border-border/50 hover:border-border hover:bg-muted/40 transition-all"
            >
              <FileJson className="h-3.5 w-3.5 mr-1.5" />
              JSON
            </Button>
          </div>
        </div>

        {/* Table or Empty State */}
        {sentences.length === 0 ? (
          <div className="py-16 px-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-muted/50 border border-border/30 mb-4">
              <Inbox className="h-8 w-8 text-muted-foreground/50" />
            </div>
            <h4 className="text-base font-semibold text-foreground mb-1">No data yet</h4>
            <p className="text-sm text-muted-foreground mb-4 max-w-xs mx-auto">
              Start labeling Sindhi sentences to build your dataset. They'll appear here.
            </p>
            <Link
              to="/"
              className="inline-flex items-center px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium transition-all hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
            >
              Start Labeling
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-border/30">
                  <TableHead className="w-[35%]">Sentence</TableHead>
                  <TableHead>Sentiment</TableHead>
                  <TableHead>Primary</TableHead>
                  <TableHead>Advanced</TableHead>
                  <TableHead className="w-[100px]">Date</TableHead>
                  <TableHead className="w-[50px]" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {sentences.map((s, i) => (
                  <TableRow
                    key={s.id}
                    className="border-border/20 transition-all duration-200 hover:bg-muted/20"
                  >
                    <TableCell className="sindhi-text text-base leading-relaxed max-w-[250px] truncate">
                      {s.sentence}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-xs font-medium ${sentimentVariant(s.sentiment)}`}>
                        {s.sentiment}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-foreground">{s.primary_emotion}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{s.advanced_emotion || "—"}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {format(new Date(s.created_at), "MMM d")}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"
                        onClick={() => deleteMutation.mutate(s.id)}
                        disabled={deleteMutation.isPending}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
}
