import { Component, ElementRef, HostListener, inject, input, model, signal } from '@angular/core';
import { Unit } from '../../interfaces/ingredient.interface';

@Component({
  selector: 'app-unit-dropdown',
  templateUrl: './unit-dropdown.html',
  styleUrl: './unit-dropdown.scss',
  host: { '[class.unit--overlay]': "variant() === 'overlay'" },
})
export class UnitDropdown {
  readonly units: Unit[] = ['piece', 'ml', 'gram'];

  /** inline: options open below in the flow without background (Figma). overlay: floating cream panel. */
  variant = input<'inline' | 'overlay'>('inline');

  value = model<Unit>('gram');
  open = signal(false);

  private host = inject(ElementRef<HTMLElement>);

  toggle() {
    this.open.update(isOpen => !isOpen);
  }

  select(unit: Unit) {
    this.value.set(unit);
    this.open.set(false);
  }

  @HostListener('document:click', ['$event'])
  closeOnOutsideClick(event: MouseEvent) {
    if (!this.host.nativeElement.contains(event.target as Node)) this.open.set(false);
  }

  @HostListener('keydown.escape')
  closeOnEscape() {
    this.open.set(false);
  }
}
