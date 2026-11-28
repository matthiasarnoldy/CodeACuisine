import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from "../header/header";
import { Unit, UnitDropdown } from '../unit-dropdown/unit-dropdown';
import { INGREDIENT_SUGGESTIONS } from '../../data/ingredient-suggestions';

interface Ingredient {
  name: string;
  amount: number;
  unit: Unit;
}

@Component({
  selector: 'app-generate-recipe',
  templateUrl: './generate-recipe.html',
  styleUrl: './generate-recipe.scss',
  imports: [Header, RouterLink, UnitDropdown],
})
export class GenerateRecipe {
  ingredients = signal<Ingredient[]>([]);

  name = signal('');
  amount = signal('');
  unit = signal<Unit>('gram');
  nameFocused = signal(false);

  editIndex = signal<number | null>(null);
  editAmount = signal('');
  editUnit = signal<Unit>('gram');

  suggestions = computed(() => {
    const query = this.name().trim().toLowerCase();
    if (!query) return [];
    return INGREDIENT_SUGGESTIONS
      .filter(item => item.toLowerCase().startsWith(query) && item.toLowerCase() !== query)
      .slice(0, 3);
  });

  completionHint = computed(() => {
    const first = this.suggestions()[0];
    return first ? first.slice(this.name().length) : '';
  });

  canAdd = computed(() => this.name().trim().length > 0 && Number(this.amount()) > 0);
  canSaveEdit = computed(() => Number(this.editAmount()) > 0);

  onNameInput(value: string) {
    this.name.set(value);
  }

  onAmountInput(input: HTMLInputElement, target: 'add' | 'edit') {
    const digits = input.value.replace(/\D/g, '').slice(0, 4);
    input.value = digits;
    (target === 'add' ? this.amount : this.editAmount).set(digits);
  }

  acceptCompletion(event: Event) {
    if (!this.completionHint()) return;
    event.preventDefault();
    this.name.set(this.suggestions()[0]);
  }

  selectSuggestion(suggestion: string) {
    this.name.set(suggestion);
  }

  add(event: Event) {
    event.preventDefault();
    if (!this.canAdd()) return;
    this.ingredients.update(list => [
      ...list,
      { name: this.name().trim(), amount: Number(this.amount()), unit: this.unit() },
    ]);
    this.name.set('');
    this.amount.set('');
    this.unit.set('gram');
  }

  startEdit(index: number) {
    const ingredient = this.ingredients()[index];
    this.editAmount.set(String(ingredient.amount));
    this.editUnit.set(ingredient.unit);
    this.editIndex.set(index);
  }

  saveEdit() {
    const index = this.editIndex();
    if (index === null || !this.canSaveEdit()) return;
    const amount = Number(this.editAmount());
    const unit = this.editUnit();
    this.ingredients.update(list => list.map((item, i) => (i === index ? { ...item, amount, unit } : item)));
    this.editIndex.set(null);
  }

  cancelEdit() {
    this.editIndex.set(null);
  }

  remove(index: number) {
    this.ingredients.update(list => list.filter((_, i) => i !== index));
    const editing = this.editIndex();
    if (editing === index) this.editIndex.set(null);
    else if (editing !== null && editing > index) this.editIndex.set(editing - 1);
  }

  formatAmount(ingredient: Ingredient) {
    if (ingredient.unit === 'gram') return `${ingredient.amount}g`;
    if (ingredient.unit === 'ml') return `${ingredient.amount}ml`;
    return `${ingredient.amount}`;
  }
}
