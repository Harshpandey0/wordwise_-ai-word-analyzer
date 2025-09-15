// Fix: Define the types used throughout the application.
export enum Difficulty {
  Easy = 'Easy',
  Medium = 'Medium',
  Hard = 'Hard',
}

export enum UsageFrequency {
  Common = 'Common',
  Uncommon = 'Uncommon',
  Rare = 'Rare',
}

export interface WordDefinition {
  word: string;
  difficulty: Difficulty;
}

export interface WordAnalysis {
  synonyms: WordDefinition[];
  antonyms: WordDefinition[];
  usageFrequency: UsageFrequency;
  exampleSentence: string;
  imageUrl: string;
}