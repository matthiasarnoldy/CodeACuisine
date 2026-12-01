import { Ingredient } from './ingredient.interface';

export type CookingTime = 'Quick' | 'Medium' | 'Complex';
export type Cuisine = 'German' | 'Italian' | 'Indian' | 'Japanese' | 'Gourmet' | 'Fusion';
export type Diet = 'Vegetarian' | 'Vegan' | 'Keto' | 'No preferences';

/** Data sent to n8n. `null` means the user selected nothing for that preference. */
export interface RecipeRequest {
  ingredients: Ingredient[];
  portions: number;
  persons: number;
  cookingTime: CookingTime | null;
  cuisine: Cuisine | null;
  diet: Diet | null;
}
