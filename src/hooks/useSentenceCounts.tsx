import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";

export interface SentenceCounts {
  total: number;
  positive: number;
  negative: number;
  neutral: number;
}

export function useSentenceCounts() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["sentence-counts", user?.id],
    queryFn: async (): Promise<SentenceCounts> => {
      if (!user) return { total: 0, positive: 0, negative: 0, neutral: 0 };

      const { data, error } = await supabase
        .from("labeled_sentences")
        .select("sentiment")
        .eq("user_id", user.id);

      if (error) throw error;

      const rows = data || [];
      return {
        total: rows.length,
        positive: rows.filter((r) => r.sentiment === "Positive").length,
        negative: rows.filter((r) => r.sentiment === "Negative").length,
        neutral: rows.filter((r) => r.sentiment === "Neutral").length,
      };
    },
    enabled: !!user,
  });
}
