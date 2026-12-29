import raw from './data/recipes.json';

export type Roast = 'Light' | 'Medium' | 'Dark';
export type Filter = 'All' | Roast;

export interface BrewStep {
  label: string;
  startSeconds: number;
  waterGrams: number;
  note: string;
}

export interface Recipe {
  id: string;
  name: string;
  origin: string;
  originShort: string;
  process: string;
  roast: Roast;
  altitude: string;
  notes: string[];
  description: string;
  doseGrams: number;
  waterGrams: number;
  ratio: string;
  temperatureC: number;
  grind: string;
  totalSeconds: number;
  color: string;
  steps: BrewStep[];
}

export interface KettlefoldData {
  version: string;
  brand: string;
  tagline: string;
  featuredId: string;
  filters: Filter[];
  recipes: Recipe[];
}

export const kettlefold = raw as unknown as KettlefoldData;

export function recipeById(id: string): Recipe | undefined {
  return kettlefold.recipes.find((recipe) => recipe.id === id);
}

export function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatSpoken(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  const minuteLabel = minutes === 1 ? '1 minute' : `${minutes} minutes`;
  const secondLabel = seconds === 1 ? '1 second' : `${seconds} seconds`;
  if (minutes === 0) return secondLabel;
  if (seconds === 0) return minuteLabel;
  return `${minuteLabel} ${secondLabel}`;
}
