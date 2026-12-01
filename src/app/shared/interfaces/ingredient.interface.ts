export type Unit = 'gram' | 'ml' | 'piece';

/** Ingredient entered by the user (amount and unit always set). */
export interface Ingredient {
  name: string;
  amount: number;
  unit: Unit;
}

/** Ingredient added by the recipe generator, e.g. "Herbs (dry basil, oregano)" may have no amount. */
export interface ExtraIngredient {
  name: string;
  amount?: number;
  unit?: Unit;
}
