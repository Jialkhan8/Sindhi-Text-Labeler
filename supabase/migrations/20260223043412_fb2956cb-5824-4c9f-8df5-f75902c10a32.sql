
-- Create labeled_sentences table
CREATE TABLE public.labeled_sentences (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  sentence TEXT NOT NULL,
  sentiment TEXT NOT NULL CHECK (sentiment IN ('Positive', 'Neutral', 'Negative')),
  primary_emotion TEXT NOT NULL,
  advanced_emotion TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.labeled_sentences ENABLE ROW LEVEL SECURITY;

-- Users can view their own sentences
CREATE POLICY "Users can view own sentences"
  ON public.labeled_sentences FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert their own sentences
CREATE POLICY "Users can insert own sentences"
  ON public.labeled_sentences FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can delete their own sentences
CREATE POLICY "Users can delete own sentences"
  ON public.labeled_sentences FOR DELETE
  USING (auth.uid() = user_id);
