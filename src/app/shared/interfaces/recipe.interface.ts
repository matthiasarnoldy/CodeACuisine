import { ExtraIngredient, Ingredient } from './ingredient.interface';
import { CookingTime, Cuisine, Diet } from './recipe-request.interface';

export interface Nutrition {
  energyKcal: number;
  proteinG: number;
  fatG: number;
  carbsG: number;
}

export interface RecipeStep {
  title: string;
  description: string;
  /** Which cook does this step: 1 = "Chef 1", 2 = "Chef 2", ... */
  cook: number;
}

/** Recipe returned by n8n. */
export interface Recipe {
  id: string;
  title: string;
  cookingTimeMinutes: number;
  cookingTime: CookingTime;
  cuisine: Cuisine;
  diet: Diet;
  portions: number;
  persons: number;
  likes: number;
  nutrition: Nutrition;
  ingredients: Ingredient[];
  extraIngredients: ExtraIngredient[];
  steps: RecipeStep[];
}
