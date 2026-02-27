export type Sentiment = "Positive" | "Neutral" | "Negative";

export const primaryEmotions: Record<Sentiment, string[]> = {
  Positive: ["Joy", "Love", "Trust"],
  Neutral: ["Informative", "Objective", "Indifferent", "Uncertain", "Mixed Emotion"],
  Negative: ["Anger", "Sad", "Disgust", "Worry", "Panic"],
};

export const advancedEmotions: Record<string, string[]> = {
  Joy: ["Happiness", "Excitement", "Delight"],
  Love: ["Affection", "Gratitude", "Hope"],
  Trust: ["Confidence", "Faith", "Security"],
  Anger: ["Frustration", "Rage", "Irritation"],
  Sad: ["Disappointment", "Grief", "Loneliness"],
  Disgust: ["Contempt", "Aversion"],
  Worry: ["Anxiety", "Concern", "Unease"],
  Panic: ["Fear", "Dread", "Terror"],
};

export function getPrimaryEmotions(sentiment: Sentiment): string[] {
  return primaryEmotions[sentiment] || [];
}

export function getAdvancedEmotions(primary: string): string[] {
  return advancedEmotions[primary] || [];
}

export function hasAdvancedEmotions(primary: string): boolean {
  return (advancedEmotions[primary]?.length ?? 0) > 0;
}
