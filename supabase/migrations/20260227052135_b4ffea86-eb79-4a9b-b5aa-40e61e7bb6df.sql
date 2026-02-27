
CREATE OR REPLACE FUNCTION public.validate_labeled_sentence()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
AS $$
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
