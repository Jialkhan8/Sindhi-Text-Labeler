import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";

export interface LabeledSentence {
  id: string;
  sentence: string;
  sentiment: string;
  primary_emotion: string;
  advanced_emotion: string | null;
  created_at: string;
}

export function useLabeledSentences() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["labeled-sentences", user?.id],
    queryFn: async (): Promise<LabeledSentence[]> => {
      if (!user) return [];

      const { data, error } = await supabase
        .from("labeled_sentences")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data || [];
    },
    enabled: !!user,
  });
}
