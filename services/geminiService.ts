import { GoogleGenAI, Type } from "@google/genai";
import { Venue, Mood } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Fallback data in case API key is missing or fails
const FALLBACK_MOOD: Mood = {
  title: "Your Gentle Tuesday",
  subtitle: "Architecture & Artisan Finds",
  weather: "19°C, Partly Cloudy",
  suggestion: "Ideally suited for a quiet stroll through the historic district followed by a light espresso."
};

const FALLBACK_VENUES: Venue[] = [
  {
    id: '1',
    name: 'The Gilded Lily',
    description: 'An intimate candlelit experience featuring locally sourced heritage ingredients.',
    tags: ['Candlelit Dinner', 'Quiet Ambience'],
    imageUrl: 'https://picsum.photos/id/42/800/600',
    rating: 4.9
  },
  {
    id: '2',
    name: 'Atelier of Taste',
    description: 'Minimalist artisan coffee shop perfect for solo contemplation and reading.',
    tags: ['Solo-Dining Friendly', 'Artisan Coffee'],
    imageUrl: 'https://picsum.photos/id/225/800/600',
    rating: 4.7
  },
  {
    id: '3',
    name: 'Maritime & Vine',
    description: 'Fresh seafood paired with vintage wines in a restored naval warehouse.',
    tags: ['Waterfront View', 'Sommelier Selection'],
    imageUrl: 'https://picsum.photos/id/366/800/600',
    rating: 4.8
  }
];

export const getCityMood = async (): Promise<Mood> => {
  if (!apiKey) return FALLBACK_MOOD;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Generate a sophisticated, 'Old Money' aesthetic mood card for a travel app. It should be for 'Your Gentle Tuesday'. JSON format.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            subtitle: { type: Type.STRING },
            weather: { type: Type.STRING },
            suggestion: { type: Type.STRING }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as Mood;
    }
    return FALLBACK_MOOD;
  } catch (error) {
    console.error("Gemini Mood Error:", error);
    return FALLBACK_MOOD;
  }
};

export const getCuratedVenues = async (): Promise<Venue[]> => {
  if (!apiKey) return FALLBACK_VENUES;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Generate 3 high-end, exclusive dining recommendations for a city guide. Vibe: Quiet luxury, solo-friendly, historic. JSON.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              tags: { type: Type.ARRAY, items: { type: Type.STRING } },
              rating: { type: Type.NUMBER }
            }
          }
        }
      }
    });

    if (response.text) {
      const data = JSON.parse(response.text) as Venue[];
      // Add standard placeholder images since LLM can't generate URLs reliably
      return data.map((v, i) => ({
        ...v,
        imageUrl: i === 0 ? 'https://picsum.photos/id/431/800/600' : 
                  i === 1 ? 'https://picsum.photos/id/292/800/600' : 
                  'https://picsum.photos/id/225/800/600'
      }));
    }
    return FALLBACK_VENUES;
  } catch (error) {
    console.error("Gemini Venue Error:", error);
    return FALLBACK_VENUES;
  }
};
