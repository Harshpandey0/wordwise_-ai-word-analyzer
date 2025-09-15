// Fix: Implement the Gemini API service to analyze words.
import { GoogleGenAI, Type } from "@google/genai";
import { WordAnalysis, Difficulty, UsageFrequency } from '../types';

// Initialize the GoogleGenAI client with the API key from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Define the JSON schema for the expected response from the Gemini API for text analysis.
const responseSchema = {
  type: Type.OBJECT,
  properties: {
    synonyms: {
      type: Type.ARRAY,
      description: "A list of synonyms for the given word, each with a difficulty rating.",
      items: {
        type: Type.OBJECT,
        properties: {
          word: { type: Type.STRING, description: "The synonym word." },
          difficulty: { type: Type.STRING, description: "The difficulty of the synonym.", enum: [Difficulty.Easy, Difficulty.Medium, Difficulty.Hard] }
        },
        required: ["word", "difficulty"]
      }
    },
    antonyms: {
      type: Type.ARRAY,
      description: "A list of antonyms for the given word, each with a difficulty rating.",
      items: {
        type: Type.OBJECT,
        properties: {
          word: { type: Type.STRING, description: "The antonym word." },
          difficulty: { type: Type.STRING, description: "The difficulty of the antonym.", enum: [Difficulty.Easy, Difficulty.Medium, Difficulty.Hard] }
        },
        required: ["word", "difficulty"]
      }
    },
    usageFrequency: {
      type: Type.STRING,
      description: "How frequently the word is used in daily life by people.",
      enum: [UsageFrequency.Common, UsageFrequency.Uncommon, UsageFrequency.Rare]
    },
    exampleSentence: {
      type: Type.STRING,
      description: "An example sentence using the word in a clear context."
    }
  },
  required: ["synonyms", "antonyms", "usageFrequency", "exampleSentence"]
};

// Define the system instruction to guide the text model's behavior.
const systemInstruction = `You are an expert in the English language and lexicography. For any given word, you will provide a detailed analysis.
You must provide a list of synonyms and antonyms. For each synonym and antonym, you must provide a difficulty rating ('Easy', 'Medium', or 'Hard') based on how common the word is in general discourse.
You will also determine the word's usage frequency in daily life ('Common', 'Uncommon', or 'Rare').
Finally, you will provide one clear and interesting example sentence using the word in a context that is easy to understand.
Your response must be in JSON format and adhere to the provided schema.`;

/**
 * Generates textual analysis for a given word.
 */
const generateTextAnalysis = async (word: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Analyze the word: "${word}"`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: responseSchema,
      temperature: 0.2
    },
  });
  const jsonText = response.text.trim();
  const analysisResult = JSON.parse(jsonText);
  // Basic validation
  if (!analysisResult.synonyms || !analysisResult.antonyms || !analysisResult.usageFrequency || !analysisResult.exampleSentence) {
    throw new Error("Invalid response format from Gemini API.");
  }
  return analysisResult;
};

/**
 * Generates an image for a given word.
 */
const generateImageForWord = async (word: string) => {
  const response = await ai.models.generateImages({
    model: 'imagen-4.0-generate-001',
    prompt: `A visually stunning, artistic, and abstract representation of the concept of "${word}". High resolution, dramatic lighting, cinematic quality.`,
    config: {
      numberOfImages: 1,
      outputMimeType: 'image/png',
      aspectRatio: '16:9',
    },
  });
  return response.generatedImages[0].image.imageBytes;
};

/**
 * Analyzes a given word using the Gemini API for both text and image generation.
 * @param word The word to analyze.
 * @returns A promise that resolves to a WordAnalysis object.
 */
export const analyzeWord = async (word: string): Promise<WordAnalysis> => {
  if (!word) {
    throw new Error("A word must be provided for analysis.");
  }

  try {
    // Run text and image generation in parallel for better performance.
    const [textResult, imageResult] = await Promise.allSettled([
      generateTextAnalysis(word),
      generateImageForWord(word)
    ]);

    if (textResult.status === 'rejected') {
      // Fix: Re-throw the original reason for better error handling in the catch block.
      // This prevents potential runtime errors if `reason` is not an Error object with a `message` property.
      throw textResult.reason;
    }
    
    const analysisResult = textResult.value;
    const imageUrl = imageResult.status === 'fulfilled' ? imageResult.value : '';

    if (imageResult.status === 'rejected') {
        console.warn("Image generation failed, proceeding without an image:", imageResult.reason);
    }
    
    return {
        ...analysisResult,
        imageUrl,
    };

  } catch (error) {
    console.error("Error analyzing word with Gemini:", error);
    if (error instanceof Error) {
        if(error.message.includes('JSON')) {
             throw new Error("Failed to parse the analysis from the AI. Please try again.");
        }
        throw new Error(`An error occurred during analysis: ${error.message}`);
    }
    throw new Error("An unknown error occurred during analysis.");
  }
};