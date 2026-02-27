
-- Add indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_labeled_sentences_user_id ON public.labeled_sentences(user_id);
CREATE INDEX IF NOT EXISTS idx_labeled_sentences_sentiment ON public.labeled_sentences(sentiment);
CREATE INDEX IF NOT EXISTS idx_labeled_sentences_created_at ON public.labeled_sentences(created_at DESC);

-- Add UPDATE RLS policy
CREATE POLICY "Users can update own sentences" ON public.labeled_sentences
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Create a validation function
CREATE OR REPLACE FUNCTION public.validate_labeled_sentence()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.sentiment NOT IN ('Positive', 'Neutral', 'Negative') THEN
    RAISE EXCEPTION 'Invalid sentiment value: %', NEW.sentiment;
  END IF;
  
  IF NEW.sentence IS NULL OR trim(NEW.sentence) = '' THEN
    RAISE EXCEPTION 'Sentence cannot be empty';
  END IF;
  
  NEW.sentence := trim(NEW.sentence);
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER validate_labeled_sentence_trigger
  BEFORE INSERT OR UPDATE ON public.labeled_sentences
  FOR EACH ROW EXECUTE FUNCTION public.validate_labeled_sentence();
