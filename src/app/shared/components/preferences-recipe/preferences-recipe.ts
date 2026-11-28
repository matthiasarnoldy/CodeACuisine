import { Component, signal, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from "../header/header";

interface CookingTimeOption {
  label: string;
  duration: string;
}

@Component({
  selector: 'app-preferences-recipe',
  templateUrl: './preferences-recipe.html',
  styleUrl: './preferences-recipe.scss',
  imports: [Header, RouterLink],
})
export class PreferencesRecipe {
  readonly minPortions = 1;
  readonly maxPortions = 12;
  readonly minCooks = 1;
  readonly maxCooks = 12;

  readonly cookingTimes: CookingTimeOption[] = [
    { label: 'Quick', duration: 'up to 20min' },
    { label: 'Medium', duration: '25-40min' },
    { label: 'Complex', duration: 'over 45min' },
  ];
  readonly cuisines = ['German', 'Italian', 'Indian', 'Japanese', 'Gourmet', 'Fusion'];
  readonly diets = ['Vegetarian', 'Vegan', 'Keto', 'No preferences'];

  portions = signal(4);
  cooks = signal(2);
  cookingTime = signal<string | null>(null);
  cuisine = signal<string | null>(null);
  diet = signal<string | null>(null);

  changePortions(step: number) {
    this.portions.update(value => this.clamp(value + step, this.minPortions, this.maxPortions));
  }

  changeCooks(step: number) {
    this.cooks.update(value => this.clamp(value + step, this.minCooks, this.maxCooks));
  }

  toggle(selection: WritableSignal<string | null>, value: string) {
    selection.update(current => (current === value ? null : value));
  }

  private clamp(value: number, min: number, max: number) {
    return Math.min(max, Math.max(min, value));
  }
}
